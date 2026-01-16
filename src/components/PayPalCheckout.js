import React, { useState } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useNavigate } from 'react-router-dom';

const PayPalCheckout = ({ onSuccess }) => {
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    const initialOptions = {
        "client-id": "AZDxjDScFpQtjWTOUtWKbyN_bDt4OgqaF4eYXlewfBP4-8aqX3PiV8e1GWU6liB2CUXlkA59kJXE7M6R", // Test sandbox client ID
        currency: "USD",
        intent: "capture",
        "disable-funding": "card"
    };

    const createOrder = async () => {
        try {
            setError(null); // Clear previous errors
            const response = await fetch("http://localhost:5555/api/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || `Server responded with ${response.status}`);
            }

            const data = await response.json();
            if (!data.id) throw new Error("Backend failed to return an order ID");

            // If backend returned a mock ID, handle it specially
            if (data.isMock) {
                console.log("Mock Mode detected. Simulating payment...");
                const captureResponse = await fetch(`http://localhost:5555/api/orders/${data.id}/capture`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" }
                });
                const details = await captureResponse.json();
                onSuccess(details);
                return "MOCK_MODE"; // Signal to ignore further PayPal SDK flow
            }

            return data.id;
        } catch (err) {
            const msg = `Order creation failed: ${err.message}`;
            setError(msg);
            console.error(msg);
            throw err; // Re-throw to inform PayPal SDK of failure
        }
    };

    const onApprove = async (data) => {
        // If createOrder returned "MOCK_MODE", this onApprove will not be called by PayPal SDK.
        // However, if it somehow is called with a mock ID, we should prevent further action.
        if (data.orderID === "MOCK_MODE") return;

        try {
            const response = await fetch(`http://localhost:5555/api/orders/${data.orderID}/capture`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const details = await response.json();
            onSuccess(details);
        } catch (err) {
            setError("Payment failed");
            console.error(err);
        }
    };

    const onError = (err) => {
        console.error("PayPal Button Error:", err);
        setError(`PayPal Error: ${err.message || 'Unknown error occurred'}`);
    };

    return (
        <PayPalScriptProvider options={initialOptions}>
            {error && <div style={{ color: "red", padding: "10px", marginBottom: "10px", border: "1px solid red", borderRadius: "5px" }}>{error}</div>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <PayPalButtons
                    createOrder={createOrder}
                    onApprove={onApprove}
                    onError={onError}
                    disabledFunding={["card"]}
                    style={{
                        layout: "vertical",
                        color: "gold",
                        shape: "rect"
                    }}
                />
                <button
                    onClick={() => navigate('/debit-card')}
                    style={{
                        padding: '12px',
                        borderRadius: '4px',
                        border: 'none',
                        backgroundColor: '#000',
                        color: '#fff',
                        fontSize: '1em',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px'
                    }}
                >
                    <span role="img" aria-label="card">💳</span> Debit or Credit Card
                </button>
            </div>
        </PayPalScriptProvider>
    );
};

export default PayPalCheckout;
