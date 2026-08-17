'use client';

import { useCart } from '@/lib/store/CartContext';
import Link from 'next/link';

export default function FloatingCart() {
  const { items, total } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (itemCount === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      backgroundColor: 'var(--deep-espresso)',
      color: 'white',
      padding: '1rem 2rem',
      borderRadius: '50px',
      display: 'flex',
      alignItems: 'center',
      gap: '2rem',
      boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
      zIndex: 100,
      fontFamily: 'var(--font-ui), sans-serif'
    }}>
      <div>
        <span style={{ fontWeight: 'bold' }}>{itemCount} items</span>
        <span style={{ margin: '0 0.5rem', color: 'var(--muted-olive)' }}>|</span>
        <span>₹{total}</span>
      </div>
      <Link href="/checkout" style={{
        backgroundColor: 'var(--burnt-terracotta)',
        padding: '0.5rem 1rem',
        borderRadius: '25px',
        fontWeight: 600,
        textTransform: 'uppercase',
        fontSize: '0.85rem',
        letterSpacing: '0.05em'
      }}>
        Checkout
      </Link>
    </div>
  );
}
