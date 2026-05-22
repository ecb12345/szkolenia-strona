"use client";

import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Szkolenia dla firm", href: "/szkolenia" },
    { name: "Warsztaty dla par", href: "/pary" },
    { name: "Kursy online", href: "/kursy" },
    { name: "O mnie", href: "/o-mnie" },
    { name: "Podcast", href: "/podcast" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  return (
    <header className="bg-zinc-100 border-b border-outline/10 h-24 sticky top-0 z-50">
      <nav className="max-w-[1440px] mx-auto px-6 md:px-16 flex items-center h-full">
        <div className="flex-grow text-xl md:text-2xl font-normal tracking-tighter text-primary-container font-heading">
          <Link href="/">Ela Cwynar-Budzińska</Link>
        </div>

        <div className="hidden lg:flex gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-on-surface hover:text-primary transition-colors font-medium text-xs uppercase tracking-wider whitespace-nowrap"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-on-surface"
          aria-label="Menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="fixed inset-0 bg-surface z-[60] flex flex-col p-8 lg:hidden animate-in fade-in slide-in-from-right duration-300">
          <div className="flex justify-end mb-12">
            <button onClick={() => setIsOpen(false)} className="p-2">
              <span className="material-symbols-outlined text-3xl">close</span>
            </button>
          </div>
          <div className="flex flex-col gap-6 text-xl font-heading">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-outline/10 pb-4"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
