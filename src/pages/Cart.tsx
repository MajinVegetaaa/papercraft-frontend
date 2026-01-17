// src/components/Cart.tsx
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import useStore from '../store';
import ChatWidget from '../chat/ChatWidget';

const Cart: React.FC = () => {
  const cart = useStore((state) => state.cart);
  const user = useStore((state) => state.user);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const navigate = useNavigate();

  const [showRedirectMessage, setShowRedirectMessage] = useState(false);

  // If not logged in, show message for 3s then redirect
  useEffect(() => {
    if (!user) {
      setShowRedirectMessage(true);
      const timer = setTimeout(() => navigate('/login'), 3000);
      return () => clearTimeout(timer);
    }
  }, [user, navigate]);

  if (!user) {
    return showRedirectMessage ? (
      <div className="max-w-2xl mx-auto text-center py-12 px-4">
        <div
          className="inline-block bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded-md"
          role="alert"
        >
          <p className="font-bold">Login Required</p>
          <p>Please log in to access your cart. Redirecting to login page…</p>
        </div>
      </div>
    ) : null;
  }

  // Calculate totals
  const subtotal = cart.reduce((total, item) => {
    const price = typeof item.product.price === 'string'
      ? parseFloat(item.product.price)
      : item.product.price;
    return total + price * item.quantity;
  }, 0);
  const shipping = 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12 px-4">
        <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
          Your Cart is Empty
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          to="/"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700"
        >
          Start Shopping
        </Link>
        <ChatWidget />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">
        Shopping Cart
      </h1>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="p-6 space-y-6">
          {cart.map((item) => {
            const price = typeof item.product.price === 'string'
              ? parseFloat(item.product.price)
              : item.product.price;

            return (
              <div
                key={item.product.id}
                className="flex items-center space-x-4 py-4 border-b border-gray-200 dark:border-gray-700"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-24 h-24 object-cover rounded-md"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.product.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    ${price.toFixed(2)}
                  </p>
                  {item.giftWrap && (
                    <p className="text-sm text-indigo-600 dark:text-indigo-400">
                      Gift wrapped
                    </p>
                  )}
                  {item.personalization && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Personalization: {item.personalization}
                    </p>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                    }
                    className="p-1 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-gray-900 dark:text-white">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    className="p-1 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-1 text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div className="bg-gray-50 dark:bg-gray-900 p-6">
          <div className="space-y-2">
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600 dark:text-gray-400">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white pt-4 border-t border-gray-200 dark:border-gray-700">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            className="mt-6 w-full bg-indigo-600 text-white py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
      <ChatWidget />
    </div>
  );
};

export default Cart;
