// src/components/ProductDetail.tsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import useStore from '../store';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, loading, error } = useProducts();
  const addToCart = useStore((state) => state.addToCart);

  // Find product by matching numeric id
  const product = products.find((p) => String(p.id) === id) || null;

  if (loading) {
    return <div className="text-center py-10">Loading...</div>;
  }

  if (error || !product) {
    return (
      <div className="text-center py-10 text-red-600">
        Product not found.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 flex flex-col md:flex-row gap-8">
      {/* Image Section */}
      <div className="md:w-1/2 flex justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover rounded-lg max-h-96"
        />
      </div>

      {/* Details Section */}
      <div className="md:w-1/2 space-y-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          {product.name}
        </h1>
        <p className="text-xl text-indigo-600 font-semibold">
          ${product.price}
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-4">
          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
            {product.stock === 'in stock' ? 'In Stock' : 'Out of Stock'}
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm">
            Category: {product.category}
          </span>
          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
            Rating: {product.rating} / 5
          </span>
        </div>

        {/* Add to Cart Button */}
        <div className="mt-6">
          <button
            onClick={() => addToCart(product)}
            className="w-full md:w-auto bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700 transition-colors"
          >
            Add to Cart
          </button>
        </div>

        {/* Hardcoded Additional Description */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
            Additional Features
          </h2>
          <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
            <li>High-quality ergonomic design for comfort</li>
            <li>Long-lasting battery life up to 12 months</li>
            <li>Universal compatibility across devices</li>
          </ul>
        </div>

        {/* Hardcoded Customer Reviews */}
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-4">
            Customer Reviews
          </h2>
          <div className="space-y-4">
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
              <p className="font-medium text-gray-900 dark:text-gray-100">Jane Doe</p>
              <p className="text-yellow-500">★★★★☆</p>
              <p className="mt-1 text-gray-700 dark:text-gray-300">
                "Absolutely love it! The build feels solid and the performance is top-notch."
              </p>
            </div>
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
              <p className="font-medium text-gray-900 dark:text-gray-100">John Smith</p>
              <p className="text-yellow-500">★★★☆☆</p>
              <p className="mt-1 text-gray-700 dark:text-gray-300">
                "Good value for money, but I wish the shape fit my hand a bit better."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
