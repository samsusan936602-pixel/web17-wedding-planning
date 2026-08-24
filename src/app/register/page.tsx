'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/lib/context/AuthContext';

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    try {
      await register(name, email, password);
      router.push('/account');
    } catch {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-md">
      <div className="text-center mb-8">
        <h1 className="font-serif text-3xl font-bold text-primary-dark mb-2">Create Account</h1>
        <div className="gold-divider w-24 mx-auto" />
        <p className="text-charcoal/60 mt-4 text-sm">Join our wedding community today</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-charcoal mb-1 block">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Jane Doe" className="w-full pl-10 pr-4 py-2.5 border border-copper/30 rounded-lg text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-charcoal mb-1 block">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="w-full pl-10 pr-4 py-2.5 border border-copper/30 rounded-lg text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-charcoal mb-1 block">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 6 characters" className="w-full pl-10 pr-10 py-2.5 border border-copper/30 rounded-lg text-sm focus:outline-none focus:border-primary" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-primary">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-charcoal mb-1 block">Confirm Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" />
              <input type={showPassword ? 'text' : 'password'} required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Re-enter password" className="w-full pl-10 pr-4 py-2.5 border border-copper/30 rounded-lg text-sm focus:outline-none focus:border-primary" />
            </div>
          </div>

          {error && <p className="text-sm text-primary">{error}</p>}

          <label className="flex items-start gap-2 cursor-pointer text-sm">
            <input type="checkbox" required className="mt-0.5 rounded border-copper/30" />
            <span className="text-charcoal/60">I agree to the <Link href="/policies/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/policies/privacy" className="text-primary hover:underline">Privacy Policy</Link></span>
          </label>

          <button type="submit" disabled={loading} className="w-full py-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors text-sm font-medium disabled:opacity-50">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-charcoal/60">
          Already have an account? <Link href="/login" className="text-primary hover:underline font-medium">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
