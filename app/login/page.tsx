// app/login/page.tsx - Redesigned Login page
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Hotel, Lock, User } from 'lucide-react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const { auth } = await import('../../lib/firebase');
            const { signInWithEmailAndPassword, signInWithCustomToken } = await import('firebase/auth');

            let idToken: string | null = null;

            // Primary: Firebase email/password sign-in (Mechanism B).
            try {
                const cred = await signInWithEmailAndPassword(auth, email, password);
                idToken = await cred.user.getIdToken();
            } catch {
                // Fallback: env "master admin" via custom token (Mechanism A).
                const res = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: email, password }),
                });
                const data = await res.json();
                if (res.ok && data.token) {
                    const cred = await signInWithCustomToken(auth, data.token);
                    idToken = await cred.user.getIdToken();
                } else {
                    setError('Invalid email or password');
                    return;
                }
            }

            // Exchange the ID token for a server-verified session cookie.
            const sessionRes = await fetch('/api/auth/session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idToken }),
            });

            if (!sessionRes.ok) {
                const data = await sessionRes.json().catch(() => ({}));
                await auth.signOut();
                setError(data.error || 'This account is not authorized.');
                return;
            }

            console.log('✅ Signed in with verified admin session');
            router.push('/');
            router.refresh();
        } catch (err) {
            console.error(err);
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Branding */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#C9A633] to-[#B39429] p-12 flex-col justify-between relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                    <div className="flex items-center space-x-3 mb-8">
                        <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center">
                            <Hotel className="w-8 h-8 text-[#C9A633]" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-white">Uppuveli Hotel</h1>
                            <p className="text-white/80 text-sm">Admin Dashboard</p>
                        </div>
                    </div>

                    <div className="mt-16">
                        <h2 className="text-4xl font-bold text-white mb-4">
                            Manage Your Hotel
                            <br />
                            With Ease
                        </h2>
                        <p className="text-white/90 text-lg leading-relaxed">
                            Access your comprehensive admin dashboard to manage bookings, rooms, spa appointments, activities, and more.
                        </p>
                    </div>
                </div>

                <div className="relative z-10">
                    <p className="text-white/70 text-sm">
                        © 2026 Uppuveli Beach Hotel. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-[#F9F8F3]">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex items-center justify-center mb-8">
                        <div className="w-16 h-16 bg-[#C9A633] rounded-xl flex items-center justify-center">
                            <Hotel className="w-10 h-10 text-white" />
                        </div>
                    </div>

                    {/* Login Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-[#2C3E3F] mb-2">Welcome Back</h1>
                            <p className="text-[#7A8A8D]">Sign in to access your dashboard</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-6">
                            {/* Username */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-[#2C3E3F] mb-2">
                                    Email
                                </label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A8A8D]" />
                                    <input
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-[#F9F8F3] border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#C9A633] focus:border-transparent outline-none transition-all text-[#2C3E3F] placeholder-[#9CA3AF]"
                                        placeholder="Enter your email"
                                        required
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-[#2C3E3F] mb-2">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7A8A8D]" />
                                    <input
                                        type="password"
                                        id="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-[#F9F8F3] border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-[#C9A633] focus:border-transparent outline-none transition-all text-[#2C3E3F] placeholder-[#9CA3AF]"
                                        placeholder="Enter your password"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                                    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {error}
                                </div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#C9A633] hover:bg-[#B39429] text-white font-semibold py-3.5 px-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg transform active:scale-[0.98]"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Signing in...
                                    </span>
                                ) : (
                                    'Sign In'
                                )}
                            </button>
                        </form>

                        {/* Footer */}
                        <p className="mt-8 text-center text-xs text-[#9CA3AF]">
                            Uppuveli Beach Hotel Admin Dashboard
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
