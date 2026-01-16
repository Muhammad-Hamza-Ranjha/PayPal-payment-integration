import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DebitCardCheckout = ({ onSuccess }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [cardData, setCardData] = useState({
        number: '',
        expiry: '',
        cvv: '',
        name: ''
    });

    const handleChange = (e) => {
        setCardData({ ...cardData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Simulate calling the backend mock capture
            const response = await fetch("http://localhost:5555/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" }
            });
            const orderData = await response.json();

            const captureResponse = await fetch(`http://localhost:5555/api/orders/${orderData.id}/capture`, {
                method: "POST",
                headers: { "Content-Type": "application/json" }
            });
            const details = await captureResponse.json();

            onSuccess(details);
            navigate('/');
        } catch (err) {
            alert("Payment failed: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Debit/Credit Card</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Cardholder Name</label>
                    <input type="text" name="name" value={cardData.name} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} placeholder="John Doe" />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}>Card Number</label>
                    <input type="text" name="number" value={cardData.number} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} placeholder="0000 0000 0000 0000" />
                </div>
                <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>Expiry</label>
                        <input type="text" name="expiry" value={cardData.expiry} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} placeholder="MM/YY" />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '5px' }}>CVV</label>
                        <input type="text" name="cvv" value={cardData.cvv} onChange={handleChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} placeholder="123" />
                    </div>
                </div>
                <button type="submit" disabled={loading} style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: '#000',
                    color: '#fff',
                    fontSize: '1em',
                    fontWeight: 'bold',
                    cursor: loading ? 'not-allowed' : 'pointer'
                }}>
                    {loading ? 'Processing...' : 'Pay $100'}
                </button>
                <button type="button" onClick={() => navigate('/')} style={{
                    width: '100%',
                    marginTop: '10px',
                    padding: '8px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    backgroundColor: 'transparent',
                    cursor: 'pointer'
                }}>
                    Cancel
                </button>
            </form>
        </div>
    );
};

export default DebitCardCheckout;
