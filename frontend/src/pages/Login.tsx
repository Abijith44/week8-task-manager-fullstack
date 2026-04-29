import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); // Clear any previous errors

        try {
            // Replace with your actual backend login URL if different
            const response = await axios.post('http://localhost:8080/api/auth/login', {
                email: email,
                password: password
            });

            // If the backend says "OK", save the token and go to the dashboard
            // Note: Adjust 'response.data.accessToken' based on what your Spring Boot actually returns
            const token = response.data.accessToken || response.data.token || 'dummy-token-if-no-jwt-yet';
            localStorage.setItem('token', token);
            
            navigate('/dashboard');

        } catch (err: any) {
            // Check if the backend sent back a specific 401 Unauthorized status
            if (err.response && err.response.status === 401) {
                setError('Invalid email or password. Please try again.');
            } else {
                setError('Backend not responding! Check your Spring Boot terminal.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0f1a] flex flex-col items-center justify-center text-white">
            <div className="bg-[#111827] p-8 rounded-2xl border border-slate-800 w-full max-w-md shadow-2xl">
                
                <div className="flex justify-center mb-6">
                    <div className="bg-blue-600/20 p-4 rounded-2xl border border-blue-500/30">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                        </svg>
                    </div>
                </div>
                
                <h2 className="text-2xl font-bold text-center mb-6">TaskAI Login</h2>
                
                {/* The Red Error Message Box */}
                {error && (
                    <div className="bg-red-500/10 text-red-500 p-3 rounded-xl text-sm text-center mb-6 border border-red-500/20">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <input 
                            type="text"
                            placeholder="Email or Username" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 p-4 rounded-xl outline-none focus:border-blue-500 transition"
                            required
                        />
                    </div>
                    <div>
                        <input 
                            type="password"
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-slate-900 border border-slate-800 p-4 rounded-xl outline-none focus:border-blue-500 transition"
                            required
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="w-full bg-blue-600 p-4 rounded-xl font-bold hover:bg-blue-500 transition mt-2 flex justify-center items-center gap-2"
                    >
                        Sign In <span aria-hidden="true">&rarr;</span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;