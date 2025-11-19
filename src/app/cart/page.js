
'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';

const CartPage = () => {
  const { items, removeFromCart, updateQuantity } = useCart();
  const [customerDetails, setCustomerDetails] = useState({
    name: '',
    phone: '',
    address: '',
  });

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = 40;
  const total = subtotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerDetails(prev => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = () => {
    const orderSummary = items.map(item => `${item.name} x ${item.quantity}`).join('\\n');
    const message = `
      New Order from Sandhya Gruhudyog Website:%0a
      %0a*Items:*%0a${orderSummary}%0a
      %0a*Total Price:* ₹${total}%0a
      %0a*Customer Details:*%0a
      Name: ${customerDetails.name}%0a
      Phone: ${customerDetails.phone}%0a
      Address: ${customerDetails.address}%0a
      %0aCOD Order - Pune Delivery Only
    `;
    const whatsappUrl = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(message.trim())}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-beige">
      <Header />
      <main className="container mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-center text-dark-text mb-12">Shopping Cart</h1>
        {items.length === 0 ? (
          <p className="text-center text-lg">Your cart is empty.</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {items.map(item => (
                <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md mb-4">
                  <div className="flex items-center">
                    <Image src={item.image} alt={item.name} width={80} height={80} className="rounded-md" />
                    <div className="ml-4">
                      <h2 className="text-lg font-bold">{item.name}</h2>
                      <p>₹{item.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                      className="w-16 text-center border rounded-md"
                    />
                    <button onClick={() => removeFromCart(item.id)} className="ml-4 text-red-500">Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>₹{shipping}</span>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
              <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">Customer Details</h3>
                <input type="text" name="name" placeholder="Name" onChange={handleInputChange} className="w-full p-2 border rounded-md mb-4" />
                <input type="text" name="phone" placeholder="Phone" onChange={handleInputChange} className="w-full p-2 border rounded-md mb-4" />
                <textarea name="address" placeholder="Address" onChange={handleInputChange} className="w-full p-2 border rounded-md mb-4" />
                <button onClick={handlePlaceOrder} className="w-full bg-yellow text-dark-text py-3 rounded-full text-lg hover:bg-deep-orange hover:text-white transition-colors">
                  Place Order via WhatsApp
                </button>
                <p className="text-center mt-4 text-sm text-gray-600">Pune delivery only. Flat ₹40 shipping.</p>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CartPage;
