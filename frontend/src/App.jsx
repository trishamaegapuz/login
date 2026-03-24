import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/login', 
        { username, password }, 
        { withCredentials: true } 
      );
      
      if (res.data.success) {
        alert(res.data.message);
        // Dito pwede mong ilagay ang redirection kung may Dashboard ka na
      }
    } catch (err) {
      alert(err.response?.data?.message || "Authentication failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96 border border-gray-100">
        <h2 className="text-3xl font-black mb-6 text-center text-blue-700">Login</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="text" placeholder="Username" 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition-all"
            onChange={(e) => setUsername(e.target.value)} required 
          />
          <input 
            type="password" placeholder="Password" 
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none transition-all"
            onChange={(e) => setPassword(e.target.value)} required 
          />
          <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 active:scale-95 transition-all shadow-lg">
            Sign In
          </button>
        </form>
        
        <p className="mt-6 text-center text-[10px] text-gray-400 uppercase tracking-widest">
          No account needed. Just sign in to register.
        </p>
      </div>
    </div>
  );
}

export default App;