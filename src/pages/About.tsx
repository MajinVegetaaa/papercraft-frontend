// src/pages/About.tsx
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg shadow-md"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-4xl font-bold mb-6 text-indigo-600 dark:text-indigo-400">About PaperCraft</h1>
      
      <p className="mb-4 text-lg">
        At <strong>PaperCraft</strong>, we believe in celebrating life’s moments—big and small—through beautiful and meaningful stationery. Founded in 2023, our mission is to bring warmth, elegance, and creativity to your everyday correspondence, events, and gifts.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-2">Our Story</h2>
      <p className="mb-4">
        What started as a passion project by a team of artists and creators has blossomed into a community-focused brand with a love for design and craftsmanship. We are inspired by timeless aesthetics and modern functionality, ensuring our products are both stylish and practical.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-2">Our Products</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li>Premium notebooks, journals, and planners</li>
        <li>Greeting cards for every occasion</li>
        <li>Custom gift wrapping and personalizations</li>
        <li>Eco-friendly and sustainable stationery lines</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-2">Our Values</h2>
      <ul className="list-disc pl-6 mb-4 space-y-1">
        <li><strong>Creativity:</strong> We encourage self-expression through unique designs and curated collections.</li>
        <li><strong>Quality:</strong> We handpick materials and partners to maintain the highest standards.</li>
        <li><strong>Community:</strong> We support artists, illustrators, and small businesses globally.</li>
        <li><strong>Sustainability:</strong> We prioritize eco-conscious production and packaging.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-2">Join Our Journey</h2>
      <p>
        Whether you're planning your wedding, sending a heartfelt message, or organizing your week, we're here to make those moments more beautiful. Thank you for being part of the PaperCraft family.
      </p>
    </motion.div>
  );
};

export default About;
