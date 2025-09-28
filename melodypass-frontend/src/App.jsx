// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import CheckIn from './components/CheckIn';
import Dashboard from './components/Dashboard';
import Finance from './components/Finance';
import AdminManagement from './pages/Admin/AdminManagement'; // Import AdminManagement

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Add these routes as you build the components */}
              <Route path="/events" element={<div className="p-8 text-center">Events page - to be implemented</div>} />
              <Route path="/venues" element={<div className="p-8 text-center">Venues page - to be implemented</div>} />
              <Route path="/about" element={<div className="p-8 text-center">About page - to be implemented</div>} />
              {/* <Route path="/events/:id" element={<EventDetails />} /> */}
              {/* <Route path="/checkout/:id" element={<Checkout />} /> */}
              {/* <Route path="/profile" element={<UserProfile />} /> */}
              {/* <Route path="/admin/*" element={<AdminDashboard />} /> */}
              <Route path="/login" element={<Login />} /> 
              <Route path="/signup" element={<Signup />} />
              {/* Added event checking system routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/checkin" element={<CheckIn />} />
              <Route path="/finance" element={<Finance />} />
              {/* Admin Management route */}
              <Route path="/admin/manage" element={<AdminManagement />} />
            </Routes>
          </main>
          <footer className="bg-gray-800 text-white py-8">
            <div className="container mx-auto px-4">
              <div className="text-center">
                <p>© 2025 MelodyPass. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;