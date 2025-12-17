// components/ProductCard.js
'use client';
import React from 'react';
import { Heart, Star } from 'lucide-react';

const ProductCard = ({ product, addToCart, toggleWishlist, wishlist }) => {
  const isInWishlist = wishlist.includes(product.id);

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
            {product.badge}
          </span>
        </div>
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-4 right-4 p-2 rounded-full transition-colors ${
            isInWishlist
              ? 'bg-red-500 text-white'
              : 'bg-white/80 text-slate-600 hover:bg-white'
          }`}
        >
          <Heart className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-slate-800 mb-2 group-hover:text-green-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-slate-300'
                }`}
              />
            ))}
          </div>
          <span className="text-slate-600 text-sm ml-2">
            {product.rating} ({product.reviews} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-slate-800">
              {product.price} Birr
            </span>
            {product.originalPrice && (
              <span className="text-slate-500 line-through">
                {product.originalPrice} Birr
              </span>
            )}
          </div>
          {product.originalPrice && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm font-medium">
              Save {(product.originalPrice - product.price).toFixed(2)} Birr
            </span>
          )}
        </div>

        <button
          onClick={() => addToCart(product)}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors transform hover:scale-105 duration-200 shadow-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;