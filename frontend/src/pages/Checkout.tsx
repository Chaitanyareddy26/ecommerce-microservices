import React, { useState } from 'react';
import axios from 'axios';

const Checkout: React.FC = () => {
  const [status, setStatus] = useState('');

  const placeOrder = async () => {
    const resp = await axios.post('http://localhost:8082/orders', { productId: 1, qty: 1 });
    setStatus(resp.data);
  };

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={placeOrder}>Place Order</button>
      <p>{status}</p>
    </div>
  );
};

export default Checkout;
