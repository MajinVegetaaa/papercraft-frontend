// src/pages/Wholesale.tsx
import React from 'react';

const Wholesale: React.FC = () => (
  <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h1 className="text-3xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Wholesale Program</h1>
    <p className="text-gray-700 dark:text-gray-300 mb-4">
      Partner with us to bring PaperCraft to your store!
    </p>
    <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
      <li>Exclusive discounts for bulk purchases</li>
      <li>Dedicated support for wholesale partners</li>
      <li>Customizable branding options</li>
    </ul>
    <p className="mt-4">Email us at <strong>wholesale@papercraft.com</strong> to get started.</p>
  </div>
);

export default Wholesale;
