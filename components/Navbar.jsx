'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Archive, BookOpen, CalendarDays, Trophy, LayoutDashboard,
  Menu, X, Sparkles, ChevronRight,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'হোম', icon: Home },
  { id: 'archaic', label: 'Archaic', icon: Archive },
  { id: 'reading', label: 'Reading', icon: BookOpen },
  { id: 'monthly', label: 'সাম্প্রতিক', icon: CalendarDays },
  { id: 'leaderboard', label: 'লিডারবোর্ড', icon: Trophy },
];

const S = `
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  padding: 0 24px;
  height: 70px;
}
.navbar.scrolled {
  background: rgba(7, 7, 15, 0.85);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  box-shadow: 0 4px 30px rgba(0,0,0,0.3);
}
.navbar:not(.scrolled) {
  background: transparent;
  border-bottom: 1px solid transparent;
}
.nav-inner {
  max-width: 1100px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: -0.5px;
  cursor: pointer;
  color: #fff;
  text-decoration: none;
  flex-shrink: 0;
}
.nav-logo-accent {
  background: linear-gradient(135deg, #6366f1, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 100px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.06);
}
.nav-link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 100px;
  border: none;
  background: none;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  color: rgba(255,255,255,0.5);
  font-family: 'Inter', sans-serif;
  transition: all 0.2s;
  white-space: nowrap;
}
.nav-link:hover {
  color: rgba(255,255,255,0.85);
  background: rgba(255,255,255,0.06);
}
.nav-link.active {
  color: #fff;
  background: rgba(99,102,241,0.15);
  border: 1px solid rgba(99,102,241,0.25);
}
.nav-link .bn {
  font-family: 'Hind Siliguri', sans-serif;
}
.nav-link svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}
.nav-right {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}
.nav-dash-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 9px 18px;
  border-radius: 100px;
  border: 1px solid rgba(99,102,241,0.3);
  background: linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08));
  color: #a5b4fc;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
  transition: all 0.25s;
  text-decoration: none;
}
.nav-dash-btn:hover {
  background: linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15));
  border-color: rgba(99,102,241,0.5);
  color: #c7d2fe;
  transform: translateY(-1px);
  box-shadow: 0 4px 20px rgba(99,102,241,0.2);
}
.nav-dash-btn svg {
  width: 16px;
  height: 16px;
}
.nav-user {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: transform 0.2s;
  border: 2px solid rgba(99,102,241,0.3);
}
.nav-user:hover {
  transform: scale(1.05);
}
/* Mobile */
.nav-mobile-toggle {
  display: none;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.1);
  background: rgba(255,255,255,0.05);
  color: #fff;
  cursor: pointer;
  align-items: center;
  justify-content: center;
}
.mobile-menu-overlay {
  position: fixed;
  inset: 0;
  background: rgba(7,7,15,0.95);
  backdrop-filter: blur(30px);
  z-index: 999;
  display: flex;
  flex-direction: column;
  padding: 100px 32px 40px;
}
.mobile-nav-link {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px 20px;
  border-radius: 16px;
  border: none;
  background: none;
  font-size: 17px;
  font-weight: 500;
  cursor: pointer;
  color: rgba(255,255,255,0.5);
  font-family: 'Inter', sans-serif;
  transition: all 0.2s;
  width: 100%;
  text-align: left;
}
.mobile-nav-link:hover, .mobile-nav-link.active {
  background: rgba(99,102,241,0.1);
  color: #fff;
}
.mobile-nav-link svg {
  width: 22px;
  height: 22px;
}
.mobile-dash-btn {
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 18px;
  border-radius: 16px;
  border: none;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  font-family: 'Inter', sans-serif;
}
@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-dash-btn { display: none; }
  .nav-mobile-toggle { display: flex; }
}
`;

export default function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <>
      <style>{S}</style>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="nav-inner">
          <div className="nav-logo" onClick={() => handleNav('home')}>
            Exam<span className="nav-logo-accent">AI</span>
          </div>

          <div className="nav-links">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  className={`nav-link ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                >
                  <Icon />
                  <span className="bn">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="nav-right">
            <a href="/admin" className="nav-dash-btn">
              <LayoutDashboard />
              Dashboard
            </a>
            <div className="nav-user">র</div>
            <button
              className="nav-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {NAV_ITEMS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.button
                  key={item.id}
                  className={`mobile-nav-link ${activePage === item.id ? 'active' : ''}`}
                  onClick={() => handleNav(item.id)}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Icon />
                  <span className="bn">{item.label}</span>
                  <ChevronRight size={16} style={{ marginLeft: 'auto', opacity: 0.3 }} />
                </motion.button>
              );
            })}
            <a
              href="/admin"
              className="mobile-dash-btn"
              style={{ textDecoration: 'none' }}
            >
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
