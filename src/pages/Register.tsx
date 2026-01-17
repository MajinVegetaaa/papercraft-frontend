import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Register: React.FC = () => {
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const navigate              = useNavigate();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const { data } = await axios.post("http://localhost:3000/register", {
        name, email, password
      });

      // Show success toast
      toast.success(data.message || "Registered successfully!", {
        position: "top-center",
        autoClose: 2000
      });

      // After the toast disappears, redirect to /login
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err: any) {
      // Show error toast
      const msg = err.response?.data?.error || "Error registering account";
      toast.error(msg, { position: "top-center", autoClose: 3000 });
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <ToastContainer />
      <h1 className="text-3xl font-bold mb-8 dark:text-white">Create Account</h1>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-white">
            Full Name
          </label>
          <input
            id="name" type="text"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:text-white"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>
        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-white">
            Email
          </label>
          <input
            id="email" type="email"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 "
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-white">
            Password
          </label>
          <input
            id="password" type="password"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          Create Account
        </button>
      </form>
      <p className="mt-4 text-center dark:text-white">
        Already have an account?{' '}
        <Link to="/login" className="text-indigo-600 hover:text-indigo-500">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Register;
