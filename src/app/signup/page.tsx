"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignUp() {
  const router = useRouter();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock Authentication: Set cookie so middleware knows we are logged in
    document.cookie = "auth=true; path=/; max-age=86400"; // 1 day
    router.push('/submit-rfq');
    router.refresh(); // Refresh to apply middleware state
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen py-20 justify-center">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#0B1E30] mb-2">Create an Account</h1>
            <p className="text-slate-500">Join the global frozen food B2B marketplace</p>
          </div>

          <form onSubmit={handleSignUp} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-1">First Name</label>
                <input type="text" required className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Last Name</label>
                <input type="text" required className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Company Name</label>
              <input type="text" required className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="Your Company Ltd." />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Email Address</label>
              <input type="email" required className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="name@company.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[#0B1E30] mb-1">Password</label>
              <input type="password" required className="w-full px-4 py-3 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00c2cb]" placeholder="••••••••" />
            </div>
            
            <button type="submit" className="w-full bg-[#0B1E30] hover:bg-[#00c2cb] hover:text-[#0B1E30] text-white font-bold py-3 px-4 rounded-md transition-colors mt-4">
              Create Account
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-slate-600">
            Already have an account? <Link href="/login" className="text-[#0B1E30] font-bold hover:text-[#00c2cb]">Log In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
