import { NavLink } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Logo = () => (
  <div className="flex items-center gap-3">
    <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="12" stroke="#F5820D" stroke-width="3"/>
      <path d="M26 26L34 34" stroke="#F5820D" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="18" cy="18" rx="6" ry="3" fill="#F5820D" opacity="0.2"/>
      <circle cx="18" cy="18" r="2" fill="#1B2B4B"/>
    </svg>
    <span className="text-2xl font-bold tracking-tight text-primary">
      Secret<span className="text-accent">Audit</span>
    </span>
  </div>
);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Sample Report', path: '/sample-report' },
    { name: 'Industries', path: '/industries' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 min-h-16 flex items-center shrink-0",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-soft border-b border-gray-100 py-3" : "bg-transparent py-5"
      )}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between">
          <NavLink to="/" onClick={() => setIsOpen(false)}>
            <Logo />
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => cn(
                  "text-sm font-semibold transition-all hover:text-accent relative py-1",
                  isActive ? "text-accent border-b-2 border-accent" : "text-primary/50"
                )}
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink 
              to="/contact" 
              className="bg-accent text-white px-5 py-2 rounded-full text-xs font-bold transition-all hover:bg-accent/90 hover:shadow-lg active:scale-95"
            >
              Request Free Audit
            </NavLink>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => cn(
                  "text-lg font-medium py-2 transition-colors",
                  isActive ? "text-accent border-l-4 border-accent pl-4" : "text-primary/70 pl-4"
                )}
              >
                {link.name}
              </NavLink>
            ))}
            <NavLink 
              to="/contact" 
              onClick={() => setIsOpen(false)}
              className="bg-accent text-white text-center py-4 rounded-xl text-lg font-semibold mt-4"
            >
              Get Your Free Audit
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
