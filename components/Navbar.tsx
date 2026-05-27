import Link from "next/link";

export function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-heading font-bold text-primary-600">
              Logo
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-slate-600 hover:text-primary-600 transition-colors">
              Home
            </Link>
            <Link href="/o-nas" className="text-slate-600 hover:text-primary-600 transition-colors">
              O nas
            </Link>
            <Link href="/kontakt" className="text-slate-600 hover:text-primary-600 transition-colors">
              Kontakt
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
