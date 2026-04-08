import { Globe, Phone, MessageSquare } from 'lucide-react';
import type { BizData } from '../pages/DemoPage';

export default function FeatureGrid({ data }: { data: BizData }) {
  const cards = [
    {
      icon: <Globe size={24} color="var(--col-cyan)" />,
      title: 'Website Chat',
      body: `Instantly responds to every visitor on ${data.name}'s website. Qualifies the lead, answers questions, and books the appointment.`,
      badgeText: 'Active on your site'
    },
    {
      icon: <Phone size={24} color="#A855F7" />,
      title: 'Phone Line AI',
      body: `Answers every call when you're busy. Speaks naturally, handles FAQs, and transfers emergency calls instantly.`,
      badgeText: 'Answers in 2 rings'
    },
    {
      icon: <MessageSquare size={24} color="var(--col-success)" />,
      title: 'WhatsApp AI',
      body: `Customers already use WhatsApp. Your AI responds in seconds, sends booking confirmations, and follows up automatically.`,
      badgeText: 'Most preferred channel'
    }
  ];

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: 800, margin: '0 auto 4rem' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
          One AI Employee. Three Channels. <span className="gradient-text">Zero Missed Leads.</span>
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {cards.map((c, i) => (
          <div
            key={i}
            className="glass hover-glow anim-fade-up"
            style={{ padding: '2.5rem 2rem', textAlign: 'left', animationDelay: `${i * 0.15}s` }}
          >
            <div style={{ 
              width: 50, height: 50, borderRadius: '12px', background: 'rgba(255,255,255,0.05)', 
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem',
              border: '1px solid rgba(255,255,255,0.1)'
            }}>
              {c.icon}
            </div>
            
            <h3 style={{ marginBottom: '0.75rem', fontSize: '1.25rem', color: 'var(--col-text-main)' }}>{c.title}</h3>
            
            <p style={{ fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '2rem', color: 'var(--col-text-sub)' }}>
              {c.body}
            </p>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--col-cyan)' }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--col-cyan)' }} />
              {c.badgeText}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
