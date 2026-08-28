import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

export default function Category() {
  const { id } = useParams<{ id: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOption, setSortOption] = useState<string>('recommended');

  const categoryName = id ? decodeURIComponent(id) : '';

  useEffect(() => {
    setLoading(true);
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        // Match the category string (accounting for "Bags" vs "BAGS & LEATHER GOODS" loosely if needed)
        const filtered = data.filter((p: Product) => 
          p.category.toUpperCase().includes(categoryName.toUpperCase()) || 
          categoryName.toUpperCase().includes(p.category.toUpperCase())
        );
        setProducts(filtered);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to load products", err);
        setLoading(false);
      });
  }, [id, categoryName]);

  const sortedProducts = [...products].sort((a, b) => {
    if (sortOption === 'price-asc') return a.price - b.price;
    if (sortOption === 'price-desc') return b.price - a.price;
    return 0; // recommended or default
  });

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 border-b border-gray-100 pb-4 gap-4">
        <h1 className="text-sm font-semibold tracking-widest text-gray-900 uppercase">{categoryName}</h1>
        <div className="flex items-center gap-6 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <label htmlFor="sort" className="font-medium text-black">Sort:</label>
            <select 
              id="sort"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-transparent border-none outline-none cursor-pointer focus:ring-0 text-gray-600 hover:text-black transition-colors"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
          <span className="cursor-pointer hover:text-black">Refine</span>
        </div>
      </div>
      
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-[4/5] bg-gray-100 mb-4 rounded-sm"></div>
              <div className="h-4 bg-gray-100 w-2/3 mb-2"></div>
              <div className="h-4 bg-gray-100 w-1/3"></div>
            </div>
          ))}
        </div>
      ) : sortedProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 mb-4">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-12">
          {sortedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
