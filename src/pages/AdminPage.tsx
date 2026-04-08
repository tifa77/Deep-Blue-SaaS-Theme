import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Copy, ExternalLink, Zap } from 'lucide-react';

const INDUSTRIES = ['Plumbing', 'Cleaning', 'Printing', 'Carpentry', 'HVAC', 'Electrical', 'Other'];

export default function AdminPage() {
  const [form, setForm] = useState({ 
    biz_name: '', industry: '', city: '', phone: '', website: '', booking: '' 
  });
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => 
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (form.biz_name) params.append('biz_name', form.biz_name);
    if (form.industry) params.append('industry', form.industry);
    if (form.city) params.append('city', form.city);
    if (form.booking) params.append('booking', form.booking);
    
    // Construct full URL relative to origin
    const fullUrl = `${window.location.origin}/demo?${params.toString()}`;
    setUrl(fullUrl);
    setCopied(false);
  };

  const copyUrl = async () => {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ padding: '1.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ padding: 6, background: '#111', borderRadius: 8, border: '1px solid #333' }}>
            <Bot size={20} color="var(--col-gold)" />
          </div>
          <span style={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: '1.125rem' }}>
            Elegant Options <span style={{ color: 'var(--col-gold)', fontWeight: 400 }}>AI</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="container" style={{ flex: 1, padding: '4rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '3rem', maxWidth: 640 }}>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginBottom: '1rem', textTransform: 'none' }}>
            Smart AI Employee Generator
          </h1>
          <p style={{ fontSize: '1.125rem' }}>
            Instantly deploy a pain-focused, personalized AI demo for your prospect.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="glass"
          style={{ width: '100%', maxWidth: 700, borderRadius: 'var(--r-xl)', padding: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            
            {/* Biz Name */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Business Name <span className="text-electric">*</span></label>
              <input name="biz_name" value={form.biz_name} onChange={change} className="form-input" placeholder="e.g. Apex Plumbing" required />
            </div>

            {/* Industry */}
            <div>
              <label className="form-label">Industry <span className="text-electric">*</span></label>
              <select name="industry" value={form.industry} onChange={change} className="form-input" required>
                <option value="">Select...</option>
                {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>

            {/* City */}
            <div>
              <label className="form-label">City <span className="text-electric">*</span></label>
              <input name="city" value={form.city} onChange={change} className="form-input" placeholder="e.g. Dallas, TX" required />
            </div>

            {/* Phone */}
            <div>
              <label className="form-label">Phone Number</label>
              <input name="phone" value={form.phone} onChange={change} className="form-input" placeholder="(555) 000-000" />
            </div>

            {/* Website URL */}
            <div>
              <label className="form-label">Website URL <span className="text-electric">*</span></label>
              <input name="website" type="url" value={form.website} onChange={change} className="form-input" placeholder="https://" required />
            </div>

            {/* Booking Link */}
            <div style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Calendar Booking Link <span className="text-electric">*</span></label>
              <input name="booking" type="url" value={form.booking} onChange={change} className="form-input" placeholder="https://calendly.com/..." required />
            </div>

            {/* Submit */}
            <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
              <button type="submit" className="btn btn-gold" style={{ width: '100%', padding: '1.125rem' }}>
                <Zap size={18} /> DEPLOY PROSPECT'S AI EMPLOYEE
              </button>
            </div>

          </form>

          {/* Generated URL Output */}
          {url && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: '2rem' }}>
              <p style={{ color: 'var(--col-gold)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                Demo URL Generated:
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <code style={{ 
                  flex: 1, padding: '1rem', background: 'rgba(0,0,0,0.5)', 
                  border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--r-md)',
                  color: '#007AFF', fontSize: '0.85rem', overflowX: 'auto', whiteSpace: 'nowrap'
                }}>
                  {url}
                </code>
                <button onClick={copyUrl} className="btn-glass" style={{ padding: '0 1rem', borderRadius: 'var(--r-md)' }}>
                  {copied ? <span style={{ color: '#10B981', fontWeight: 700 }}>Copied!</span> : <Copy size={18} />}
                </button>
                <a href={url} target="_blank" rel="noreferrer" className="btn btn-electric" style={{ padding: '0 1rem', borderRadius: 'var(--r-md)' }}>
                  <ExternalLink size={18} />
                </a>
              </div>
            </motion.div>
          )}

        </motion.div>
      </main>
    </div>
  );
}
