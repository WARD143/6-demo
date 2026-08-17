'use client';

import { use } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';

export default function OrderSuccessPage({ params }: { params: Promise<{ token: string }> }) {
  const resolvedParams = use(params);

  return (
    <main style={{ padding: '120px 5% 5rem', minHeight: '100vh', backgroundColor: 'var(--warm-ivory)', textAlign: 'center' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '4rem 2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--deep-espresso)', marginBottom: '1rem' }}>Order Successful!</h1>
        <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--muted-text)', marginBottom: '3rem' }}>
          Your payment has been processed. Please present this token at the counter or wait at your table.
        </p>

        <div style={{ padding: '2rem', border: '2px dashed var(--soft-stone)', borderRadius: '8px', marginBottom: '3rem', display: 'inline-block' }}>
          <p style={{ fontFamily: 'var(--font-ui)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--muted-olive)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Order Token</p>
          <p style={{ fontFamily: 'var(--font-utility)', fontSize: '3rem', fontWeight: 'bold', color: 'var(--deep-espresso)', marginBottom: '2rem' }}>{resolvedParams.token}</p>
          
          <QRCodeSVG value={`https://nomaco.example.com/invoice/${resolvedParams.token}`} size={150} style={{ margin: '0 auto' }} />
          <p style={{ marginTop: '1rem', fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--muted-text)' }}>Scan to view digital invoice</p>
        </div>

        <div>
          <Link href={`/invoice/${resolvedParams.token}`} style={{ display: 'inline-block', padding: '1rem 2rem', backgroundColor: 'var(--burnt-terracotta)', color: 'white', borderRadius: '4px', textDecoration: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500, marginRight: '1rem' }}>
            View Invoice
          </Link>
          <Link href="/menu" style={{ display: 'inline-block', padding: '1rem 2rem', backgroundColor: 'transparent', border: '1px solid var(--deep-espresso)', color: 'var(--deep-espresso)', borderRadius: '4px', textDecoration: 'none', fontFamily: 'var(--font-ui)', fontWeight: 500 }}>
            Order More
          </Link>
        </div>
      </div>
    </main>
  );
}
