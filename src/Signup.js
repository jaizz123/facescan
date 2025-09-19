import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import signupValidation from './Signup_validation';

function SignUp() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});

  const handleInput = (e) => {
    const { name, value } = e.target;
    setValues((prevValues) => ({
      ...prevValues,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors(signupValidation(values)); // runs validation and stores errors
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-sky-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Create an Account
        </h1>
        <form className="space-y-4" onSubmit={handleSubmit}>
          
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Name:
            </label>
            <input
              onChange={handleInput}
              type="text"
              id="name"
              name="name"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email:
            </label>
            <input
              onChange={handleInput}
              type="email"
              id="email"
              name="email"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Password Field */}
          <div className="form-group">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password:
            </label>
            <input
              onChange={handleInput}
              type="password"
              id="password"
              name="password"
              className="mt-1 block w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <button
            type="submit"
            name="button"
          >
            Sign Up
          </button>

          <p className="mt-4 text-sm text-gray-600 text-center">
            Already have an account?{' '}
            <Link to="/" className="text-blue-600 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
