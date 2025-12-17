// components/ProductsSection.js
'use client';
import React from 'react';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';

const ProductsSection = ({ 
  products, 
  categories, 
  selectedCategory, 
  setSelectedCategory,
  sortBy,
  setSortBy,
  addToCart,
  toggleWishlist,
  wishlist
}) => {
  return (
    <section id="products" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-slate-600">
            Buy Fresh Ethiopian Farm Products
          </p>
        </div>

        <ProductFilters
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;