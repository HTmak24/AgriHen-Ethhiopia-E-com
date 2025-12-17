// components/Header.js
"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, Heart, Menu, X, User, LogOut, Package } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { signOut } from '../lib/supabase';
import AuthModal from './AuthModal';

const Header = ({ 
  searchQuery, 
  setSearchQuery, 
  cartItems, 
  wishlist, 
  isMenuOpen, 
  setIsMenuOpen ,
  onOpenCart
}) => {
  const { user, loading } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('signin');

  const handleSignOut = async () => {
    await signOut();
    setShowUserMenu(false);
    window.location.reload();
  };

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-3">
                <img src="/Logo.png" alt="AgriHen Ethiopia logo" className="w-16 h-16 object-contain" />
                <div className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                  AgriHen Ethiopia
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-slate-700 hover:text-green-600 transition-colors font-medium">Home</a>
              <a href="#products" className="text-slate-700 hover:text-green-600 transition-colors font-medium">Products</a>
              <a href="#about" className="text-slate-700 hover:text-green-600 transition-colors font-medium">About</a>
              <a href="#contact" className="text-slate-700 hover:text-green-600 transition-colors font-medium">Contact</a>
            </nav>

            {/* Search Bar */}
            <div className="hidden md:flex items-center bg-slate-100 rounded-full px-4 py-2 w-96">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent flex-1 outline-none text-slate-700 placeholder-slate-400"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button className="relative p-2 text-slate-700 hover:text-green-600 transition-colors">
                <Heart className="w-6 h-6" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button
                onClick={onOpenCart}
                className="relative p-2 text-slate-700 hover:text-green-600 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </button>

              {/* Auth Button / User Menu */}
              {!loading && (
                <div className="hidden md:block relative">
                  {user ? (
                    <>
                      <button
                        onClick={() => setShowUserMenu(!showUserMenu)}
                        className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <User className="w-5 h-5" />
                        <span className="font-medium">Profile</span>
                      </button>
                      
                      {showUserMenu && (
                        <>
                          <div 
                            className="fixed inset-0 z-10" 
                            onClick={() => setShowUserMenu(false)}
                          />
                          <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-slate-200 py-2 z-20">
                            <div className="px-4 py-3 border-b border-slate-200">
                              <p className="text-sm font-semibold text-slate-800 truncate">
                                {user.email}
                              </p>
                              <p className="text-xs text-slate-500 mt-1">
                                {user.user_metadata?.full_name || 'User'}
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setShowUserMenu(false);
                                // Navigate to orders page
                              }}
                              className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50 transition-colors flex items-center gap-3"
                            >
                              <Package className="w-4 h-4" />
                              My Orders
                            </button>
                            <button
                              onClick={handleSignOut}
                              className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-3"
                            >
                              <LogOut className="w-4 h-4" />
                              Sign Out
                            </button>
                          </div>
                        </>
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => openAuthModal('signin')}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                    >
                      Sign In
                    </button>
                  )}
                </div>
              )}

              <button 
                className="md:hidden p-2 text-slate-700"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="flex items-center bg-slate-100 rounded-full px-4 py-2">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent flex-1 outline-none text-slate-700 placeholder-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="px-4 py-4 space-y-4">
              <a href="/" className="block text-slate-700 font-medium">Home</a>
              <a href="#products" className="block text-slate-700 font-medium">Products</a>
              <a href="#about" className="block text-slate-700 font-medium">About</a>
              <a href="#contact" className="block text-slate-700 font-medium">Contact</a>
              
              {!loading && (
                <>
                  {user ? (
                    <>
                      <div className="pt-4 border-t border-slate-200">
                        <p className="text-sm font-semibold text-slate-800 mb-3">
                          {user.email}
                        </p>
                        <button className="block w-full text-left py-2 text-slate-700 font-medium">
                          My Orders
                        </button>
                        <button 
                          onClick={handleSignOut}
                          className="block w-full text-left py-2 text-red-600 font-medium"
                        >
                          Sign Out
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="pt-4 border-t border-slate-200 space-y-2">
                      <button
                        onClick={() => {
                          openAuthModal('signin');
                          setIsMenuOpen(false);
                        }}
                        className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => {
                          openAuthModal('signup');
                          setIsMenuOpen(false);
                        }}
                        className="w-full border border-green-600 text-green-600 py-2 rounded-lg font-medium hover:bg-green-50 transition-colors"
                      >
                        Sign Up
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
      />
    </>
  );
};

export default Header;