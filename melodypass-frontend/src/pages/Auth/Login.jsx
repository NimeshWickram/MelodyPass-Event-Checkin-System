// src/pages/Auth/Login.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaEnvelope, FaLock, FaGoogle, FaFacebookF, FaUserShield, FaMusic } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminLogin, setIsAdminLogin] = useState(false);
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, adminLogin, googleLogin, facebookLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!email || !password) {
      setFormError('Please enter both email and password');
      return;
    }

    setIsSubmitting(true);

    try {
      let result;

      if (isAdminLogin) {
        result = await adminLogin(email, password);
      } else {
        result = await login(email, password);
      }

      if (result.success) {
        navigate('/');
      } else {
        setFormError(result.error || 'Login failed');
      }
    } catch (error) {
      setFormError(error.message || 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (isAdminLogin) {
      setFormError('Admin login does not support Google authentication');
      return;
    }

    try {
      const result = await googleLogin();
      if (result.success) {
        navigate('/');
      } else {
        setFormError(result.error || 'Google login failed');
      }
    } catch (error) {
      setFormError(error.message || 'Google login failed');
    }
  };

  const handleFacebookLogin = async () => {
    if (isAdminLogin) {
      setFormError('Admin login does not support Facebook authentication');
      return;
    }

    try {
      const result = await facebookLogin();
      if (result.success) {
        navigate('/');
      } else {
        setFormError(result.error || 'Facebook login failed');
      }
    } catch (error) {
      setFormError(error.message || 'Facebook login failed');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden">
      {/* Background with gradient and image overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-blue-900/80 to-blue-900/80"></div>
        <img
          src="https://soundtrackworld.com/wp-content/uploads/2017/12/StarWars-Amsterdam-1024x529.jpg"
          alt="Concert backdrop"
          className="w-full h-full object-cover"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md mx-auto p-8 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl"
      >
        <div className="text-center mb-8">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-blue-600 mb-4 shadow-lg">
            <FaMusic className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-2 text-3xl font-bold text-white">{isAdminLogin ? 'Admin Portal' : 'Welcome Back'}</h2>
          <p className="mt-2 text-sm text-gray-200">
            {isAdminLogin ? (
              <button
                onClick={() => setIsAdminLogin(false)}
                className="font-medium text-blue-200 hover:text-blue-50 transition-colors duration-200"
              >
                Login as regular user
              </button>
            ) : (
              <span>
                Sign in to access your account or{' '}
                <button
                  onClick={() => setIsAdminLogin(true)}
                  className="font-medium text-blue-200 hover:text-blue-50 transition-colors duration-200"
                >
                  login as admin
                </button>
              </span>
            )}
          </p>
        </div>

        {formError && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-200" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-200">{formError}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-1">
              Email address
            </label>
            <div className="relative rounded-lg">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaEnvelope className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 block w-full rounded-lg border border-gray-600/50 bg-white/20 px-3 py-3 text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                placeholder={isAdminLogin ? "admin@example.com" : "you@example.com"}
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-200 mb-1">
              Password
            </label>
            <div className="relative rounded-lg">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaLock className="h-5 w-5 text-gray-400" />
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 block w-full rounded-lg border border-gray-600/50 bg-white/20 px-3 py-3 text-white placeholder-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400"
                placeholder={isAdminLogin ? "admin123" : "••••••••"}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 transform hover:scale-[1.02]"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              isAdminLogin ? 'Admin Login' : 'Sign in'
            )}
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-600/30" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-transparent text-gray-300">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-600/50 rounded-lg text-sm font-medium text-gray-200 bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              <FaGoogle className="h-4 w-4 mr-2" />
              Google
            </button>
            <button
              type="button"
              onClick={handleFacebookLogin}
              className="w-full flex items-center justify-center py-2.5 px-4 border border-gray-600/50 rounded-lg text-sm font-medium text-gray-200 bg-white/10 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              <FaFacebookF className="h-4 w-4 mr-2" />
              Facebook
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-gray-200">
          Don't have an account?{' '}
          <Link to="/signup" className="font-medium text-blue-200 hover:text-blue-50 transition-colors duration-200">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;