'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

function LoginForm({ onToggle }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login attempt with:', { email, password });
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="w-full"
        >
            <h1 className="text-2xl font-bold text-white mb-8 text-center">LOGO DESIGN</h1>
            <form onSubmit={handleSubmit} className="w-full space-y-8">
                <div className="relative group">
                    <label className="absolute -top-3 left-0 text-xs text-gray-400 transition-colors duration-300 group-focus-within:text-black">USERNAME</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full pb-2 bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-black transition-all duration-300" />
                </div>
                <div className="relative group">
                    <label className="absolute -top-3 left-0 text-xs text-gray-400 transition-colors duration-300 group-focus-within:text-black">PASSWORD</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full pb-2 bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-black transition-all duration-300" />
                </div>
                <button type="submit" className="w-full py-3 mt-4 text-white bg-transparent border border-black rounded-lg hover:bg-black transition-colors duration-300">LOGIN</button>
            </form>
            <div className="text-center mt-6">
                <button onClick={onToggle} className="text-sm text-white hover:underline">
                    Don't have an account? Sign Up
                </button>
            </div>
        </motion.div>
    );
}

function SignupForm({ onToggle }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        console.log('Signup attempt with:', { email, password });
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="w-full"
        >
            <h1 className="text-2xl font-bold text-white mb-8 text-center">CREATE ACCOUNT</h1>
            <form onSubmit={handleSubmit} className="w-full space-y-8">
                <div className="relative group">
                    <label className="absolute -top-3 left-0 text-xs text-gray-400 transition-colors duration-300 group-focus-within:text-black">USERNAME</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full pb-2 bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-black transition-all duration-300" />
                </div>
                <div className="relative group">
                    <label className="absolute -top-3 left-0 text-xs text-gray-400 transition-colors duration-300 group-focus-within:text-black">PASSWORD</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full pb-2 bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-black transition-all duration-300" />
                </div>
                <div className="relative group">
                    <label className="absolute -top-3 left-0 text-xs text-gray-400 transition-colors duration-300 group-focus-within:text-black">CONFIRM PASSWORD</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="w-full pb-2 bg-transparent border-b border-gray-500 text-white focus:outline-none focus:border-black transition-all duration-300" />
                </div>
                <button type="submit" className="w-full py-3 mt-4 text-white bg-transparent border border-black rounded-lg hover:bg-black transition-colors duration-300">SIGN UP</button>
            </form>
            <div className="text-center mt-6">
                <button onClick={onToggle} className="text-sm text-white hover:underline">
                    Already have an account? Login
                </button>
            </div>
        </motion.div>
    );
}

export default function LoginPage() {
    const [isSignup, setIsSignup] = useState(false);

    const handleToggle = () => setIsSignup(!isSignup);

    return (
        <div className="relative flex flex-col items-center justify-center min-h-screen">
            <Image
                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto-format&fit=crop"
                alt="Background"
                fill
                className="object-cover z-0"
            />
            <div className="absolute inset-0 bg-black/50 z-10" />

            <div className="relative z-20 flex flex-col items-center w-full max-w-sm px-4">
                <AnimatePresence mode="wait">
                    {isSignup ? (
                        <SignupForm key="signup" onToggle={handleToggle} />
                    ) : (
                        <LoginForm key="login" onToggle={handleToggle} />
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
