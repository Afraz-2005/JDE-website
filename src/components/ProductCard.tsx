import React from 'react';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  key?: React.Key;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="relative aspect-[4/5] bg-[#f5f5f5] mb-4 overflow-hidden">
        {product.isNew && (
          <span className="absolute top-4 left-4 text-[10px] tracking-widest font-semibold z-10 text-gray-800">
            NEW
          </span>
        )}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex justify-between items-start gap-4">
        <h3 className="text-sm font-medium text-gray-900 leading-snug">{product.name}</h3>
        <p className="text-sm font-medium whitespace-nowrap">{formatCurrency(product.price)}</p>
      </div>
    </Link>
  );
}
