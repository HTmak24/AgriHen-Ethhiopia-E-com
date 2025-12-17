// components/CartSummary.js
import React from 'react';

const CartSummary = ({ cartItems, onOpenCart  }) => {
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-2xl shadow-2xl p-4 border border-slate-200 z-40">
      <div className="flex items-center justify-between mb-2">
        <span className="font-semibold text-slate-800">Cart Total: </span>
        <span className="text-2xl font-bold text-green-600"> {cartTotal.toFixed(2)} Birr</span>
      </div>
      <button onClick={onOpenCart} className="w-full bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
        Checkout ({cartItems.length} items)
      </button>
    </div>
  );
};

export default CartSummary;