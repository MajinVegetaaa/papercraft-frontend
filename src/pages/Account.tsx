import React from 'react';
import { useNavigate } from 'react-router-dom';
import useStore from '../store';

const Account: React.FC = () => {
  const user = useStore((s) => s.user);
  const logout = useStore((s) => s.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">My Account</h1>

      {!user ? (
        <p className="text-gray-700 dark:text-gray-300">
          Please log in to view your account details.
        </p>
      ) : (
        <div className="space-y-4">
          <p className="text-gray-900 dark:text-white">
            <strong>Name:</strong> {user.name}
          </p>
          <p className="text-gray-900 dark:text-white">
            <strong>Email:</strong> {user.email}
          </p>
          <button
            onClick={handleLogout}
            className="mt-6 w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Account;
