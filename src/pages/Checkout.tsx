import React, { useState } from 'react';
import { useStore } from '../store';
import { useNavigate, Link } from 'react-router-dom';
import { formatCurrency } from '../lib/utils';
import { ChevronLeft } from 'lucide-react';

export default function Checkout() {
  const { cart, clearCart, user } = useStore();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: ''
  });

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 300000 ? 0 : 2500;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <div className="pt-32 px-4 text-center">
        <p className="text-gray-500 mb-4">Your cart is empty.</p>
        <Link to="/" className="text-sm border-b border-black font-semibold tracking-widest pb-1">RETURN TO SHOP</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          total,
          email: formData.email,
          shippingAddress: `${formData.address}, ${formData.city} ${formData.postalCode}`,
          guest: !user
        })
      });

      if (res.ok) {
        const order = await res.json();
        clearCart();
        navigate(`/order-tracking/${order.id}`);
      }
    } catch (err) {
      console.error("Checkout failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-12 px-4 md:px-8 max-w-5xl mx-auto min-h-screen">
      <Link to="/" className="inline-flex items-center text-xs tracking-widest mb-8 text-gray-500 hover:text-black">
        <ChevronLeft className="w-4 h-4 mr-1" /> BACK TO SHOP
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-lg font-medium mb-6">Contact & Shipping</h2>
          <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="First Name"
                value={formData.firstName}
                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
              />
              <input
                type="text"
                required
                placeholder="Last Name"
                value={formData.lastName}
                onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
              />
            </div>
            <div>
              <input
                type="text"
                required
                placeholder="Address"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                required
                placeholder="City"
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
              />
              <input
                type="text"
                required
                placeholder="Postal Code"
                value={formData.postalCode}
                onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
                className="w-full border border-gray-300 p-3 text-sm outline-none focus:border-black"
              />
            </div>
          </form>
        </div>

        <div className="bg-gray-50 p-8">
          <h2 className="text-lg font-medium mb-6">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {cart.map(item => (
              <div key={item.id} className="flex gap-4">
                <div className="w-16 h-16 bg-white relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-gray-500">{item.category}</p>
                </div>
                <p className="text-sm font-medium">{formatCurrency(item.price * item.quantity)}</p>
              </div>
            ))}
          </div>
          
          <div className="space-y-3 text-sm pt-6 border-t border-gray-200">
            <div className="flex justify-between text-gray-500">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
            </div>
            <div className="flex justify-between font-medium text-base pt-3 border-t border-gray-200">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <button
            form="checkout-form"
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-4 mt-8 text-sm font-semibold tracking-widest hover:bg-black/90 transition-colors disabled:opacity-50"
          >
            {loading ? 'PROCESSING...' : 'PLACE ORDER'}
          </button>
        </div>
      </div>
    </div>
  );
}
