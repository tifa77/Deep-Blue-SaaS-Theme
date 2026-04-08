import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles } from 'lucide-react';
import type { BizData } from '../pages/DemoPage';

export default function AiChatModal({ data, onClose }: { data: BizData, onClose: () => void }) {
  const [messages, setMessages] = useState<{role: 'system'|'user'|'ai', content: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGoldParticle, setShowGoldParticle] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  // Initial greeting
  useEffect(() => {
    // Hidden system prompt injection
    console.log(
      `%c[Gemini 1.5 System Prompt Injected]`, 'color: #007AFF; font-weight: bold;',
      `\nYou are a professional AI Sales Agent for ${data.name}, a ${data.industry} company in ${data.city}. Your goal is to qualify leads and book appointments. When the customer is ready to book, direct them to: ${data.booking}. Be professional, warm, and efficient. Never break character.`
    );

    const greeting = `Hello! Welcome to ${data.name}. I'm your dedicated AI Assistant. How can I assist you with your ${data.industry} needs in ${data.city} today?`;
    setMessages([{ role: 'ai', content: greeting }]);
  }, [data]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, showGoldParticle]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const newMsgs = [...messages, { role: 'user' as const, content: input }];
    setMessages(newMsgs);
    setInput('');
    setLoading(true);

    // Simulate API Call to Gemini / OpenAI
    setTimeout(() => {
      setLoading(false);
      
      // If user mentions book/schedule/ appointment, trigger booking flow
      const userText = input.toLowerCase();
      if (userText.includes('book') || userText.includes('schedule') || userText.includes('appointment')) {
        setMessages([...newMsgs, { 
          role: 'ai', 
          content: `I'd be happy to schedule that for you. Please choose a time that works best on our calendar: [Click here to Book](${data.booking})` 
        }]);
      } 
      // If user confirms booking was made (mock)
      else if (userText.includes('done') || userText.includes('booked')) {
        setMessages([...newMsgs, { 
          role: 'ai', 
          content: `Excellent! I have recorded your booking. We look forward to serving you.` 
        }]);
        setShowGoldParticle(true);
        setTimeout(() => setShowGoldParticle(false), 3000);
      }
      // Default fallback
      else {
        setMessages([...newMsgs, { 
          role: 'ai', 
          content: `I understand. Can you provide a few more details so I can match you with the right slot? Alternatively, you can directly book a time with us here: ${data.booking}` 
        }]);
      }
    }, 1500);
  };

  return (
    <div style={styles.backdrop}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="glass"
        style={styles.modal}
      >
        {/* Header */}
        <div style={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--col-gold)" />
            <h3 style={{ fontSize: '1.1rem' }}>{data.name} AI</h3>
          </div>
          <button onClick={onClose} style={styles.closeBtn}><X size={20} /></button>
        </div>

        {/* Chat window */}
        <div style={styles.chatArea}>
          {messages.map((m, i) => (
            <div key={i} style={{ ...styles.msgWrapper, justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
              <div style={{
                ...styles.bubble,
                background: m.role === 'user' ? 'var(--col-primary)' : 'rgba(255,255,255,0.08)',
                color: '#fff',
                borderBottomRightRadius: m.role === 'user' ? 4 : 16,
                borderBottomLeftRadius: m.role === 'ai' ? 4 : 16,
              }}>
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div style={{ ...styles.msgWrapper, justifyContent: 'flex-start' }}>
              <div style={{ ...styles.bubble, background: 'rgba(255,255,255,0.08)' }}>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
                <span className="typing-dot"></span>
              </div>
            </div>
          )}

          <AnimatePresence>
            {showGoldParticle && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={styles.successParticle}
              >
                Lead Captured Successfully!
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={endRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} style={styles.inputArea}>
          <input 
            value={input}
            onChange={e => setInput(e.target.value)}
            style={styles.input}
            placeholder="Type your message..."
          />
          <button type="submit" style={styles.sendBtn} disabled={!input.trim()}>
            <Send size={18} />
          </button>
        </form>

      </motion.div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  backdrop: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.8)',
    backdropFilter: 'blur(8px)',
    zIndex: 9999,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
  },
  modal: {
    width: '100%', maxWidth: 500, height: '80vh', maxHeight: 700,
    borderRadius: 'var(--r-xl)',
    display: 'flex', flexDirection: 'column',
    overflow: 'hidden',
    border: '1px solid var(--col-border)',
    boxShadow: '0 24px 60px rgba(0,0,0,0.8)'
  },
  header: {
    padding: '1.25rem 1.5rem',
    borderBottom: '1px solid var(--col-border)',
    background: 'rgba(0,0,0,0.4)',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
  },
  closeBtn: {
    color: 'var(--col-text-sub)', background: 'transparent',
    display: 'flex', alignItems: 'center', justifyContent: 'center'
  },
  chatArea: {
    flex: 1,
    overflowY: 'auto',
    padding: '1.5rem',
    display: 'flex', flexDirection: 'column', gap: '1rem',
    position: 'relative'
  },
  msgWrapper: {
    display: 'flex', width: '100%'
  },
  bubble: {
    padding: '0.85rem 1.15rem',
    fontSize: '0.95rem',
    lineHeight: 1.5,
    borderRadius: 16,
    maxWidth: '85%'
  },
  inputArea: {
    padding: '1rem 1.5rem',
    borderTop: '1px solid var(--col-border)',
    background: 'rgba(0,0,0,0.4)',
    display: 'flex', gap: '0.75rem'
  },
  input: {
    flex: 1,
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: 'var(--r-full)',
    padding: '0.875rem 1.25rem',
    color: '#fff', outline: 'none'
  },
  sendBtn: {
    background: 'var(--col-primary)',
    color: '#fff',
    width: 46, height: 46,
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'var(--shadow-electric)'
  },
  successParticle: {
    margin: '1rem auto',
    padding: '0.5rem 1.5rem',
    background: 'rgba(212,175,55,0.15)',
    color: 'var(--col-gold)',
    border: '1px solid var(--col-gold)',
    borderRadius: 'var(--r-full)',
    fontSize: '0.85rem',
    fontWeight: 600,
    boxShadow: '0 0 20px rgba(212,175,55,0.3)',
    textAlign: 'center'
  }
};
