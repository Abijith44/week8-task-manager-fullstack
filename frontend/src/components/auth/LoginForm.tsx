import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LayoutDashboard, Lock, Mail, ArrowRight } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // This calls our "Bypass" backend
            const response = await axios.post('/api/auth/login', { email, password });
            
            // If backend sends any token, we go to dashboard
            if (response.data.accessToken) {
                localStorage.setItem('token', response.data.accessToken);
                navigate('/dashboard');
            }
        } catch (err) {
            setError("Login failed. Check if Backend is running.");
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0f1a] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-[#111827] rounded-3xl border border-slate-800 p-10 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <div className="p-3 bg-blue-600 rounded-2xl mb-4">
                        <LayoutDashboard size={32} className="text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white">TaskAI</h1>
                    <p className="text-slate-400 mt-2">Enter any credentials to enter</p>
                </div>

                {error && <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-3 rounded-xl mb-6 text-sm text-center">{error}</div>}

                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                        <input type="email" required className="w-full bg-slate-900 border border-slate-800 p-4 pl-12 rounded-xl text-white focus:border-blue-600 outline-none" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                        <input type="password" required className="w-full bg-slate-900 border border-slate-800 p-4 pl-12 rounded-xl text-white focus:border-blue-600 outline-none" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white p-4 rounded-xl font-bold transition flex items-center justify-center gap-2">
                        Sign In <ArrowRight size={20} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;