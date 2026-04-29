'use client';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import {
  PenLine, Languages, BookText, Calculator, BookOpen,
  Globe, Cpu, Microscope, MapPin, Scale
} from 'lucide-react';
import 'swiper/css';
import 'swiper/css/free-mode';

const ICON_MAP = {
  s1: PenLine,
  s2: Languages,
  s3: BookText,
  s4: Calculator,
  s7: BookOpen,
  s5a: Globe,
  s6: Cpu,
  s8: MapPin,
  s9: Scale,
  s10: Microscope,
};

const S = `
.slider-section {
  padding: 0 24px;
  max-width: 1100px;
  margin: 0 auto 40px;
}
.slider-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.slider-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #6366f1;
  box-shadow: 0 0 10px rgba(99,102,241,0.5);
}
.slider-label {
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(255,255,255,0.3);
  font-weight: 700;
}
.subj-card {
  position: relative;
  padding: 22px;
  border-radius: 20px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  cursor: pointer;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  user-select: none;
}
.subj-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 20px;
  opacity: 0;
  transition: opacity 0.3s;
}
.subj-card:hover {
  border-color: rgba(255,255,255,0.12);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.3);
}
.subj-card:hover::before { opacity: 1; }
.subj-card-icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 14px;
  position: relative;
  z-index: 1;
}
.subj-card-icon-wrap svg {
  width: 22px;
  height: 22px;
}
.subj-card-name {
  font-size: 14px;
  font-weight: 700;
  color: rgba(255,255,255,0.85);
  margin-bottom: 4px;
  position: relative;
  z-index: 1;
}
.subj-card-meta {
  font-size: 11px;
  color: rgba(255,255,255,0.3);
  position: relative;
  z-index: 1;
}
.rotating-tag {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 3px 10px;
  border-radius: 100px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  z-index: 1;
  background: rgba(236,72,153,0.15);
  border: 1px solid rgba(236,72,153,0.25);
  color: #f9a8d4;
}
.subj-card-glow {
  position: absolute;
  bottom: -20px;
  right: -20px;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  filter: blur(30px);
  opacity: 0.15;
}
@media (max-width: 640px) {
  .slider-section { padding: 0 16px; }
}
`;

export default function SubjectSlider({ subjects, rotatingId }) {
  return (
    <>
      <style>{S}</style>
      <div className="slider-section">
        <div className="slider-header">
          <div className="slider-dot" />
          <span className="slider-label">আজকের বিষয়সমূহ</span>
        </div>

        <Swiper
          modules={[Autoplay, FreeMode]}
          spaceBetween={14}
          slidesPerView="auto"
          freeMode={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          style={{ overflow: 'visible' }}
        >
          {subjects.map((subj, i) => {
            const IconComp = ICON_MAP[subj.id] || BookOpen;
            const isRotating = subj.id === rotatingId;
            return (
              <SwiperSlide key={subj.id} style={{ width: 'auto' }}>
                <motion.div
                  className="subj-card"
                  style={{
                    minWidth: 180,
                  }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div
                    className="subj-card-icon-wrap"
                    style={{
                      background: subj.color + '18',
                      color: subj.color,
                    }}
                  >
                    <IconComp />
                  </div>
                  <div className="subj-card-name bn">{subj.name}</div>
                  <div className="subj-card-meta bn">১০টি প্রশ্ন</div>
                  {isRotating && (
                    <div className="rotating-tag">আজকের</div>
                  )}
                  <div
                    className="subj-card-glow"
                    style={{ background: subj.color }}
                  />
                </motion.div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
}
