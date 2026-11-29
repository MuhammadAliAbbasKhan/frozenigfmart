import Link from 'next/link';

export default function Pricing() {
  return (
    <div className="flex-1 flex flex-col bg-slate-50 min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B1E30] mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Choose the plan that fits your business needs. Upgrade or downgrade at any time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Basic Plan */}
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-[#0B1E30] mb-2">Basic</h3>
            <p className="text-slate-500 mb-6">Perfect for small businesses getting started.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-[#0B1E30]">$30</span>
              <span className="text-slate-500"> / month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Up to 10 RFQs per month
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Standard Supplier Verification
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Email Support
              </li>
            </ul>
            <Link href="/signup?plan=basic" className="w-full block text-center bg-white border-2 border-[#0B1E30] hover:bg-[#0B1E30] hover:text-white text-[#0B1E30] font-bold py-3 px-4 rounded-md transition-colors">
              Get Started
            </Link>
          </div>

          {/* Standard Plan */}
          <div className="bg-[#0B1E30] rounded-2xl shadow-xl border border-[#0B1E30] p-8 flex flex-col relative transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-[#00c2cb] text-[#0B1E30] text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Standard</h3>
            <p className="text-[#a0aec0] mb-6">Ideal for growing companies.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">$50</span>
              <span className="text-[#a0aec0]"> / month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Up to 50 RFQs per month
              </li>
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Priority Supplier Matching
              </li>
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                24/7 Chat Support
              </li>
              <li className="flex items-center text-slate-300">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Basic Market Insights
              </li>
            </ul>
            <Link href="/signup?plan=standard" className="w-full block text-center bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] font-bold py-3 px-4 rounded-md transition-colors">
              Get Started
            </Link>
          </div>

          {/* Premium Plan */}
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8 flex flex-col">
            <h3 className="text-2xl font-bold text-[#0B1E30] mb-2">Premium</h3>
            <p className="text-slate-500 mb-6">For enterprise operations.</p>
            <div className="mb-6">
              <span className="text-4xl font-extrabold text-[#0B1E30]">$100</span>
              <span className="text-slate-500"> / month</span>
            </div>
            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Unlimited RFQs
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Dedicated Trade Broker
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Trade Desk Logistics Support
              </li>
              <li className="flex items-center text-slate-700">
                <svg className="w-5 h-5 text-[#00c2cb] mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                Advanced Analytics
              </li>
            </ul>
            <Link href="/signup?plan=premium" className="w-full block text-center bg-white border-2 border-[#0B1E30] hover:bg-[#0B1E30] hover:text-white text-[#0B1E30] font-bold py-3 px-4 rounded-md transition-colors">
              Contact Sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
