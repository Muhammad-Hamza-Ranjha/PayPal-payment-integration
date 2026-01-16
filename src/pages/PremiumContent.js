import React from 'react';
import PayPalCheckout from '../components/PayPalCheckout';

const PremiumContent = ({ isPaid, setIsPaid }) => {
    const handleSuccess = (details) => {
        alert(`Transaction completed by ${details.payer.name.given_name}`);
        setIsPaid(true);
    };

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>Premium LMS Course</h1>
            {isPaid ? (
                <div style={{ border: '1px solid green', padding: '20px', marginTop: '20px', borderRadius: '8px', backgroundColor: '#f0fff4' }}>
                    <h2 style={{ color: 'green' }}>Welcome to the Premium Content!</h2>
                    <p>Here is your exclusive access to advanced modules.</p>
                    <ul style={{ listStyle: 'none', padding: 0, fontSize: '1.2em' }}>
                        <li style={{ margin: '10px 0' }}>🎥 Advanced React Patterns</li>
                        <li style={{ margin: '10px 0' }}>🎥 Node.js Microservices</li>
                        <li style={{ margin: '10px 0' }}>🎥 System Design Interviews</li>
                    </ul>
                </div>
            ) : (
                <div>
                    <p style={{ fontSize: '1.2em' }}>Unlock detailed courses and exclusive materials for just $100.</p>
                    <div style={{ maxWidth: '400px', margin: '20px auto' }}>
                        <PayPalCheckout onSuccess={handleSuccess} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default PremiumContent;
