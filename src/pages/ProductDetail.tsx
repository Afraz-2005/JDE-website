import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Product } from '../types';
import { useStore } from '../store';
import { formatCurrency } from '../lib/utils';
import { ChevronLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useStore();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) navigate('/');
        else setProduct(data);
        setLoading(false);
      })
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (loading || !product) {
    return <div className="pt-32 text-center text-sm tracking-widest">LOADING...</div>;
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity: 1 });
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-[1600px] mx-auto min-h-screen flex flex-col md:flex-row gap-12">
      <button onClick={() => navigate(-1)} className="md:hidden flex items-center text-xs tracking-widest mb-4">
        <ChevronLeft className="w-4 h-4 mr-1" /> BACK
      </button>
      
      <div className="flex-1 bg-[#f5f5f5] aspect-[4/5] md:aspect-auto md:h-[80vh] sticky top-24">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover mix-blend-multiply"
        />
      </div>

      <div className="w-full md:w-[400px] flex flex-col pt-8">
        <h1 className="text-2xl font-medium text-gray-900 mb-2">{product.name}</h1>
        <p className="text-lg font-medium text-gray-600 mb-8">{formatCurrency(product.price)}</p>
        
        <div className="prose prose-sm text-gray-600 mb-12">
          <p>A minimalist staple crafted from premium materials. This {product.category.toLowerCase()} offers an effortless aesthetic, designed to elevate your everyday rotation with refined simplicity and enduring quality.</p>
        </div>

        <button 
          onClick={handleAddToCart}
          className="w-full bg-black text-white py-4 text-sm font-semibold tracking-widest hover:bg-black/90 transition-colors uppercase mb-4"
        >
          Add to Cart
        </button>
        
        <div className="text-xs text-gray-500 space-y-4 mt-8 pt-8 border-t border-gray-200">
          <p>Complimentary shipping on orders over {formatCurrency(300000)}.</p>
          <p>Returns accepted within 14 days of delivery.</p>
        </div>
      </div>
    </div>
  );
}
