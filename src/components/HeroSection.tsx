import { Globe, Phone, MessageSquare, ArrowRight, XCircle, TrendingDown, Clock } from 'lucide-react';
import type { BizData } from '../pages/DemoPage';

export default function HeroSection({ data }: { data: BizData }) {
  return (
    <div className="anim-fade-up">
      <p style={{ 
        fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.08em', 
        color: 'var(--col-cyan)', fontWeight: 800, marginBottom: '1rem' 
      }}>
        AI EMPLOYEE FOR {data.industry} BUSINESSES IN {data.city}
      </p>

      <h1 style={{ marginBottom: '1rem', color: 'var(--col-text-main)', fontSize: 'clamp(3.5rem, 6vw, 5.5rem)', lineHeight: 1.1, letterSpacing: '-0.04em' }}>
        NEVER MISS<br/>
        <span className="gradient-text">ANOTHER CALL.</span>
      </h1>

      <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', color: 'var(--col-text-sub)', lineHeight: 1.7, maxWidth: '600px' }}>
        Every unanswered call in {data.city} is a confirmed booking for your competitor. 
        <strong style={{ color: '#fff' }}> {data.name} </strong> now has an AI Employee 
        that responds instantly — on your website, phone line, and WhatsApp — 24 hours a day, 7 days a week.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2.5rem' }}>
        <div style={{ ...styles.badge, background: 'rgba(239, 68, 68, 0.1)', color: '#EF4444', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <XCircle size={14} /> 62% of callers never call back
        </div>
        <div style={{ ...styles.badge, background: 'rgba(249, 115, 22, 0.1)', color: '#F97316', border: '1px solid rgba(249, 115, 22, 0.2)' }}>
          <TrendingDown size={14} /> $4,200 avg lost per missed lead
        </div>
        <div style={{ ...styles.badge, background: 'rgba(56, 189, 248, 0.1)', color: '#38BDF8', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
          <Clock size={14} /> Your AI answers in under 3 seconds
        </div>
      </div>

      <p style={{ fontSize: '1.125rem', marginBottom: '2.5rem', lineHeight: 1.8, color: 'var(--col-text-sub)', maxWidth: '650px' }}>
        <strong style={{ color: '#fff', fontSize: '1.2rem' }}>{data.name}'s AI Employee never sleeps.</strong> It qualifies serious leads, answers FAQs, and books appointments directly into your calendar — across all 3 channels simultaneously.
      </p>

      <div style={{ display: 'flex', gap: '2rem', alignItems: 'center', marginBottom: '3.5rem', flexWrap: 'wrap' }}>
        <div style={styles.channel}><Globe size={18} color="var(--col-cyan)"/> Website</div>
        <div style={styles.channel}><Phone size={18} color="#A855F7"/> Phone Line</div>
        <div style={styles.channel}><MessageSquare size={18} color="var(--col-success)"/> WhatsApp</div>
      </div>

      <div>
        <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--col-cyan)', fontWeight: 800, marginBottom: '0.5rem' }}>
          EXPERIENCE A LIVE DEMO FOR {data.name.toUpperCase()}
        </p>
        <p style={{ fontSize: '0.9rem', marginBottom: '1.25rem', color: 'var(--col-text-sub)' }}>
          Watch the AI handle a real {data.industry} inquiry and book an appointment in under 60 seconds.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#phone-demo" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
            See Live Demo <ArrowRight size={18} />
          </a>
          
          <a href={data.booking} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'flex', gap: '0.5rem', background: '#25D366', color: '#fff', border: 'none' }}>
            <MessageSquare size={18} /> Try on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: '4px',
    padding: '0.5rem 1rem', borderRadius: '50px', fontSize: '0.75rem', fontWeight: 600
  },
  channel: {
    display: 'flex', alignItems: 'center', gap: '0.5rem',
    fontSize: '0.9rem', fontWeight: 600, color: '#fff'
  }
};
