// src/pages/Blog.tsx
import React from 'react';

const Blog: React.FC = () => (
  <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded shadow">
    <h1 className="text-3xl font-bold mb-4 text-indigo-600 dark:text-indigo-400">Our Blog</h1>
    <p className="mb-6 text-gray-700 dark:text-gray-300">Insights, stories, and inspiration from PaperCraft.</p>
    <div className="space-y-6">
      <article>
        <h2 className="text-xl font-semibold">5 Stationery Essentials for Creative Journaling</h2>
        <p className="text-gray-600 dark:text-gray-400">Unleash your creativity with our handpicked journaling tools.</p>
      </article>
      <article>
        <h2 className="text-xl font-semibold">Behind the Scenes: How We Craft Our Products</h2>
        <p className="text-gray-600 dark:text-gray-400">Discover the story and passion behind our collections.</p>
      </article>
    </div>
  </div>
);

export default Blog;
