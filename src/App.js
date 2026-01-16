import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PremiumContent from './pages/PremiumContent';
import DebitCardCheckout from './pages/DebitCardCheckout';
import './App.css';

function App() {
  const [isPaid, setIsPaid] = useState(false);

  const handleSuccess = (details) => {
    alert(`Transaction completed by ${details.payer.name.given_name}`);
    setIsPaid(true);
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<PremiumContent isPaid={isPaid} setIsPaid={setIsPaid} />} />
          <Route path="/debit-card" element={<DebitCardCheckout onSuccess={handleSuccess} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
