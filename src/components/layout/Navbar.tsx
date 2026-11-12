import React, { useState } from 'react';
import { Menu, X, User } from 'lucide-react';
import { UserProfile } from '../../types';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  user,
  onOpenAuth,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'About Us', path: '/about' },
    { label: 'Properties', path: '/properties' },
    { label: 'Agents', path: '/agents' },
  ];

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md transition-all duration-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Brand Logo & Wordmark */}
        <button
          onClick={() => handleLinkClick('/')}
          className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
        >
          {/* Geometric Architectural Hexagon/Stone Icon */}
          <div className="w-8 h-8 rounded-lg bg-[#121212] flex items-center justify-center text-white transition-transform group-hover:scale-105 duration-200">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              className="w-4 h-4 text-white"
            >
              <polygon points="12 2 2 8.5 2 15.5 12 22 22 15.5 22 8.5 12 2" />
              <line x1="12" y1="22" x2="12" y2="15.5" />
              <polyline points="22 8.5 12 15.5 2 8.5" />
              <line x1="12" y1="2" x2="12" y2="8.5" />
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#121212]">
            SRC
          </span>
        </button>

        {/* Desktop Navigation Links & Action Buttons */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-8 text-[15px] font-medium text-[#717171]">
            {navLinks.map((link) => {
              const isActive =
                currentPath === link.path ||
                (link.path === '/properties' && currentPath.startsWith('/properties'));
              return (
                <button
                  key={link.path}
                  onClick={() => handleLinkClick(link.path)}
                  className={`transition-colors cursor-pointer hover:text-[#121212] whitespace-nowrap ${
                    isActive ? 'text-[#121212] font-semibold' : ''
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {/* User Log In / Profile Button */}
            <button
              onClick={onOpenAuth}
              className="px-5 py-2 text-sm font-semibold text-[#121212] bg-white border border-[#121212]/20 hover:border-[#121212] rounded-full transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <User className="w-4 h-4 text-[#717171]" />
              <span>{user ? user.name.split(' ')[0] : 'Log In'}</span>
            </button>

            {/* Contact Us Primary Button */}
            <button
              onClick={() => handleLinkClick('/contact')}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-[#121212] hover:bg-black/85 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:shadow"
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#121212] hover:bg-neutral-100 rounded-full cursor-pointer focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-100 bg-white px-6 py-6 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-4 text-base font-medium text-[#717171]">
            <button
              onClick={() => handleLinkClick('/')}
              className={`text-left py-2 hover:text-[#121212] ${
                currentPath === '/' ? 'text-[#121212] font-semibold' : ''
              }`}
            >
              Home
            </button>
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`text-left py-2 hover:text-[#121212] ${
                  currentPath === link.path ? 'text-[#121212] font-semibold' : ''
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="pt-4 border-t border-neutral-100 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-2.5 text-sm font-semibold text-center text-[#121212] border border-[#121212] rounded-full"
              >
                {user ? `Account (${user.name})` : 'Log In'}
              </button>
              <button
                onClick={() => handleLinkClick('/contact')}
                className="w-full py-3 text-sm font-semibold text-center text-white bg-[#121212] rounded-full"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
