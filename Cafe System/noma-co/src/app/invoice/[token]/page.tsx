'use client';

import { use } from 'react';
import Link from 'next/link';

export default function InvoicePage({ params }: { params: Promise<{ token: string }> }) {
  const resolvedParams = use(params);
  
  // Hardcoded for demo purposes since we haven't built the full backend logic to save the cart state into the database yet
  const mockTotal = 520;
  const mockTax = 26;
  const mockSubtotal = 494;

  return (
    <main style={{ padding: '80px 5% 5rem', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: 'white', padding: '4rem', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--deep-espresso)', paddingBottom: '2rem', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', color: 'var(--deep-espresso)', margin: 0 }}>NOMA & CO.</h1>
            <p style={{ fontFamily: 'var(--font-utility)', color: 'var(--muted-text)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              21 Jubilee Hills<br/>
              Hyderabad, Telangana
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h2 style={{ fontFamily: 'var(--font-ui)', fontSize: '1.5rem', color: 'var(--deep-espresso)', margin: 0 }}>INVOICE</h2>
            <p style={{ fontFamily: 'var(--font-utility)', color: 'var(--muted-text)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
              Order: {resolvedParams.token}<br/>
              Date: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem', fontFamily: 'var(--font-ui)' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--soft-stone)', textAlign: 'left', color: 'var(--muted-olive)' }}>
              <th style={{ padding: '1rem 0' }}>Item</th>
              <th style={{ padding: '1rem 0', textAlign: 'center' }}>Qty</th>
              <th style={{ padding: '1rem 0', textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '1rem 0' }}>Espresso Tonic</td>
              <td style={{ padding: '1rem 0', textAlign: 'center' }}>1</td>
              <td style={{ padding: '1rem 0', textAlign: 'right' }}>₹280</td>
            </tr>
            <tr style={{ borderBottom: '1px solid #f0f0f0' }}>
              <td style={{ padding: '1rem 0' }}>Brown Butter Croissant</td>
              <td style={{ padding: '1rem 0', textAlign: 'center' }}>1</td>
              <td style={{ padding: '1rem 0', textAlign: 'right' }}>₹240</td>
            </tr>
          </tbody>
        </table>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '300px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', fontFamily: 'var(--font-ui)', color: 'var(--muted-text)' }}>
              <span>Subtotal</span>
              <span>₹{mockSubtotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', fontFamily: 'var(--font-ui)', color: 'var(--muted-text)' }}>
              <span>Tax (5%)</span>
              <span>₹{mockTax}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderTop: '2px solid var(--deep-espresso)', fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--deep-espresso)' }}>
              <span>Total Paid</span>
              <span>₹{mockTotal}</span>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--muted-text)' }}>Thank you for visiting NOMA & CO.</p>
        </div>

      </div>

      <div style={{ textAlign: 'center', marginTop: '2rem' }}>
        <button 
          onClick={() => window.print()}
          style={{ padding: '1rem 2rem', backgroundColor: 'var(--deep-espresso)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontFamily: 'var(--font-ui)', marginRight: '1rem' }}>
          Print Invoice
        </button>
        <Link href="/" style={{ textDecoration: 'none', color: 'var(--deep-espresso)', fontFamily: 'var(--font-ui)', fontWeight: 500 }}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
