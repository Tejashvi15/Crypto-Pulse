import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CryptoState } from '../context/CryptoContext';
import AuthModal from './Authentication/AuthModal';
import UserSidebar from './Authentication/UserSidebar';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

const Header = () => {
  const navigate = useNavigate();
  const { currency, setCurrency, user } = CryptoState();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('');

  const navItems = [
    { name: 'Home', path: '/', label: 'Crypto Pulse' },
    { name: 'About', path: '/About', label: 'About' },
    { name: 'Blogs', path: '/Blog', label: 'Blogs' },
    { name: 'Contact', path: '/Contact', label: 'Contact' }
  ];

  const currencies = [
    { value: 'USD', label: 'USD', symbol: '$' },
    { value: 'INR', label: 'INR', symbol: '₹' }
  ];

  const handleNavClick = (path, name) => {
    setActiveNav(name);
    setIsMobileMenuOpen(false); // close sidebar
    navigate(path);
  };

  return (
    <>
      <header className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Brand */}
            <div 
              onClick={() => handleNavClick('/', 'Home')}
              className="flex items-center cursor-pointer group"
            >
              <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 p-2 rounded-lg mr-3 group-hover:scale-110 transition-transform duration-200">
                <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                  <span className="text-yellow-600 font-bold text-sm">₿</span>
                </div>
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent hover:from-yellow-300 hover:to-yellow-500 transition-all duration-200 font-montserrat">
                Crypto Pulse
              </h1>
            </div>

            {/* Navigation Items - Desktop */}
            <nav className="hidden md:flex space-x-8">
              {navItems.slice(1).map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.path, item.name)}
                  className={`px-4 py-2 rounded-lg font-semibold font-montserrat transition-all duration-200 ${
                    activeNav === item.name
                      ? 'text-black bg-yellow-400 shadow-lg shadow-yellow-400/25'
                      : 'text-yellow-400 hover:text-black hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-400/25'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Currency Selector & Auth - Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Currency Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-yellow-400 rounded-lg text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-200 font-montserrat font-medium"
                >
                  <span>{currencies.find(c => c.value === currency)?.symbol}</span>
                  <span>{currency}</span>
                  <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-32 bg-gray-800 border border-gray-600 rounded-lg shadow-xl z-10">
                    {currencies.map((curr) => (
                      <button
                        key={curr.value}
                        onClick={() => {
                          setCurrency(curr.value);
                          setIsDropdownOpen(false);
                        }}
                        className={`w-full px-4 py-3 text-left hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg transition-colors duration-150 ${
                          currency === curr.value
                            ? 'text-yellow-400 bg-gray-700'
                            : 'text-gray-300'
                        }`}
                      >
                        <span className="mr-2">{curr.symbol}</span>
                        {curr.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Auth Section */}
              {user ? <UserSidebar /> : <AuthModal />}
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-yellow-400 hover:text-yellow-300 p-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Click outside to close dropdown */}
        {isDropdownOpen && (
          <div 
            className="fixed inset-0 z-0" 
            onClick={() => setIsDropdownOpen(false)}
          />
        )}
      </header>

      {/* Mobile Sidebar */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Sidebar Panel */}
          <div className="fixed top-0 right-0 h-full w-64 bg-gradient-to-b from-gray-900 to-gray-800 shadow-lg p-6 space-y-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-yellow-400 text-lg font-bold">Menu</h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-400 hover:text-yellow-400 text-xl"
              >
                ✕
              </button>
            </div>

            {/* Navigation - Mobile */}
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.path, item.name)}
                  className={`text-left px-4 py-2 rounded-lg font-semibold ${
                    activeNav === item.name
                      ? 'bg-yellow-400 text-black'
                      : 'text-yellow-400 hover:bg-yellow-500/20'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Currency Selector - Mobile */}
            <div>
              <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase">Currency</h3>
              <div className="space-y-2">
                {currencies.map((curr) => (
                  <button
                    key={curr.value}
                    onClick={() => {
                      setCurrency(curr.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center px-4 py-2 rounded-lg ${
                      currency === curr.value
                        ? 'bg-yellow-400 text-black'
                        : 'text-gray-300 hover:bg-gray-700 hover:text-yellow-400'
                    }`}
                  >
                    <span className="mr-2">{curr.symbol}</span>
                    {curr.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Auth Section - Mobile */}
            <div className="mt-auto">
              {user ? (
                <UserSidebar />
              ) : (
                <AuthModal />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
