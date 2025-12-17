// components/ProductFilters.js
'use client';
import React from 'react';

const ProductFilters = ({ 
  categories, 
  selectedCategory, 
  setSelectedCategory, 
  sortBy, 
  setSortBy 
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === category.id
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white text-slate-600 hover:bg-green-50 border border-slate-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="text-slate-600">Sort by:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilters;