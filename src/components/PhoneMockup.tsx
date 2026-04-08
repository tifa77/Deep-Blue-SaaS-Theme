import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import type { BizData } from '../pages/DemoPage';

export default function PhoneMockup({ data }: { data: BizData }) {
  const [aiTyping, setAiTyping] = useState(false);
  const [showAiResponse, setShowAiResponse] = useState(false);

  useEffect(() => {
    setShowAiResponse(false);
    setAiTyping(false);
    
    // Simulate AI typing after a delay
    const t1 = setTimeout(() => setAiTyping(true), 1500);
    const t2 = setTimeout(() => {
      setAiTyping(false);
      setShowAiResponse(true);
    }, 4000);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [data]);

  return (
    <div id="phone-demo" style={{ perspective: 1200, padding: '2rem', position: 'relative', width: '100%', maxWidth: '480px', margin: '0 auto' }}>
      
      {/* Floating Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        style={styles.floatingBadge}
      >
        <div style={styles.onlineDot} /> AI Online · Responding now
      </motion.div>

      {/* The 3D Phone with SaaS styling */}
      <motion.div 
        style={styles.phone}
        initial={{ rotateY: -8, rotateX: 3 }}
        whileHover={{ rotateY: -4, rotateX: 1, y: -5 }}
        transition={{ type: 'spring', stiffness: 100 }}
      >
        <div style={styles.reflection} />
        <div style={styles.island} />

        {/* Screen Content - The Mini Website */}
        <div style={styles.screen}>
          <div style={styles.screenScaler}>
            
            <div style={styles.miniWeb}>
              {/* Top bar */}
              <div style={styles.miniTopBar}>
                <div style={{ fontWeight: 800, fontSize: '0.8rem', color: '#1E293B', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <div style={{width: 14, height: 14, background: 'var(--col-primary)', borderRadius: '2px'}}/> 
                  {data.name}
                </div>
                <div style={{ padding: '4px 8px', background: '#10B981', color: '#fff', fontSize: '0.65rem', borderRadius: 4, fontWeight: 700 }}>
                  Calling Now
                </div>
              </div>

              {/* Mini Hero */}
              <div style={styles.miniHero}>
                <h1 style={{ fontSize: '1.25rem', color: '#0F172A', marginBottom: '0.5rem', lineHeight: 1.2 }}>
                  Professional {data.industry} Services in {data.city}
                </h1>
                <p style={{ fontSize: '0.7rem', color: '#64748B', marginBottom: '1rem' }}>
                  Top-rated experts ready to solve your problems today. Licensed and fully insured.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <div style={styles.miniFeature}><CheckCircle2 size={10} color="#10B981"/> 24/7 Service</div>
                  <div style={styles.miniFeature}><MapPin size={10} color="#10B981"/> Local Experts</div>
                  <div style={styles.miniFeature}><Phone size={10} color="#10B981"/> Fast Response</div>
                </div>
              </div>

              {/* Chat Overlay on Mini Website */}
              <div style={styles.chatOverlayBox}>
                
                <div style={styles.chatMessageCustomer}>
                  Hi, do you have availability today?
                </div>

                {aiTyping && (
                  <div style={styles.chatMessageAi}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <span className="typing-dot" style={{ background: '#64748B' }}/>
                      <span className="typing-dot" style={{ background: '#64748B' }}/>
                      <span className="typing-dot" style={{ background: '#64748B' }}/>
                    </div>
                  </div>
                )}

                {showAiResponse && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={styles.chatMessageAi}>
                    Hi! I'm the {data.name} AI. Yes, we have slots available this afternoon. What's your address in {data.city}?
                  </motion.div>
                )}

                {/* Floating WhatsApp Bubble */}
                <div style={styles.pulsingBubble}>
                  <MessageSquare size={16} color="#fff" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  floatingBadge: {
    position: 'absolute', top: 40, right: -20, background: '#fff', padding: '8px 16px',
    borderRadius: 20, boxShadow: '0 10px 25px rgba(0,0,0,0.2)', display: 'flex',
    alignItems: 'center', gap: '8px', fontSize: '0.75rem', fontWeight: 700, color: '#0F172A', zIndex: 50,
  },
  onlineDot: {
    width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px rgba(16,185,129,0.5)'
  },
  phone: {
    width: 420, height: 840, borderRadius: 64, background: '#040B16', border: '6px solid #1E293B',
    boxShadow: '0 40px 80px rgba(0,0,0,0.5), inset 0 2px 6px rgba(56,189,248,0.2), 0 0 0 1px #38BDF8',
    position: 'relative', transformStyle: 'preserve-3d',
  },
  reflection: {
    position: 'absolute', inset: 0, borderRadius: 48, background: 'linear-gradient(90deg, rgba(255,255,255,0.05) 0%, transparent 20%, transparent 100%)', zIndex: 10, pointerEvents: 'none'
  },
  island: {
    position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)', width: 110, height: 32, background: '#000', borderRadius: 16, zIndex: 20,
  },
  screen: {
    position: 'absolute', inset: 4, borderRadius: 58, background: '#FFFFFF', overflow: 'hidden',
  },
  screenScaler: {
    width: '100%', height: '100%', transform: 'scale(1.35)', transformOrigin: 'top center', background: '#F8FAFC', position: 'relative'
  },
  miniWeb: { width: '100%', height: '100%', background: '#FFF' },
  miniTopBar: { padding: '12px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  miniHero: { padding: '20px 16px', background: 'linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)' },
  miniFeature: { display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.6rem', color: '#475569', fontWeight: 600 },
  chatOverlayBox: { position: 'absolute', bottom: 20, left: 16, right: 16, display: 'flex', flexDirection: 'column', gap: '8px' },
  chatMessageCustomer: { alignSelf: 'flex-end', background: '#25D366', color: '#fff', padding: '8px 12px', borderRadius: 12, borderBottomRightRadius: 2, fontSize: '0.65rem', maxWidth: '80%', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
  chatMessageAi: { alignSelf: 'flex-start', background: '#F1F5F9', color: '#0F172A', padding: '8px 12px', borderRadius: 12, borderBottomLeftRadius: 2, fontSize: '0.65rem', maxWidth: '80%', border: '1px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', lineHeight: 1.4 },
  pulsingBubble: { position: 'absolute', bottom: -5, right: 0, width: 38, height: 38, background: '#25D366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pulseGreen 2s infinite' }
};
