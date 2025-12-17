// components/CartModal.js
'use client';
import React from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { createOrder } from '../lib/supabase';

const CartModal = ({ isOpen, onClose, cartItems, updateQuantity, removeFromCart }) => {
  const { user } = useAuth();
  const router = useRouter();

  if (!isOpen) return null;

  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleIncreaseQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    updateQuantity(itemId, item.quantity + 1);
  };

  const handleDecreaseQuantity = (itemId) => {
    const item = cartItems.find(i => i.id === itemId);
    if (item.quantity > 1) {
      updateQuantity(itemId, item.quantity - 1);
    }
  };

  const handleCheckout = async () => {
    // Check if user is logged in
    if (!user) {
      router.push('/auth/signin');
      return;
    }

    // Save cart to localStorage for checkout page
    if (typeof window !== 'undefined') {
      localStorage.setItem('checkoutCart', JSON.stringify(cartItems));
    }

    // Navigate to checkout page
    router.push('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-[500px] bg-white shadow-2xl z-50 transform transition-transform">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-green-600" />
              <h2 className="text-2xl font-bold text-slate-800">Your Cart</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-slate-600" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-24 h-24 text-slate-300 mb-4" />
                <h3 className="text-xl font-semibold text-slate-600 mb-2">Your cart is empty</h3>
                <p className="text-slate-500">Add some products to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex gap-4">
                      {/* Product Image */}
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      
                      {/* Product Info */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-800 mb-1">{item.name}</h3>
                        <p className="text-sm text-slate-500 mb-2">{item.unit}</p>
                        <p className="text-lg font-bold text-green-600">{item.price} Birr</p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="self-start p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200">
                      <span className="text-sm font-medium text-slate-600">Quantity:</span>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleDecreaseQuantity(item.id)}
                          className="w-8 h-8 flex items-center justify-center bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4 text-slate-700" />
                        </button>
                        <span className="w-12 text-center font-semibold text-slate-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => handleIncreaseQuantity(item.id)}
                          className="w-8 h-8 flex items-center justify-center bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                        >
                          <Plus className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    </div>

                    {/* Item Subtotal */}
                    <div className="flex justify-between items-center mt-3">
                      <span className="text-sm text-slate-600">Subtotal:</span>
                      <span className="font-bold text-slate-800">
                        {(item.price * item.quantity).toFixed(2)} Birr
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer with Total and Checkout */}
          {cartItems.length > 0 && (
            <div className="border-t border-slate-200 p-6 bg-slate-50">
              {/* Login Prompt if not authenticated */}
              {!user && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800 text-center">
                    Please sign in to complete your purchase
                  </p>
                </div>
              )}

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span className="font-semibold">{cartTotal.toFixed(2)} Birr</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping:</span>
                  <span className="font-semibold">Free</span>
                </div>
                <div className="border-t border-slate-300 pt-3 flex justify-between items-center">
                  <span className="text-lg font-semibold text-slate-800">Total:</span>
                  <span className="text-2xl font-bold text-green-600">
                    {cartTotal.toFixed(2)} Birr
                  </span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold text-lg hover:bg-green-700 transition-colors shadow-lg"
              >
                {user ? 'Proceed to Checkout' : 'Sign In to Checkout'}
              </button>

              <button 
                onClick={onClose}
                className="w-full mt-3 bg-white border border-slate-300 text-slate-700 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartModal;