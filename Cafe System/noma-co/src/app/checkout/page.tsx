'use client';

import { useState } from 'react';
import { useCart } from '@/lib/store/CartContext';
import { useRouter } from 'next/navigation';
import { QRCodeSVG } from 'qrcode.react';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [tableNumber, setTableNumber] = useState('01');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'CASH'>('UPI');
  const [showQR, setShowQR] = useState(false);
  
  // Replace with the user's actual UPI ID once provided
  const upiId = 'akshath0709@fam';
  const payeeName = 'NOMA AND CO';
  const upiUrl = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${total}&cu=INR`;

  if (items.length === 0) {
    return (
      <main style={{ padding: '120px 5% 5rem', minHeight: '100vh', backgroundColor: 'var(--warm-ivory)', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--deep-espresso)' }}>Your cart is empty.</h1>
        <button onClick={() => router.push('/menu')} style={{ marginTop: '2rem', padding: '1rem 2rem', backgroundColor: 'var(--burnt-terracotta)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Back to Menu
        </button>
      </main>
    );
  }

  const handlePayment = async () => {
    if (paymentMethod === 'UPI') {
      setShowQR(true);
    } else {
      confirmPayment();
    }
  };

  const confirmPayment = async () => {
    setIsProcessing(true);
    // Simulate API call to create order and invoice
    setTimeout(() => {
      clearCart();
      const mockToken = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      router.push(`/order-success/${mockToken}`);
    }, 1500);
  };

  return (
    <main style={{ padding: '120px 5% 5rem', minHeight: '100vh', backgroundColor: 'var(--warm-ivory)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '3rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--deep-espresso)', marginBottom: '2rem' }}>Checkout</h1>
        
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'var(--font-ui)', fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--deep-espresso)' }}>Order Summary</h2>
          {items.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', borderBottom: '1px solid var(--soft-stone)', paddingBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-ui)', color: 'var(--rich-charcoal)' }}>{item.quantity}x {item.name}</span>
              <span style={{ fontFamily: 'var(--font-utility)' }}>₹{item.price * item.quantity}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--deep-espresso)' }}>
            <span>Total</span>
            <span style={{ fontFamily: 'var(--font-utility)' }}>₹{total}</span>
          </div>
        </div>

        <div style={{ marginBottom: '3rem' }}>
          <label style={{ display: 'block', fontFamily: 'var(--font-ui)', marginBottom: '0.5rem', color: 'var(--rich-charcoal)' }}>Table Number (Scanning QR auto-fills this)</label>
          <select 
            value={tableNumber} 
            onChange={e => setTableNumber(e.target.value)}
            style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--soft-stone)', borderRadius: '4px', fontFamily: 'var(--font-ui)' }}
          >
            <option value="01">Table 01</option>
            <option value="02">Table 02</option>
            <option value="03">Table 03</option>
            <option value="04">Table 04</option>
          </select>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <label style={{ display: 'block', fontFamily: 'var(--font-ui)', marginBottom: '1rem', color: 'var(--rich-charcoal)' }}>Payment Method</label>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button 
              onClick={() => setPaymentMethod('UPI')}
              style={{ flex: 1, padding: '1rem', border: paymentMethod === 'UPI' ? '2px solid var(--deep-espresso)' : '1px solid var(--soft-stone)', borderRadius: '4px', backgroundColor: paymentMethod === 'UPI' ? 'var(--deep-espresso)' : 'white', color: paymentMethod === 'UPI' ? 'white' : 'var(--rich-charcoal)', cursor: 'pointer', fontFamily: 'var(--font-ui)', transition: 'all 0.2s' }}>
              UPI (QR Code)
            </button>
            <button 
              onClick={() => setPaymentMethod('CASH')}
              style={{ flex: 1, padding: '1rem', border: paymentMethod === 'CASH' ? '2px solid var(--deep-espresso)' : '1px solid var(--soft-stone)', borderRadius: '4px', backgroundColor: paymentMethod === 'CASH' ? 'var(--deep-espresso)' : 'white', color: paymentMethod === 'CASH' ? 'white' : 'var(--rich-charcoal)', cursor: 'pointer', fontFamily: 'var(--font-ui)', transition: 'all 0.2s' }}>
              Cash at Counter
            </button>
          </div>
        </div>

        {!showQR ? (
          <button 
            onClick={handlePayment} 
            disabled={isProcessing}
            style={{ width: '100%', padding: '1.2rem', backgroundColor: 'var(--burnt-terracotta)', color: 'white', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-ui)', fontSize: '1.1rem', cursor: isProcessing ? 'not-allowed' : 'pointer', transition: 'background-color 0.3s ease' }}
          >
            {isProcessing ? 'Processing Order...' : paymentMethod === 'UPI' ? `Pay ₹${total} via UPI` : `Place Order (Pay ₹${total} in Cash)`}
          </button>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', border: '2px solid var(--soft-stone)', borderRadius: '8px', backgroundColor: '#fafafa' }}>
            <h3 style={{ fontFamily: 'var(--font-ui)', color: 'var(--deep-espresso)', marginBottom: '1rem' }}>Scan to Pay via UPI</h3>
            <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--muted-text)', marginBottom: '2rem', fontSize: '0.9rem' }}>Scan with Google Pay, PhonePe, Paytm, etc.</p>
            
            <div style={{ background: 'white', padding: '1rem', display: 'inline-block', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <QRCodeSVG value={upiUrl} size={200} />
            </div>

            <p style={{ fontFamily: 'var(--font-utility)', fontWeight: 'bold', fontSize: '1.5rem', color: 'var(--deep-espresso)', marginBottom: '2rem' }}>₹{total}</p>

            <button 
              onClick={confirmPayment} 
              disabled={isProcessing}
              style={{ width: '100%', padding: '1.2rem', backgroundColor: 'var(--burnt-terracotta)', color: 'white', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-ui)', fontSize: '1.1rem', cursor: isProcessing ? 'not-allowed' : 'pointer', transition: 'background-color 0.3s ease' }}
            >
              {isProcessing ? 'Confirming Payment...' : 'I have completed the payment'}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
