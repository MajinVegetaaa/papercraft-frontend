// src/pages/Returns.tsx
import React from 'react';

const Returns: React.FC = () => (
  <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h1 className="text-3xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Returns & Exchanges</h1>
    <p className="text-gray-700 dark:text-gray-300 mb-4">
      Not satisfied with your purchase? No worries!
    </p>
    <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
      <li>Returns accepted within 14 days of delivery</li>
      <li>Products must be unused and in original packaging</li>
      <li>Refunds are processed within 5–7 business days</li>
      <li>For exchanges, contact support with your order ID</li>
    </ul>
  </div>
);

export default Returns;
