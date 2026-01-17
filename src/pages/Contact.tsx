import React from 'react';
import FadeInWrapper from '../components/FadeInWrapper';

const Contact: React.FC = () => {
  return (
    <FadeInWrapper>
      <div className="max-w-3xl mx-auto px-4 py-12 text-gray-800 dark:text-gray-200">
        <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
        <p className="mb-6">Have questions? We’d love to hear from you.</p>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full p-2 border rounded" />
          <input type="email" placeholder="Email" className="w-full p-2 border rounded" />
          <textarea placeholder="Message" className="w-full p-2 border rounded h-32" />
          <button className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700">Send</button>
        </form>
      </div>
    </FadeInWrapper>
  );
};

export default Contact;
