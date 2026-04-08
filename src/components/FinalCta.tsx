import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';
import type { BizData } from '../pages/DemoPage';

export default function FinalCta({ data }: { data: BizData }) {
  return (
    <section className="section-pad">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass"
          style={{
            padding: '4rem 2rem',
            borderRadius: 'var(--r-xl)',
            textAlign: 'center',
            background: 'linear-gradient(180deg, rgba(20,20,20,0.8) 0%, rgba(10,10,10,0.95) 100%)',
            border: '1px solid rgba(212, 175, 55, 0.2)', // subtle gold border
            boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 0 60px rgba(212,175,55,0.03)'
          }}
        >
          <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(212,175,55,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <Bot size={24} color="var(--col-gold)" />
          </div>
          <h2 style={{ marginBottom: '1rem', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Your AI Employee is Ready to Deploy.
          </h2>
          <p style={{ fontSize: '1.125rem', marginBottom: '2.5rem', maxWidth: 600, margin: '0 auto 2.5rem' }}>
            Give <strong className="text-gold">{data.name}</strong> the unfair advantage.<br/>
            Never miss another call in {data.city}.
          </p>
          
          <motion.a 
            href={data.booking} 
            target="_blank" 
            rel="noreferrer"
            className="btn btn-gold"
            whileHover={{ scale: 1.05 }}
            style={{ padding: '1.125rem 3rem', fontSize: '1.125rem', borderRadius: 'var(--r-full)' }}
          >
            CLAIM MY AI EMPLOYEE
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
