import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-[#0B1E30] text-white py-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight">FrozenIgfMart <span className="font-medium">Since 2000</span></span>
        </Link>

        {/* Navigation & CTA */}
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/pricing" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              Pricing
            </Link>
            <Link href="/how-it-works" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              How It Works
            </Link>
            <Link href="/about-us" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              About Us
            </Link>
          </nav>
          
          <div className="flex items-center gap-4 border-l border-slate-600 pl-6">
            <Link href="/login" className="text-sm font-medium hover:text-[#00c2cb] transition-colors">
              Login
            </Link>
            <Link href="/signup" className="text-sm font-medium bg-white text-[#0B1E30] hover:bg-slate-200 py-2 px-4 rounded-md transition-colors">
              Sign Up
            </Link>
            <Link 
              href="/submit-rfq" 
              className="bg-[#00c2cb] hover:bg-[#00a4ac] text-[#0B1E30] text-sm font-semibold py-2 px-5 rounded-md transition-colors shadow-sm hidden sm:inline-block"
            >
              Submit RFQ
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
