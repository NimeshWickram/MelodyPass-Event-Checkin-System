// src/pages/Admin/AdminManagement.jsx
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FaUserShield, FaUserPlus, FaUsers } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AdminManagement = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Check if user is admin, if not redirect to home
  if (!isAdmin()) {
    navigate('/');
    return null;
  }

  const handleAddAdmin = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    // In a real application, this would be an API call to your backend
    // For this mock implementation, we'll just show a success message
    if (newAdmin.name && newAdmin.email && newAdmin.password) {
      setMessage(`Admin "${newAdmin.name}" would be created with email "${newAdmin.email}" in a real application. In a production environment, this would require backend implementation.`);
      
      // Reset form
      setNewAdmin({
        name: '',
        email: '',
        password: ''
      });
    } else {
      setError('Please fill in all fields');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background with gradient and image overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-900/80 to-blue-900/80"></div>
        <img 
          src="https://images.unsplash.com/photo-1631559348985-e08ebdaa8f7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Concert backdrop" 
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-2xl mx-auto p-8 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-blue-600 mb-4 shadow-lg">
            <FaUserShield className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-2 text-3xl font-bold text-white">Admin Management</h2>
          <p className="mt-2 text-sm text-gray-200">
            Welcome, {user?.name}! Manage admin users for the system.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-200">{error}</p>
              </div>
            </div>
          </div>
        )}

        {message && (
          <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-200">{message}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Add New Admin Form */}
          <div className="bg-white/5 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <FaUserPlus className="mr-2" /> Add New Admin
            </h3>
            <form onSubmit={handleAddAdmin} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={newAdmin.name}
                  onChange={(e) => setNewAdmin({...newAdmin, name: e.target.value})}
                  className="block w-full rounded-lg border border-gray-600/50 bg-white/20 px-3 py-2 text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                  placeholder="Admin User"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={newAdmin.email}
                  onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})}
                  className="block w-full rounded-lg border border-gray-600/50 bg-white/20 px-3 py-2 text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                  placeholder="admin@melodypass.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={newAdmin.password}
                  onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})}
                  className="block w-full rounded-lg border border-gray-600/50 bg-white/20 px-3 py-2 text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                  placeholder="Secure password"
                />
              </div>

              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
              >
                Create Admin
              </button>
            </form>
          </div>

          {/* Admin Instructions */}
          <div className="bg-white/5 p-6 rounded-xl">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
              <FaUsers className="mr-2" /> Admin Management
            </h3>
            <div className="space-y-4 text-gray-200">
              <p>
                In a production environment, this page would connect to your backend API to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Create new admin users with secure password hashing</li>
                <li>Manage existing admin accounts</li>
                <li>Assign roles and permissions</li>
                <li>View admin activity logs</li>
              </ul>
              <div className="bg-blue-900/30 p-4 rounded-lg mt-4">
                <h4 className="font-semibold text-white mb-2">Current Admin Credentials:</h4>
                <p className="text-sm">Email: admin@melodypass.com</p>
                <p className="text-sm">Password: admin123</p>
              </div>
              <p className="text-sm text-gray-300">
                Note: This is a frontend mock implementation. For a real application, you would need to implement backend authentication with proper password hashing and database storage.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminManagement;