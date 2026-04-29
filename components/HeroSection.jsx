'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, FileText, Zap, TrendingUp } from 'lucide-react';
import gsap from 'gsap';

const S = `
.hero-section {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 120px 24px 60px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #07070f 0%, #130f25 40%, #0d1b2a 70%, #07070f 100%);
  z-index: 0;
}
.hero-blob-1 {
  position: absolute;
  top: 10%;
  right: 15%;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(99,102,241,0.18), transparent 70%);
  filter: blur(80px);
  z-index: 1;
}
.hero-blob-2 {
  position: absolute;
  bottom: 5%;
  left: 10%;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(139,92,246,0.12), transparent 70%);
  filter: blur(70px);
  z-index: 1;
}
.hero-blob-3 {
  position: absolute;
  top: 40%;
  left: 35%;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34,211,238,0.08), transparent 70%);
  filter: blur(60px);
  z-index: 1;
}
.hero-grid-overlay {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  z-index: 1;
}
.hero-content {
  position: relative;
  z-index: 2;
  max-width: 700px;
  width: 100%;
  text-align: center;
}
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  border-radius: 100px;
  background: rgba(99,102,241,0.1);
  border: 1px solid rgba(99,102,241,0.2);
  font-size: 12px;
  font-weight: 600;
  color: #a5b4fc;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}
.hero-eyebrow svg { width: 14px; height: 14px; }
.hero-title {
  font-size: 48px;
  font-weight: 900;
  letter-spacing: -2px;
  line-height: 1.1;
  margin-bottom: 16px;
  color: #fff;
}
.hero-title-gradient {
  background: linear-gradient(135deg, #6366f1, #a78bfa, #22d3ee);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  animation: gradientShift 4s ease infinite;
}
@keyframes gradientShift {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}
.hero-subtitle {
  font-size: 16px;
  line-height: 1.7;
  color: rgba(255,255,255,0.4);
  margin-bottom: 32px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}
.hero-chips {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 36px;
}
.hero-chip {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 10px 18px;
  border-radius: 100px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  font-size: 13px;
  color: rgba(255,255,255,0.6);
  font-weight: 500;
}
.hero-chip svg { width: 15px; height: 15px; color: #a5b4fc; }
.hero-start-btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 40px;
  border-radius: 100px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  font-size: 17px;
  font-weight: 700;
  cursor: pointer;
  font-family: 'Hind Siliguri', sans-serif;
  transition: all 0.3s;
  box-shadow: 0 4px 30px rgba(99,102,241,0.3);
  position: relative;
  overflow: hidden;
}
.hero-start-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 100px;
  background: linear-gradient(135deg, #818cf8, #a78bfa);
  opacity: 0;
  transition: opacity 0.3s;
}
.hero-start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 40px rgba(99,102,241,0.4);
}
.hero-start-btn:hover::before { opacity: 1; }
.hero-start-btn span, .hero-start-btn svg { position: relative; z-index: 1; }
.hero-start-btn svg { width: 20px; height: 20px; }
.hero-rotating-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 100px;
  background: rgba(236,72,153,0.1);
  border: 1px solid rgba(236,72,153,0.2);
  color: #f9a8d4;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 24px;
}
@media (max-width: 640px) {
  .hero-title { font-size: 32px; letter-spacing: -1px; }
  .hero-subtitle { font-size: 14px; }
  .hero-section { min-height: 440px; padding: 100px 20px 40px; }
}
`;

export default function HeroSection({ rotating, onStartExam, examDate }) {
  const titleRef = useRef(null);

  useEffect(() => {
    if (titleRef.current) {
      const words = titleRef.current.querySelectorAll('.hero-word');
      gsap.fromTo(words,
        { opacity: 0, y: 30, rotateX: -15 },
        {
          opacity: 1, y: 0, rotateX: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.3,
        }
      );
    }
  }, []);

  return (
    <>
      <style>{S}</style>
      <section className="hero-section">
        <div className="hero-bg" />
        <div className="hero-blob-1" />
        <div className="hero-blob-2" />
        <div className="hero-blob-3" />
        <div className="hero-grid-overlay" />

        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="hero-eyebrow">
              <Sparkles style={{ color: '#fbbf24' }} />
              {examDate || 'বুধবার, ২২ এপ্রিল ২০২৬'}
            </div>
          </motion.div>

          <h1 className="hero-title" ref={titleRef}>
            <span className="hero-word" style={{ display: 'inline-block' }}>আজকের </span>
            <span className="hero-word hero-title-gradient" style={{ display: 'inline-block' }}>দৈনিক </span>
            <span className="hero-word hero-title-gradient" style={{ display: 'inline-block' }}>পরীক্ষা </span>
            <span className="hero-word" style={{ display: 'inline-block' }}>প্রস্তুত</span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {rotating && (
              <div className="hero-rotating-badge bn">
                <Zap size={14} /> আজকের রোটেটিং বিষয়: {rotating.name}
              </div>
            )}

            <p className="hero-subtitle bn">
              ৫টি বিষয়ে ৫০টি MCQ প্রশ্ন। সময় ৬০ মিনিট। প্রস্তুতি নিন, পরীক্ষা দিন।
            </p>
          </motion.div>

          <motion.div
            className="hero-chips"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            <div className="hero-chip">
              <FileText /> <span className="bn">৫০টি প্রশ্ন</span>
            </div>
            <div className="hero-chip">
              <Clock /> <span className="bn">৬০ মিনিট</span>
            </div>
            <div className="hero-chip">
              <TrendingUp /> <span className="bn">নেগেটিভ মার্কিং নেই</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <button className="hero-start-btn bn" onClick={onStartExam}>
              <span>▶ পরীক্ষা শুরু করুন</span>
            </button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
