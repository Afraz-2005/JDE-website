import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Order } from '../types';
import { formatCurrency } from '../lib/utils';
import { CheckCircle2, Package, Truck } from 'lucide-react';

export default function OrderTracking() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then(res => res.json())
      .then(data => {
        if (!data.error) setOrder(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-32 text-center text-sm tracking-widest">LOADING...</div>;
  if (!order) return <div className="pt-32 text-center">Order not found.</div>;

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-3xl mx-auto min-h-screen">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-full mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h1 className="text-2xl font-playfair font-medium mb-2">Order Confirmed</h1>
        <p className="text-gray-500 text-sm mb-6">Thank you for your purchase. We've received your order.</p>
        <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Order #{order.id}</p>
      </div>

      <div className="bg-gray-50 p-6 md:p-8 mb-8 border border-gray-100">
        <h2 className="text-sm font-semibold tracking-widest mb-6 border-b border-gray-200 pb-4">SHIPMENT STATUS</h2>
        
        <div className="relative">
          <div className="absolute left-[15px] top-4 bottom-4 w-px bg-gray-200"></div>
          
          <div className="flex items-start mb-8 relative">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center z-10 shrink-0">
              <Package className="w-4 h-4 text-white" />
            </div>
            <div className="ml-4 pt-1.5">
              <p className="text-sm font-medium">Order Placed</p>
              <p className="text-xs text-gray-500 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
            </div>
          </div>
          
          <div className="flex items-start relative opacity-50">
            <div className="w-8 h-8 bg-white border-2 border-gray-300 rounded-full flex items-center justify-center z-10 shrink-0">
              <Truck className="w-4 h-4 text-gray-400" />
            </div>
            <div className="ml-4 pt-1.5">
              <p className="text-sm font-medium">In Transit</p>
              <p className="text-xs text-gray-500 mt-1">Pending carrier update</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-gray-500 mb-3">SHIPPING ADDRESS</h3>
          <p className="text-sm text-gray-800">{order.shippingAddress}</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold tracking-widest text-gray-500 mb-3">CONTACT</h3>
          <p className="text-sm text-gray-800">{order.email}</p>
        </div>
      </div>

      <div className="text-center">
        <Link to="/" className="text-sm border-b border-black font-semibold tracking-widest pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors">
          CONTINUE SHOPPING
        </Link>
      </div>
    </div>
  );
}
