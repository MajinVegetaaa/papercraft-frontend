// src/pages/FAQ.tsx
import React from 'react';

const FAQ: React.FC = () => (
  <div className="max-w-3xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h1 className="text-3xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Frequently Asked Questions</h1>
    <div className="space-y-4 text-gray-700 dark:text-gray-300">
      <div>
        <h3 className="font-semibold">What payment methods do you accept?</h3>
        <p>We accept UPI, Debit/Credit Cards, Net Banking, and Wallets.</p>
      </div>
      <div>
        <h3 className="font-semibold">How do I track my order?</h3>
        <p>Tracking information will be emailed once the order is shipped.</p>
      </div>
      <div>
        <h3 className="font-semibold">Can I cancel or modify my order?</h3>
        <p>Yes, you can cancel or modify your order within 12 hours of placement.</p>
      </div>
    </div>
  </div>
);

export default FAQ;
