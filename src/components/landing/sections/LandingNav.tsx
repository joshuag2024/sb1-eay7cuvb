import React, { useState, useEffect } from 'react';
import { Building2, Menu, X } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';

export function LandingNav() {
  const { setShowAuth } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-primary-500 shadow-lg' : 'bg-primary-500/80 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-3">
            <Building2 className="h-8 w-8 text-accent-500" />
            <span className="text-xl font-bold text-white tracking-wide">
              KingdomTap
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <a href="#who-uses" className="text-sm font-medium text-white hover:text-accent-500 transition-colors tracking-wide">
              Who Benefits
            </a>
            <a href="#about" className="text-sm font-medium text-white hover:text-accent-500 transition-colors tracking-wide">
              About
            </a>
            <a href="#resources" className="text-sm font-medium text-white hover:text-accent-500 transition-colors tracking-wide">
              Resources
            </a>
            <a href="#help" className="text-sm font-medium text-white hover:text-accent-500 transition-colors tracking-wide">
              Help
            </a>
            <button
              onClick={() => setShowAuth(true)}
              className="bg-accent-500 text-white px-6 py-2.5 rounded-lg hover:bg-accent-600 
                       transition-all transform hover:scale-105 shadow-lg text-sm font-medium tracking-wide"
            >
              Sign In
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-primary-500 shadow-lg py-4">
            <div className="flex flex-col space-y-2 px-4">
              <a href="#who-uses" className="text-sm text-white hover:text-accent-500 transition-colors py-3 tracking-wide">
                Who Benefits
              </a>
              <a href="#about" className="text-sm text-white hover:text-accent-500 transition-colors py-3 tracking-wide">
                About
              </a>
              <a href="#resources" className="text-sm text-white hover:text-accent-500 transition-colors py-3 tracking-wide">
                Resources
              </a>
              <a href="#help" className="text-sm text-white hover:text-accent-500 transition-colors py-3 tracking-wide">
                Help
              </a>
              <button
                onClick={() => setShowAuth(true)}
                className="bg-accent-500 text-white px-6 py-3 rounded-lg hover:bg-accent-600 
                         transition-colors w-full text-center text-sm font-medium tracking-wide mt-2"
              >
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}