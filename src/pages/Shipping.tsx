// src/pages/Shipping.tsx
import React from 'react';

const Shipping: React.FC = () => (
  <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h1 className="text-3xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Shipping Information</h1>
    <p className="mb-4 text-gray-700 dark:text-gray-300">
      We offer fast and reliable shipping options across India and globally.
    </p>
    <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
      <li>Standard Shipping (5–7 days): ₹49</li>
      <li>Express Shipping (2–3 days): ₹149</li>
      <li>Free shipping on orders above ₹999</li>
      <li>Tracking details will be shared via email</li>
    </ul>
  </div>
);

export default Shipping;
