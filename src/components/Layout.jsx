import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

import logo from '../assets/spacex_logo.png';

const Navbar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);
  
  const isActive = (path) => {
    return location.pathname === path ? "text-cyan-400 bg-white/5 shadow-[0_0_15px_-5px_rgba(34,211,238,0.3)]" : "text-gray-300 hover:text-white hover:bg-white/5";
  };

  const navLinks = [
    { name: 'Launches', path: '/' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Rockets', path: '/rockets' },
    { name: 'Dragons', path: '/dragons' },
    { name: 'Crew', path: '/crew' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-black/30 backdrop-blur-xl supports-[backdrop-filter]:bg-black/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
              <img 
                src={logo} 
                alt="SpaceX Logo" 
                className="h-8 w-auto transition-transform duration-300 group-hover:scale-105 invert" 
              />
            </Link>
            <div className="hidden md:block">
              <div className="ml-12 flex items-baseline space-x-2">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    to={link.path} 
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 border border-transparent hover:border-white/10 ${isActive(link.path)}`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black/90 backdrop-blur-xl border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${isActive(link.path)}`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <Outlet />
      </main>
      <footer className="bg-gray-900 border-t border-gray-800 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} SpaceX Explorer. Data provided by SpaceX API.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
