'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';

export default function ReservePage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    guests: '2',
    time: '',
    name: '',
    phone: '',
    email: '',
    specialRequest: ''
  });
  
  const [reservationToken, setReservationToken] = useState('');

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call to save reservation
    setTimeout(() => {
      setReservationToken(`RES-${Math.floor(1000 + Math.random() * 9000)}`);
      setStep(6); // Success step
    }, 1500);
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <div className="step-container">
            <h2>Step 1: Select Date</h2>
            <input 
              type="date" 
              value={formData.date} 
              onChange={e => setFormData({...formData, date: e.target.value})}
              style={{ width: '100%', padding: '1rem', marginTop: '1rem', border: '1px solid var(--soft-stone)', borderRadius: '4px', fontFamily: 'var(--font-ui)' }}
            />
            <button 
              onClick={nextStep} 
              disabled={!formData.date}
              style={{ width: '100%', padding: '1rem', marginTop: '2rem', backgroundColor: 'var(--deep-espresso)', color: 'white', border: 'none', borderRadius: '4px', cursor: formData.date ? 'pointer' : 'not-allowed' }}>
              Continue
            </button>
          </div>
        );
      case 2:
        return (
          <div className="step-container">
            <h2>Step 2: Number of Guests</h2>
            <select 
              value={formData.guests} 
              onChange={e => setFormData({...formData, guests: e.target.value})}
              style={{ width: '100%', padding: '1rem', marginTop: '1rem', border: '1px solid var(--soft-stone)', borderRadius: '4px', fontFamily: 'var(--font-ui)' }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
              ))}
            </select>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button onClick={prevStep} style={{ flex: 1, padding: '1rem', backgroundColor: 'white', border: '1px solid var(--deep-espresso)', color: 'var(--deep-espresso)', borderRadius: '4px', cursor: 'pointer' }}>Back</button>
              <button onClick={nextStep} style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--deep-espresso)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Continue</button>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="step-container">
            <h2>Step 3: Select Time</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginTop: '1rem' }}>
              {['08:00 AM', '09:00 AM', '12:30 PM', '01:30 PM', '06:30 PM', '07:30 PM'].map(time => (
                <button 
                  key={time}
                  onClick={() => setFormData({...formData, time})}
                  style={{ padding: '1rem', border: formData.time === time ? '2px solid var(--burnt-terracotta)' : '1px solid var(--soft-stone)', backgroundColor: formData.time === time ? '#fff4f0' : 'white', borderRadius: '4px', cursor: 'pointer', fontFamily: 'var(--font-utility)' }}
                >
                  {time}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button onClick={prevStep} style={{ flex: 1, padding: '1rem', backgroundColor: 'white', border: '1px solid var(--deep-espresso)', color: 'var(--deep-espresso)', borderRadius: '4px', cursor: 'pointer' }}>Back</button>
              <button onClick={nextStep} disabled={!formData.time} style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--deep-espresso)', color: 'white', border: 'none', borderRadius: '4px', cursor: formData.time ? 'pointer' : 'not-allowed' }}>Continue</button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="step-container">
            <h2>Step 4: Your Details</h2>
            <input type="text" placeholder="Full Name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{ width: '100%', padding: '1rem', marginTop: '1rem', border: '1px solid var(--soft-stone)', borderRadius: '4px', fontFamily: 'var(--font-ui)' }} />
            <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ width: '100%', padding: '1rem', marginTop: '1rem', border: '1px solid var(--soft-stone)', borderRadius: '4px', fontFamily: 'var(--font-ui)' }} />
            <input type="tel" placeholder="Phone Number" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={{ width: '100%', padding: '1rem', marginTop: '1rem', border: '1px solid var(--soft-stone)', borderRadius: '4px', fontFamily: 'var(--font-ui)' }} />
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button onClick={prevStep} style={{ flex: 1, padding: '1rem', backgroundColor: 'white', border: '1px solid var(--deep-espresso)', color: 'var(--deep-espresso)', borderRadius: '4px', cursor: 'pointer' }}>Back</button>
              <button onClick={nextStep} disabled={!formData.name || !formData.email || !formData.phone} style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--deep-espresso)', color: 'white', border: 'none', borderRadius: '4px', cursor: (formData.name && formData.email && formData.phone) ? 'pointer' : 'not-allowed' }}>Continue</button>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="step-container">
            <h2>Step 5: Confirm Reservation</h2>
            <div style={{ marginTop: '1rem', padding: '1.5rem', backgroundColor: '#f9f9f9', borderRadius: '8px', border: '1px solid var(--soft-stone)' }}>
              <p style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-ui)' }}><strong>Date:</strong> {formData.date}</p>
              <p style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-ui)' }}><strong>Time:</strong> {formData.time}</p>
              <p style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-ui)' }}><strong>Guests:</strong> {formData.guests}</p>
              <p style={{ marginBottom: '0.5rem', fontFamily: 'var(--font-ui)' }}><strong>Name:</strong> {formData.name}</p>
              <p style={{ marginTop: '1rem', color: 'var(--burnt-terracotta)', fontWeight: 'bold' }}>Reservation Charge: FREE</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button onClick={prevStep} style={{ flex: 1, padding: '1rem', backgroundColor: 'white', border: '1px solid var(--deep-espresso)', color: 'var(--deep-espresso)', borderRadius: '4px', cursor: 'pointer' }}>Back</button>
              <button onClick={handleSubmit} style={{ flex: 1, padding: '1rem', backgroundColor: 'var(--burnt-terracotta)', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Confirm Booking</button>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="step-container" style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'var(--deep-espresso)' }}>Your table is reserved.</h2>
            <p style={{ marginTop: '1rem', color: 'var(--muted-text)', marginBottom: '2rem' }}>Please present this booking invoice upon arrival.</p>
            
            <div style={{ padding: '2rem', border: '2px dashed var(--soft-stone)', borderRadius: '8px', display: 'inline-block', backgroundColor: 'white' }}>
              <p style={{ textTransform: 'uppercase', color: 'var(--muted-olive)', fontSize: '0.85rem' }}>Reservation ID</p>
              <p style={{ fontFamily: 'var(--font-utility)', fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--deep-espresso)', margin: '1rem 0' }}>{reservationToken}</p>
              
              <div style={{ margin: '1.5rem 0' }}>
                <QRCodeSVG value={`https://nomaco.example.com/reservation/${reservationToken}`} size={120} style={{ margin: '0 auto' }} />
              </div>
              
              <p style={{ fontFamily: 'var(--font-ui)', fontWeight: 'bold' }}>{formData.name}</p>
              <p style={{ fontFamily: 'var(--font-ui)' }}>{formData.date} at {formData.time} — {formData.guests} Guests</p>
              <p style={{ marginTop: '1rem', color: 'var(--burnt-terracotta)', fontWeight: 'bold' }}>Status: Confirmed (Free Charge)</p>
            </div>
            
            <div style={{ marginTop: '3rem' }}>
              <Link href="/" style={{ padding: '1rem 2rem', backgroundColor: 'transparent', border: '1px solid var(--deep-espresso)', color: 'var(--deep-espresso)', borderRadius: '4px', textDecoration: 'none', fontWeight: 500 }}>
                Back to Home
              </Link>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main style={{ padding: '120px 5% 5rem', minHeight: '100vh', backgroundColor: 'var(--warm-ivory)' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', padding: '3rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        {step < 6 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3rem', borderBottom: '2px solid var(--soft-stone)', paddingBottom: '1rem' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--deep-espresso)', margin: 0 }}>Reserve a Table</h1>
            <span style={{ fontFamily: 'var(--font-utility)', color: 'var(--muted-olive)', display: 'flex', alignItems: 'center' }}>STEP 0{step}/05</span>
          </div>
        )}
        
        {renderStep()}
      </div>
    </main>
  );
}
