// app/page.js
'use client';

import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ProductsSection from './components/ProductsSection';
import CartSummary from './components/CartSummary';
import CartModal from './components/CartModal';
import Footer from './components/Footer';
import { products, categories } from './lib/products';
import { useCart } from './contexts/CartContext';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // About section state
  const [aboutEmail, setAboutEmail] = useState('')
  const [aboutSubscribed, setAboutSubscribed] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  // Contact section state
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [contactStatus, setContactStatus] = useState(null)

  // Use cart context instead of local state
  const { 
    cartItems, 
    wishlist, 
    addToCart, 
    updateQuantity, 
    removeFromCart, 
    toggleWishlist 
  } = useCart();

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Apply sorting
  const sortedProducts = [...filteredProducts];
  if (sortBy === 'price-low') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    sortedProducts.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else {
    // featured or default: keep original order (by id)
    sortedProducts.sort((a, b) => a.id - b.id);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartItems={cartItems}
        wishlist={wishlist}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        onOpenCart={() => setIsCartOpen(true)}
      />
      
      <HeroSection />
      
      <FeaturesSection />
      
        <ProductsSection
        products={sortedProducts}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
        addToCart={addToCart}
        toggleWishlist={toggleWishlist}
        wishlist={wishlist}
      />

      {/* About Section (embedded on home) */}
      <section id="about" className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">About AgriHen Ethiopia</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">We connect Ethiopian farmers directly with consumers — fresh, traceable, and farmer-supported produce delivered responsibly.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-semibold mb-2 text-slate-800">Direct From Farmers</h3>
            <p className="text-slate-600">We connect you with farmers so you get fresher products and farmers get fair prices.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-semibold mb-2 text-slate-800">Traceable Produce</h3>
            <p className="text-slate-600">Every product includes sourcing information so you know where it came from.</p>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-xl font-semibold mb-2 text-slate-800">Sustainable Practices</h3>
            <p className="text-slate-600">We prioritize sustainable and regenerative farming practices.</p>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-4 text-slate-800">FAQ</h3>
          <div className="space-y-3">
            {[
              { q: 'How do you source products?', a: 'We partner directly with registered farmers and cooperatives.' },
              { q: 'Can I track my order?', a: 'Yes — once orders are placed you can view status in your account.' },
              { q: 'Do you ship internationally?', a: 'Currently we focus on domestic delivery within Ethiopia.' },
            ].map((f, i) => (
              <div key={f.q} className="border border-slate-100 rounded-lg">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full text-left px-4 py-3 flex justify-between items-center">
                  <span className="font-medium text-slate-800">{f.q}</span>
                  <span className="text-slate-700">{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && (
                  <div className="px-4 pb-4 text-slate-600">{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-white p-8 rounded-xl">
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h4 className="text-xl font-semibold text-slate-800">Subscribe for updates</h4>
              <p className="text-slate-600">Get product drops, farmer stories, and seasonal offers.</p>
            </div>
            <form onSubmit={(e)=>{e.preventDefault(); if(!aboutEmail) return; const list=JSON.parse(localStorage.getItem('newsletter')||'[]'); list.push({email:aboutEmail,date:new Date().toISOString()}); localStorage.setItem('newsletter',JSON.stringify(list)); setAboutSubscribed(true); setAboutEmail('')}} className="mt-4 md:mt-0 md:flex items-center gap-3">
              <input type="email" value={aboutEmail} onChange={e=>setAboutEmail(e.target.value)} placeholder="you@example.com" className="px-4 py-2 rounded-lg border border-slate-300 outline-none text-slate-900" />
              <button className="mt-2 md:mt-0 px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Subscribe</button>
            </form>
          </div>
          {aboutSubscribed && <p className="mt-3 text-sm text-green-600">Thanks — you are subscribed!</p>}
        </div>
      </section>

      {/* Contact Section (embedded on home) */}
      <section id="contact" className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800">Contact Us</h2>
          <p className="text-slate-600">Questions? Feedback? We'd love to hear from you.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-xl">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-3 h-12 rounded-full bg-green-600" />
              <div>
                <h3 className="text-3xl font-bold mb-1 text-slate-800">Send a message</h3>
                <p className="text-sm text-slate-600">We&apos;d love to hear from you — questions, feedback or partnership inquiries.</p>
              </div>
            </div>

            <form onSubmit={(e) => {
                e.preventDefault();
                if (!contactName || !contactEmail || !contactMessage) {
                  setContactStatus({ type: 'error', text: 'Please fill in all fields.' });
                  return;
                }
                try {
                  const msgs = JSON.parse(localStorage.getItem('messages') || '[]');
                  msgs.push({ name: contactName, email: contactEmail, message: contactMessage, date: new Date().toISOString() });
                  localStorage.setItem('messages', JSON.stringify(msgs));
                  setContactStatus({ type: 'success', text: 'Message sent — we will contact you soon.' });
                  setContactName('');
                  setContactEmail('');
                  setContactMessage('');
                } catch (err) {
                  setContactStatus({ type: 'error', text: 'Could not send message.' });
                }
              }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Your name</span>
                  <input value={contactName} onChange={e=>setContactName(e.target.value)} placeholder="Your name" className="mt-1 w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 text-slate-900 placeholder-slate-400 shadow-sm" />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Email address</span>
                  <input value={contactEmail} onChange={e=>setContactEmail(e.target.value)} placeholder="you@example.com" className="mt-1 w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 text-slate-900 placeholder-slate-400 shadow-sm" />
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">Message</span>
                <textarea value={contactMessage} onChange={e=>setContactMessage(e.target.value)} placeholder="How can we help?" className="mt-1 w-full px-4 py-3 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 h-36 resize-none text-slate-900 placeholder-slate-400 leading-relaxed shadow-sm" />
              </label>

              <div className="flex items-center gap-4">
                <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 shadow-lg transition">
                  Send Message
                </button>
                {contactStatus && (
                  <p className={`text-sm ${contactStatus.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>{contactStatus.text}</p>
                )}
              </div>
            </form>
          </div>

          <div>
              <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm mb-6">
                <h4 className="font-semibold text-lg mb-2 text-slate-800">Customer Support</h4>
                <p className="text-slate-800">support@agrihen.et</p>
                <p className="text-slate-800">+251 900 000000</p>
              </div>

              <div className="bg-white p-6 rounded-lg border border-slate-100 shadow-sm">
                <h4 className="font-semibold text-lg mb-2 text-slate-800">Visit Us</h4>
                <p className="text-slate-800">Addis Ababa, Ethiopia</p>
                <p className="text-slate-800">Office hours: Mon-Fri 9:00 - 17:00</p>
              </div>
          </div>
        </div>
      </section>
      
      <CartSummary 
        cartItems={cartItems} 
        onOpenCart={() => setIsCartOpen(true)}
      />
      
      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
      />
      
      <Footer />
    </div>
  );
}