'use client';
import { useState } from "react";

// ============================================================
// DATA
// ============================================================
const SUBJECTS = [
  { id: "s1", name: "বাংলা গ্রামার", category: "fixed", icon: "📝", color: "#f59e0b" },
  { id: "s2", name: "ইংরেজি গ্রামার", category: "fixed", icon: "🔤", color: "#3b82f6" },
  { id: "s3", name: "ভকেবলারি", category: "fixed", icon: "📚", color: "#8b5cf6" },
  { id: "s4", name: "গণিত", category: "fixed", icon: "🔢", color: "#10b981" },
  { id: "s5a", name: "বাংলাদেশ বিষয়াবলী", category: "rotating", icon: "🇧🇩", color: "#f97316" },
  { id: "s5b", name: "আন্তর্জাতিক বিষয়াবলী", category: "rotating", icon: "🌍", color: "#0ea5e9" },
  { id: "s6", name: "কম্পিউটার ও তথ্য প্রযুক্তি", category: "rotating", icon: "💻", color: "#06b6d4" },
  { id: "s7", name: "বাংলা সাহিত্য", category: "rotating", icon: "📖", color: "#ec4899" },
  { id: "s8", name: "ভূগোল", category: "rotating", icon: "🗺️", color: "#84cc16" },
  { id: "s9", name: "নৈতিকতা ও সুশাসন", category: "rotating", icon: "⚖️", color: "#a855f7" },
  { id: "s10", name: "বিজ্ঞান", category: "rotating", icon: "🔬", color: "#14b8a6" },
];
const FIXED_SUBJECTS = SUBJECTS.filter(s => s.category === "fixed");
const ROTATING_SUBJECTS = SUBJECTS.filter(s => s.category === "rotating");

const MOCK_STUDENTS = [
  { id:1, name:"রাফি আহমেদ", email:"rafi@gmail.com", phone:"01712345678", subscription:"active", plan:"monthly", expires:"2026-05-22", exams:12, avg:72.5 },
  { id:2, name:"সুমাইয়া খানম", email:"sumaiya@gmail.com", phone:"01898765432", subscription:"active", plan:"yearly", expires:"2027-01-10", exams:28, avg:85.2 },
  { id:3, name:"তানভীর হোসেন", email:"tanvir@gmail.com", phone:"01611223344", subscription:"expired", plan:"quarterly", expires:"2026-03-01", exams:5, avg:60.0 },
  { id:4, name:"নাফিসা আক্তার", email:"nafisa@gmail.com", phone:"01755667788", subscription:"active", plan:"monthly", expires:"2026-05-15", exams:18, avg:78.9 },
];
const MOCK_RESULTS = [
  { id:1, student:"রাফি আহমেদ", score:68, total:100, rank:3, time:"48 মিনিট", date:"2026-04-22" },
  { id:2, student:"সুমাইয়া খানম", score:89, total:100, rank:1, time:"52 মিনিট", date:"2026-04-22" },
  { id:3, student:"নাফিসা আক্তার", score:74, total:100, rank:2, time:"55 মিনিট", date:"2026-04-22" },
];
const MOCK_QUESTIONS = [
  { id:1, subject:"বাংলা গ্রামার", topic:"সন্ধি", text:"'বিদ্যালয়' শব্দটি কোন সন্ধির উদাহরণ?", difficulty:"easy", source:"manual" },
  { id:2, subject:"গণিত", topic:"বীজগণিত", text:"x² - 5x + 6 = 0 সমীকরণের মূল দুটি কত?", difficulty:"medium", source:"manual" },
  { id:3, subject:"ইংরেজি গ্রামার", topic:"Tense", text:"She ___ in Dhaka since 2010.", difficulty:"easy", source:"ai" },
];
const INITIAL_SYLLABI = [
  {
    id:"syl_001", examDate:"2026-04-23",
    title:"দৈনিক পরীক্ষা — ২৩ এপ্রিল ২০২৬",
    status:"published", publishedAt:"2026-04-22 20:00",
    subjects:[
      { subjectId:"s1", topics:"সন্ধি, কারক, সমাস, বাগধারা", qCount:10 },
      { subjectId:"s2", topics:"Tense, Voice, Narration, Preposition", qCount:10 },
      { subjectId:"s3", topics:"Synonyms, Antonyms, Idioms (A-C)", qCount:10 },
      { subjectId:"s4", topics:"সরল সুদ, চক্রবৃদ্ধি সুদ, লাভ-ক্ষতি", qCount:10 },
      { subjectId:"s7", topics:"রবীন্দ্রনাথ ঠাকুর, কাজী নজরুল ইসলাম, জীবনানন্দ দাশ", qCount:10 },
    ],
    note:"পরীক্ষার্থীদের বিশেষভাবে সমাস ও Tense মনোযোগ দিয়ে পড়তে বলা হচ্ছে।",
  },
];
const NAV = [
  { section:"ড্যাশবোর্ড", items:[{ id:"dashboard", icon:"📊", label:"ওভারভিউ" }] },
  { section:"পরীক্ষা ব্যবস্থাপনা", items:[
    { id:"create_exam", icon:"➕", label:"পরীক্ষা তৈরি" },
    { id:"exams_list", icon:"📋", label:"পরীক্ষার তালিকা" },
    { id:"question_bank", icon:"🗃️", label:"প্রশ্নব্যাংক" },
    { id:"ai_generate", icon:"🤖", label:"AI প্রশ্ন তৈরি" },
    { id:"syllabus", icon:"📄", label:"সিলেবাস" },
  ]},
  { section:"কন্টেন্ট", items:[
    { id:"reading_material", icon:"📖", label:"Reading Material" },
    { id:"monthly_exam", icon:"🗓️", label:"সাম্প্রতিক পরীক্ষা" },
  ]},
  { section:"পরীক্ষার্থী", items:[
    { id:"students", icon:"👥", label:"পরীক্ষার্থী" },
    { id:"results", icon:"📈", label:"রেজাল্ট" },
    { id:"leaderboard", icon:"🏆", label:"লিডারবোর্ড" },
    { id:"subscriptions", icon:"💳", label:"সাবস্ক্রিপশন" },
  ]},
];

// ============================================================
// STYLES
// ============================================================
const S = `
@import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Lexend:wght@300;400;500;600;700;800&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Lexend',sans-serif;background:#f0f2f7;color:#1e293b;}
.bn{font-family:'Hind Siliguri',sans-serif;}

.admin-wrap{display:flex;min-height:100vh;}
.sidebar{width:240px;background:#0f172a;display:flex;flex-direction:column;position:fixed;height:100vh;z-index:100;overflow-y:auto;}
.sidebar-logo{padding:24px 20px;border-bottom:1px solid rgba(255,255,255,0.06);}
.logo-text{font-size:18px;font-weight:800;color:#fff;letter-spacing:-0.5px;}
.logo-sub{font-size:10px;color:rgba(255,255,255,0.3);letter-spacing:2px;text-transform:uppercase;margin-top:2px;}
.sidebar-nav{flex:1;padding:16px 12px;display:flex;flex-direction:column;gap:4px;}
.nav-section{font-size:9px;letter-spacing:2px;color:rgba(255,255,255,0.25);text-transform:uppercase;padding:12px 8px 6px;}
.nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;transition:all 0.15s;color:rgba(255,255,255,0.55);font-size:13px;font-weight:500;border:none;background:none;width:100%;text-align:left;}
.nav-item:hover{background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.85);}
.nav-item.active{background:linear-gradient(135deg,rgba(99,102,241,0.3),rgba(139,92,246,0.2));color:#a5b4fc;border:1px solid rgba(99,102,241,0.25);}
.nav-icon{font-size:16px;width:20px;text-align:center;}
.sidebar-footer{padding:16px;border-top:1px solid rgba(255,255,255,0.06);}
.admin-badge{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:rgba(255,255,255,0.04);}
.admin-avatar{width:32px;height:32px;border-radius:8px;background:linear-gradient(135deg,#6366f1,#8b5cf6);display:flex;align-items:center;justify-content:center;font-size:14px;color:#fff;font-weight:700;}
.admin-name{font-size:12px;font-weight:600;color:#e2e8f0;}
.admin-role{font-size:10px;color:rgba(255,255,255,0.3);}

.main-content{margin-left:240px;flex:1;display:flex;flex-direction:column;}
.top-bar{background:#fff;border-bottom:1px solid #e2e8f0;padding:0 28px;height:64px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:50;}
.page-title{font-size:18px;font-weight:700;color:#0f172a;}
.top-actions{display:flex;align-items:center;gap:12px;}
.notif-btn{width:38px;height:38px;border-radius:10px;border:1px solid #e2e8f0;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:16px;position:relative;}
.notif-dot{position:absolute;top:6px;right:6px;width:8px;height:8px;border-radius:50%;background:#ef4444;border:2px solid #fff;}
.page-body{padding:28px;flex:1;}

.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:28px;}
.stat-card{background:#fff;border-radius:16px;padding:20px;border:1px solid #e2e8f0;overflow:hidden;}
.stat-icon{font-size:22px;margin-bottom:12px;}
.stat-val{font-size:28px;font-weight:800;color:#0f172a;letter-spacing:-1px;line-height:1;}
.stat-lbl{font-size:12px;color:#94a3b8;margin-top:4px;}
.stat-change{font-size:11px;font-weight:600;margin-top:8px;}
.stat-change.up{color:#10b981;}

.card{background:#fff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;margin-bottom:20px;}
.card-header{padding:18px 20px;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;justify-content:space-between;}
.card-title{font-size:14px;font-weight:700;color:#0f172a;}
.card-body{padding:20px;}

.btn{padding:9px 18px;border-radius:10px;border:none;cursor:pointer;font-size:13px;font-weight:600;font-family:'Lexend',sans-serif;transition:all 0.15s;display:inline-flex;align-items:center;gap:6px;}
.btn-primary{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;}
.btn-primary:hover{transform:translateY(-1px);box-shadow:0 4px 16px rgba(99,102,241,0.35);}
.btn-primary:disabled{opacity:0.4;cursor:not-allowed;transform:none;box-shadow:none;}
.btn-outline{background:#fff;color:#475569;border:1px solid #e2e8f0;}
.btn-outline:hover{border-color:#6366f1;color:#6366f1;}
.btn-danger{background:#fef2f2;color:#ef4444;border:1px solid #fecaca;}
.btn-danger:hover{background:#fee2e2;}
.btn-green{background:#ecfdf5;color:#059669;border:1px solid #a7f3d0;}
.btn-green:hover{background:#d1fae5;}
.btn-yellow{background:#fffbeb;color:#d97706;border:1px solid #fde68a;}
.btn-yellow:hover{background:#fef3c7;}
.btn-sm{padding:6px 12px;font-size:12px;}

.badge{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:100px;font-size:11px;font-weight:600;}
.badge-green{background:#ecfdf5;color:#059669;}.badge-red{background:#fef2f2;color:#dc2626;}
.badge-yellow{background:#fffbeb;color:#d97706;}.badge-blue{background:#eff6ff;color:#2563eb;}
.badge-purple{background:#faf5ff;color:#7c3aed;}.badge-gray{background:#f1f5f9;color:#475569;}

.table-wrap{overflow-x:auto;}
table{width:100%;border-collapse:collapse;}
th{padding:10px 14px;text-align:left;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#94a3b8;background:#f8fafc;border-bottom:1px solid #e2e8f0;}
td{padding:12px 14px;font-size:13px;color:#374151;border-bottom:1px solid #f1f5f9;}
tr:hover td{background:#fafbff;}
tr:last-child td{border-bottom:none;}

.form-group{margin-bottom:18px;}
.form-label{display:block;font-size:12px;font-weight:600;color:#374151;margin-bottom:6px;}
.form-label .req{color:#ef4444;margin-left:2px;}
.form-input{width:100%;padding:10px 14px;border-radius:10px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Lexend',sans-serif;color:#0f172a;outline:none;transition:border-color 0.15s;background:#fff;}
.form-input:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,0.08);}
.form-select{width:100%;padding:10px 14px;border-radius:10px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Lexend',sans-serif;color:#0f172a;outline:none;background:#fff;cursor:pointer;}
.form-select:focus{border-color:#6366f1;}
.form-textarea{width:100%;padding:10px 14px;border-radius:10px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Hind Siliguri',sans-serif;color:#0f172a;outline:none;resize:vertical;background:#fff;}
.form-textarea:focus{border-color:#6366f1;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
.form-hint{font-size:11px;color:#94a3b8;margin-top:5px;}

.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.leaderboard-row{display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:12px;transition:background 0.1s;}
.leaderboard-row:hover{background:#f8fafc;}
.rank-badge{width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;flex-shrink:0;}
.rank-1{background:linear-gradient(135deg,#fbbf24,#f59e0b);color:#fff;}
.rank-2{background:linear-gradient(135deg,#94a3b8,#64748b);color:#fff;}
.rank-3{background:linear-gradient(135deg,#d97706,#b45309);color:#fff;}
.rank-other{background:#f1f5f9;color:#64748b;}
.lb-name{flex:1;font-size:13px;font-weight:600;}
.lb-score{font-size:14px;font-weight:800;color:#6366f1;}
.prog-bar{height:6px;background:#e2e8f0;border-radius:100px;overflow:hidden;margin-top:6px;}
.prog-fill{height:100%;border-radius:100px;background:linear-gradient(90deg,#6366f1,#8b5cf6);}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;}
.dot-green{background:#10b981;}.dot-red{background:#ef4444;}.dot-gray{background:#94a3b8;}
.empty{text-align:center;padding:48px;color:#94a3b8;}
.empty-icon{font-size:48px;margin-bottom:12px;}
.empty-text{font-size:14px;}
.notif-bar{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;background:#eff6ff;border:1px solid #bfdbfe;margin-bottom:20px;}
.notif-bar-text{font-size:13px;color:#1d4ed8;flex:1;}

.exam-builder{display:grid;grid-template-columns:1fr 1fr;gap:20px;}
.section-card{background:#f8fafc;border-radius:12px;padding:16px;border:1px solid #e2e8f0;}
.section-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.section-title{font-size:13px;font-weight:700;color:#0f172a;display:flex;align-items:center;gap:8px;}
.toggle{display:flex;align-items:center;gap:6px;font-size:12px;color:#64748b;cursor:pointer;}
.toggle input{accent-color:#6366f1;}
.options-editor{display:flex;flex-direction:column;gap:8px;}
.option-row{display:flex;align-items:center;gap:10px;}
.option-label-badge{width:28px;height:28px;border-radius:8px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#64748b;flex-shrink:0;}
.option-label-badge.correct{background:#ecfdf5;color:#059669;}
.option-input{flex:1;padding:8px 12px;border-radius:8px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Hind Siliguri',sans-serif;outline:none;}
.option-input:focus{border-color:#6366f1;}
.correct-radio{cursor:pointer;width:16px;height:16px;accent-color:#6366f1;}
.ai-spinner{width:18px;height:18px;border-radius:50%;border:2px solid rgba(99,102,241,0.2);border-top-color:#6366f1;animation:spin 0.7s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}

.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,0.4);backdrop-filter:blur(4px);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;}
.modal{background:#fff;border-radius:20px;width:100%;max-width:600px;max-height:90vh;overflow-y:auto;box-shadow:0 25px 80px rgba(0,0,0,0.15);}
.modal-header{padding:20px 24px;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;background:#fff;z-index:1;}
.modal-title{font-size:16px;font-weight:700;}
.modal-body{padding:24px;}
.modal-close{width:32px;height:32px;border-radius:8px;border:1px solid #e2e8f0;background:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:18px;color:#64748b;}

/* Monthly Exam */
.me-hero{background:linear-gradient(135deg,#0c4a6e,#1e3a5f,#0f172a);border-radius:16px;padding:28px;color:#fff;margin-bottom:24px;position:relative;overflow:hidden;}
.me-hero::after{content:'🗓️';position:absolute;right:-5px;bottom:-10px;font-size:90px;opacity:0.08;}
.me-hero-eyebrow{font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:8px;}
.me-hero-title{font-size:22px;font-weight:800;margin-bottom:6px;}
.me-hero-sub{font-size:13px;color:rgba(255,255,255,0.45);}
.me-tabs{display:flex;gap:4px;background:#f1f5f9;border-radius:12px;padding:4px;margin-bottom:24px;}
.me-tab{flex:1;padding:9px;border-radius:8px;border:none;background:none;cursor:pointer;font-size:13px;font-weight:500;color:#64748b;transition:all 0.15s;font-family:'Lexend',sans-serif;}
.me-tab.active{background:#fff;color:#0f172a;box-shadow:0 1px 4px rgba(0,0,0,0.08);}
.me-month-selector{background:#fff;border-radius:16px;border:1px solid #e2e8f0;padding:20px;margin-bottom:20px;display:flex;align-items:center;gap:16px;flex-wrap:wrap;}
.me-month-label{font-size:13px;font-weight:600;color:#374151;flex-shrink:0;}
.me-month-chips{display:flex;gap:6px;flex-wrap:wrap;flex:1;}
.me-month-chip{padding:7px 14px;border-radius:100px;border:1.5px solid #e2e8f0;background:#fff;font-size:12px;font-weight:600;cursor:pointer;transition:all 0.15s;color:#64748b;font-family:'Hind Siliguri',sans-serif;}
.me-month-chip:hover{border-color:#0ea5e9;color:#0ea5e9;}
.me-month-chip.active{background:#0ea5e9;color:#fff;border-color:#0ea5e9;}
.me-year-select{padding:8px 14px;border-radius:10px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Lexend',sans-serif;outline:none;color:#0f172a;background:#f8fafc;cursor:pointer;}
.me-year-select:focus{border-color:#0ea5e9;}
.me-exam-title-preview{background:linear-gradient(135deg,#0ea5e9,#0c4a6e);color:#fff;border-radius:12px;padding:12px 18px;font-size:14px;font-weight:700;margin-bottom:20px;display:flex;align-items:center;gap:10px;}
.me-section-card{background:#f8fafc;border-radius:14px;padding:18px;border:1.5px solid;margin-bottom:14px;}
.me-section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.me-section-name{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;}
.me-qcount-wrap{display:flex;align-items:center;gap:8px;}
.me-topic-ta{width:100%;padding:10px 14px;border-radius:10px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Hind Siliguri',sans-serif;color:#0f172a;outline:none;resize:vertical;min-height:72px;line-height:1.7;background:#fff;transition:border-color 0.15s;}
.me-topic-ta:focus{border-color:#0ea5e9;box-shadow:0 0 0 3px rgba(14,165,233,0.08);}
.me-ai-suggest{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#f0fdf4;border:1px solid #a7f3d0;border-radius:10px;margin-top:8px;font-size:12px;color:#059669;}
.me-ai-spinner{width:14px;height:14px;border-radius:50%;border:2px solid rgba(5,150,105,0.2);border-top-color:#059669;animation:spin 0.7s linear infinite;flex-shrink:0;}
.me-exam-list-item{background:#fff;border-radius:16px;border:1px solid #e2e8f0;padding:18px 20px;margin-bottom:12px;transition:all 0.15s;}
.me-exam-list-item:hover{box-shadow:0 2px 12px rgba(0,0,0,0.06);}
.me-exam-list-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;}
.me-exam-list-title{font-size:15px;font-weight:700;color:#0f172a;margin-bottom:6px;}
.me-exam-list-badges{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;}
.me-exam-list-actions{display:flex;flex-direction:column;gap:6px;flex-shrink:0;}
.me-stat-pill{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:100px;font-size:11px;font-weight:600;}

/* Reading Material */
.rm-hero{background:linear-gradient(135deg,#1e3a5f,#1a1a2e);border-radius:16px;padding:28px;color:#fff;margin-bottom:24px;position:relative;overflow:hidden;}
.rm-hero::after{content:'📚';position:absolute;right:-5px;bottom:-10px;font-size:90px;opacity:0.08;}
.rm-hero-eyebrow{font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:8px;}
.rm-hero-title{font-size:22px;font-weight:800;margin-bottom:6px;}
.rm-hero-sub{font-size:13px;color:rgba(255,255,255,0.45);}
.rm-stats{display:flex;gap:24px;margin-top:18px;flex-wrap:wrap;}
.rm-stat-num{font-size:22px;font-weight:800;color:#93c5fd;}
.rm-stat-lbl{font-size:11px;color:rgba(255,255,255,0.35);margin-top:2px;}

.rm-upload-zone{border:2px dashed #c7d2fe;border-radius:16px;padding:36px 20px;text-align:center;background:#f5f3ff;cursor:pointer;transition:all 0.2s;margin-bottom:24px;}
.rm-upload-zone:hover,.rm-upload-zone.drag-over{border-color:#6366f1;background:#ede9fe;}
.rm-upload-icon{font-size:40px;margin-bottom:12px;}
.rm-upload-title{font-size:15px;font-weight:700;color:#4338ca;margin-bottom:4px;}
.rm-upload-sub{font-size:12px;color:#7c3aed;}
.rm-upload-btn{margin-top:14px;padding:10px 24px;border-radius:10px;border:none;background:#6366f1;color:#fff;font-size:13px;font-weight:700;cursor:pointer;font-family:'Lexend',sans-serif;transition:all 0.15s;}
.rm-upload-btn:hover{background:#4f46e5;transform:translateY(-1px);}

.rm-filters{display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;}
.rm-filter-btn{padding:7px 16px;border-radius:100px;border:1.5px solid #e2e8f0;background:#fff;font-size:12px;font-weight:600;cursor:pointer;color:#64748b;transition:all 0.15s;font-family:'Lexend',sans-serif;}
.rm-filter-btn:hover{border-color:#6366f1;color:#6366f1;}
.rm-filter-btn.active{background:#6366f1;color:#fff;border-color:#6366f1;}

.rm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;}
.rm-card{background:#fff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;transition:all 0.18s;display:flex;flex-direction:column;}
.rm-card:hover{box-shadow:0 4px 20px rgba(0,0,0,0.08);transform:translateY(-2px);}
.rm-card-cover{height:120px;display:flex;align-items:center;justify-content:center;font-size:52px;position:relative;}
.rm-card-cover-del{position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:8px;background:rgba(239,68,68,0.9);color:#fff;border:none;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity 0.15s;}
.rm-card:hover .rm-card-cover-del{opacity:1;}
.rm-card-body{padding:14px 16px;flex:1;display:flex;flex-direction:column;}
.rm-card-subject{display:inline-flex;align-items:center;gap:4px;padding:2px 8px;border-radius:100px;font-size:10px;font-weight:700;margin-bottom:8px;width:fit-content;}
.rm-card-title{font-size:14px;font-weight:700;color:#0f172a;margin-bottom:4px;line-height:1.4;}
.rm-card-desc{font-size:12px;color:#64748b;line-height:1.5;flex:1;margin-bottom:12px;}
.rm-card-meta{display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#94a3b8;margin-bottom:12px;}
.rm-card-actions{display:flex;gap:8px;}
.rm-card-btn{flex:1;padding:8px 0;border-radius:10px;border:none;font-size:12px;font-weight:600;cursor:pointer;font-family:'Lexend',sans-serif;transition:all 0.15s;}
.rm-card-btn-view{background:#f1f5f9;color:#374151;}
.rm-card-btn-view:hover{background:#e2e8f0;}
.rm-card-btn-toggle{background:#ecfdf5;color:#059669;border:1px solid #a7f3d0;}
.rm-card-btn-toggle:hover{background:#d1fae5;}
.rm-card-btn-toggle.hidden{background:#fef2f2;color:#dc2626;border-color:#fecaca;}
.rm-card-btn-toggle.hidden:hover{background:#fee2e2;}

.rm-empty{text-align:center;padding:60px 20px;color:#94a3b8;border:2px dashed #e2e8f0;border-radius:16px;}
.rm-empty-icon{font-size:48px;margin-bottom:12px;}

.rm-add-modal-body{padding:24px;}
.rm-dropzone{border:2px dashed #c7d2fe;border-radius:14px;padding:32px 20px;text-align:center;background:#f5f3ff;cursor:pointer;transition:all 0.2s;margin-bottom:20px;}
.rm-dropzone:hover{border-color:#6366f1;background:#ede9fe;}
.rm-dropzone-icon{font-size:36px;margin-bottom:10px;}
.rm-dropzone-text{font-size:13px;color:#4338ca;font-weight:600;}
.rm-dropzone-sub{font-size:11px;color:#7c3aed;margin-top:4px;}
.rm-file-preview{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;margin-bottom:16px;}
.rm-file-preview-icon{font-size:28px;}
.rm-file-preview-name{font-size:13px;font-weight:600;color:#0f172a;flex:1;}
.rm-file-preview-size{font-size:11px;color:#94a3b8;}
.rm-file-remove{color:#ef4444;border:none;background:none;cursor:pointer;font-size:18px;padding:0 4px;}


/* ── SYLLABUS STYLES ── */
.syl-back-bar{display:flex;align-items:center;gap:12px;margin-bottom:24px;}
.syl-step-card{background:#fff;border-radius:16px;border:1px solid #e2e8f0;overflow:hidden;margin-bottom:20px;}
.syl-step-head{padding:16px 20px;border-bottom:1px solid #f1f5f9;display:flex;align-items:flex-start;gap:12px;}
.syl-step-num{width:28px;height:28px;border-radius:8px;background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;flex-shrink:0;}
.syl-step-head-text{}
.syl-step-title{font-size:14px;font-weight:700;color:#0f172a;}
.syl-step-sub{font-size:11px;color:#94a3b8;margin-top:2px;}
.syl-step-body{padding:20px;}

.syl-subj-block{border-radius:14px;padding:16px;margin-bottom:12px;border:1.5px solid;}
.syl-subj-block:last-child{margin-bottom:0;}
.syl-subj-block-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;}
.syl-subj-name{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;}
.syl-qcount-row{display:flex;align-items:center;gap:8px;}
.syl-qcount-lbl{font-size:12px;color:#64748b;font-weight:500;}
.syl-qcount-sel{padding:6px 10px;border-radius:8px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Lexend',sans-serif;outline:none;background:#fff;cursor:pointer;width:80px;}
.syl-qcount-sel:focus{border-color:#6366f1;}
.syl-topics-ta{width:100%;padding:10px 14px;border-radius:10px;border:1.5px solid #e2e8f0;font-size:13px;font-family:'Hind Siliguri',sans-serif;color:#0f172a;outline:none;resize:vertical;min-height:80px;line-height:1.7;background:#fff;transition:border-color 0.15s;}
.syl-topics-ta:focus{border-color:#6366f1;box-shadow:0 0 0 3px rgba(99,102,241,0.08);}
.syl-empty-rotating{padding:20px;text-align:center;border:2px dashed #e2e8f0;border-radius:12px;color:#94a3b8;font-size:13px;}

.syl-action-row{display:flex;gap:12px;justify-content:flex-end;padding:4px 0 8px;}
.syl-err{background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:12px 16px;margin-bottom:16px;color:#ef4444;font-size:13px;}

.syl-list-item{background:#fff;border-radius:16px;border:1px solid #e2e8f0;padding:18px 20px;margin-bottom:12px;transition:box-shadow 0.15s;}
.syl-list-item:hover{box-shadow:0 2px 16px rgba(0,0,0,0.06);}
.syl-list-item.published{border-color:#6ee7b7;border-width:1.5px;}
.syl-list-row{display:flex;align-items:flex-start;gap:14px;}
.syl-list-info{flex:1;min-width:0;}
.syl-list-badges{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:8px;}
.syl-list-title{font-weight:700;font-size:15px;margin-bottom:10px;}
.syl-pills{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;}
.syl-pill{display:flex;align-items:center;gap:5px;padding:4px 10px;border-radius:8px;font-size:11px;font-weight:600;}
.syl-note-box{font-size:12px;color:#64748b;background:#fffbeb;padding:8px 12px;border-radius:8px;border:1px solid #fde68a;line-height:1.5;margin-bottom:8px;}
.syl-meta{font-size:11px;color:#94a3b8;}
.syl-list-actions{display:flex;flex-direction:column;gap:6px;flex-shrink:0;}

.syl-detail-hero{background:linear-gradient(135deg,#1e1b4b,#312e81);border-radius:16px;padding:24px;color:#fff;margin-bottom:20px;}
.syl-detail-date{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:6px;}
.syl-detail-title{font-size:20px;font-weight:800;margin-bottom:14px;}
.syl-detail-chips{display:flex;flex-wrap:wrap;gap:8px;}
.syl-detail-chip{padding:5px 12px;border-radius:100px;background:rgba(255,255,255,0.12);font-size:12px;color:rgba(255,255,255,0.8);}
.syl-subj-card{border-left:4px solid;border-radius:14px;padding:16px;margin-bottom:12px;background:#fff;border-top:1px solid #e2e8f0;border-right:1px solid #e2e8f0;border-bottom:1px solid #e2e8f0;}
.syl-subj-card-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;}
.syl-subj-card-name{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;}
.syl-topic-tags{display:flex;flex-wrap:wrap;gap:6px;}
.syl-topic-tag{padding:4px 10px;border-radius:8px;font-size:12px;font-weight:500;}
`;

// ============================================================
// SYLLABUS DETAIL VIEW
// ============================================================
function SyllabusDetail({ syl, onBack }) {
  const totalQ = syl.subjects.reduce((a, s) => a + (s.qCount || 0), 0);
  return (
    <div>
      <div className="syl-back-bar">
        <button className="btn btn-outline btn-sm bn" onClick={onBack}>← ফিরে যান</button>
        <div style={{ fontWeight:700, fontSize:16 }} className="bn">{syl.title}</div>
        <span className={`badge ${syl.status==="published"?"badge-green":"badge-yellow"}`}>
          {syl.status==="published"?"✅ প্রকাশিত":"📝 ড্রাফট"}
        </span>
      </div>
      <div className="syl-detail-hero">
        <div className="syl-detail-date">পরীক্ষার তারিখ · {syl.examDate}</div>
        <div className="syl-detail-title bn">{syl.title}</div>
        <div className="syl-detail-chips">
          <span className="syl-detail-chip">❓ {totalQ}টি প্রশ্ন</span>
          <span className="syl-detail-chip">📚 {syl.subjects.length}টি বিষয়</span>
          {syl.publishedAt && <span className="syl-detail-chip">📢 {syl.publishedAt}</span>}
        </div>
      </div>
      {syl.note && (
        <div style={{ background:"#fffbeb", border:"1px solid #fde68a", borderRadius:12, padding:"12px 16px", marginBottom:20, fontSize:13, lineHeight:1.6 }} className="bn">
          💬 {syl.note}
        </div>
      )}
      {syl.subjects.map(sec => {
        const subj = SUBJECTS.find(s => s.id === sec.subjectId);
        if (!subj) return null;
        const tags = sec.topics ? sec.topics.split(",").map(t => t.trim()).filter(Boolean) : [];
        return (
          <div key={sec.subjectId} className="syl-subj-card" style={{ borderLeftColor: subj.color }}>
            <div className="syl-subj-card-top">
              <div className="syl-subj-card-name" style={{ color: subj.color }}>
                <span style={{ fontSize:22 }}>{subj.icon}</span>
                <span className="bn">{subj.name}</span>
                {subj.category==="rotating" && <span className="badge badge-purple" style={{ fontSize:10 }}>রোটেটিং</span>}
              </div>
              <span style={{ background:subj.color, color:"#fff", borderRadius:100, padding:"4px 14px", fontSize:12, fontWeight:700 }} className="bn">{sec.qCount}টি প্রশ্ন</span>
            </div>
            {tags.length > 0
              ? <div className="syl-topic-tags">{tags.map((t,i) => <span key={i} className="syl-topic-tag" style={{ background:subj.color+"15", color:subj.color }}>{t}</span>)}</div>
              : <div style={{ fontSize:12, color:"#94a3b8" }} className="bn">কোনো টপিক নির্ধারণ করা হয়নি</div>
            }
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// SYLLABUS CREATE FORM
// ============================================================
function SyllabusCreateForm({ onBack, onSave }) {
  const [examDate, setExamDate] = useState("");
  const [title, setTitle] = useState("");
  const [rotating, setRotating] = useState("");
  const [note, setNote] = useState("");
  const [fixedTopics, setFixedTopics] = useState(
    Object.fromEntries(FIXED_SUBJECTS.map(s => [s.id, { topics:"", qCount:10 }]))
  );
  const [rotTopics, setRotTopics] = useState({ topics:"", qCount:10 });
  const [error, setError] = useState("");

  const rotSubj = SUBJECTS.find(s => s.id === rotating);

  const handleSave = (publish) => {
    if (!examDate) { setError("পরীক্ষার তারিখ দিন।"); return; }
    if (!rotating) { setError("রোটেটিং বিষয় বেছে নিন।"); return; }
    setError("");
    onSave({
      id: `syl_${Date.now()}`,
      examDate,
      title: title || `দৈনিক পরীক্ষা — ${examDate}`,
      status: publish ? "published" : "draft",
      publishedAt: publish ? new Date().toLocaleString() : null,
      note,
      subjects: [
        ...FIXED_SUBJECTS.map(s => ({ subjectId:s.id, topics:fixedTopics[s.id].topics, qCount:fixedTopics[s.id].qCount })),
        { subjectId:rotating, topics:rotTopics.topics, qCount:rotTopics.qCount },
      ],
    });
  };

  return (
    <div>
      <div className="syl-back-bar">
        <button className="btn btn-outline btn-sm bn" onClick={onBack}>← ফিরে যান</button>
        <div style={{ fontWeight:700, fontSize:16 }} className="bn">নতুন সিলেবাস তৈরি</div>
      </div>

      {/* Step 1 */}
      <div className="syl-step-card">
        <div className="syl-step-head">
          <div className="syl-step-num">১</div>
          <div className="syl-step-head-text">
            <div className="syl-step-title bn">পরীক্ষার মূল তথ্য</div>
            <div className="syl-step-sub bn">তারিখ ও রোটেটিং বিষয় নির্ধারণ করুন</div>
          </div>
        </div>
        <div className="syl-step-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label bn">পরীক্ষার তারিখ <span className="req">*</span></label>
              <input type="date" className="form-input"
                value={examDate}
                onChange={e => { setExamDate(e.target.value); if (!title) setTitle(`দৈনিক পরীক্ষা — ${e.target.value}`); }} />
            </div>
            <div className="form-group">
              <label className="form-label bn">রোটেটিং বিষয় (৫ম) <span className="req">*</span></label>
              <select className="form-select bn" value={rotating} onChange={e => { setRotating(e.target.value); setRotTopics({ topics:"", qCount:10 }); }}>
                <option value="">— বেছে নিন —</option>
                {ROTATING_SUBJECTS.map(s => <option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group" style={{ marginBottom:0 }}>
            <label className="form-label bn">পরীক্ষার শিরোনাম <span style={{ fontWeight:400, color:"#94a3b8" }}>(ঐচ্ছিক)</span></label>
            <input className="form-input bn" placeholder="তারিখ দিলে স্বয়ংক্রিয়ভাবে তৈরি হবে…" value={title} onChange={e => setTitle(e.target.value)} />
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="syl-step-card">
        <div className="syl-step-head">
          <div className="syl-step-num">২</div>
          <div className="syl-step-head-text">
            <div className="syl-step-title bn">বিষয়ভিত্তিক টপিক নির্ধারণ</div>
            <div className="syl-step-sub bn">প্রতিটি বিষয়ের টপিকগুলো কমা (,) দিয়ে লিখুন</div>
          </div>
        </div>
        <div className="syl-step-body">

          {FIXED_SUBJECTS.map(subj => (
            <div key={subj.id} className="syl-subj-block"
              style={{ background:subj.color+"08", borderColor:subj.color+"35", borderLeftColor:subj.color, borderLeftWidth:4 }}>
              <div className="syl-subj-block-top">
                <div className="syl-subj-name" style={{ color:subj.color }}>
                  <span style={{ fontSize:20 }}>{subj.icon}</span>
                  <span className="bn">{subj.name}</span>
                  <span className="badge badge-gray" style={{ fontSize:10 }}>নিয়মিত</span>
                </div>
                <div className="syl-qcount-row">
                  <span className="syl-qcount-lbl bn">প্রশ্ন:</span>
                  <select className="syl-qcount-sel"
                    value={fixedTopics[subj.id]?.qCount || 10}
                    onChange={e => setFixedTopics(p => ({ ...p, [subj.id]:{ ...p[subj.id], qCount:parseInt(e.target.value) } }))}>
                    {[5,10,15,20,25,30].map(n => <option key={n} value={n}>{n}টি</option>)}
                  </select>
                </div>
              </div>
              <textarea className="syl-topics-ta"
                placeholder={
                  subj.id==="s1" ? "যেমন: সন্ধি, কারক, সমাস, বাগধারা, প্রত্যয়" :
                  subj.id==="s2" ? "যেমন: Tense, Voice, Narration, Preposition, Articles" :
                  subj.id==="s3" ? "যেমন: Synonyms, Antonyms, Idioms, Phrases (A-D)" :
                  "যেমন: সরল সুদ, চক্রবৃদ্ধি সুদ, বীজগণিত, লাভ-ক্ষতি"
                }
                value={fixedTopics[subj.id]?.topics || ""}
                onChange={e => setFixedTopics(p => ({ ...p, [subj.id]:{ ...p[subj.id], topics:e.target.value } }))}
              />
              <div className="form-hint bn">কমা (,) দিয়ে আলাদা করুন — প্রতিটি টপিক আলাদা ট্যাগ হবে</div>
            </div>
          ))}

          {/* Rotating */}
          {rotSubj ? (
            <div className="syl-subj-block"
              style={{ background:rotSubj.color+"08", borderColor:rotSubj.color+"35", borderLeftColor:rotSubj.color, borderLeftWidth:4 }}>
              <div className="syl-subj-block-top">
                <div className="syl-subj-name" style={{ color:rotSubj.color }}>
                  <span style={{ fontSize:20 }}>{rotSubj.icon}</span>
                  <span className="bn">{rotSubj.name}</span>
                  <span className="badge badge-purple" style={{ fontSize:10 }}>রোটেটিং</span>
                </div>
                <div className="syl-qcount-row">
                  <span className="syl-qcount-lbl bn">প্রশ্ন:</span>
                  <select className="syl-qcount-sel"
                    value={rotTopics.qCount}
                    onChange={e => setRotTopics(p => ({ ...p, qCount:parseInt(e.target.value) }))}>
                    {[5,10,15,20,25,30].map(n => <option key={n} value={n}>{n}টি</option>)}
                  </select>
                </div>
              </div>
              <textarea className="syl-topics-ta"
                placeholder={`${rotSubj.name} থেকে যেসব টপিকে প্রশ্ন আসবে লিখুন…`}
                value={rotTopics.topics}
                onChange={e => setRotTopics(p => ({ ...p, topics:e.target.value }))}
              />
              <div className="form-hint bn">কমা (,) দিয়ে আলাদা করুন</div>
            </div>
          ) : (
            <div className="syl-empty-rotating bn">
              ⬆️ উপরে রোটেটিং বিষয় বেছে নিন — তারপর এখানে টপিক লেখার অপশন আসবে
            </div>
          )}
        </div>
      </div>

      {/* Step 3 */}
      <div className="syl-step-card">
        <div className="syl-step-head">
          <div className="syl-step-num">৩</div>
          <div className="syl-step-head-text">
            <div className="syl-step-title bn">পরীক্ষার্থীদের বার্তা</div>
            <div className="syl-step-sub bn">স্টুডেন্টরা সিলেবাস দেখলে এই বার্তাটি দেখবে (ঐচ্ছিক)</div>
          </div>
        </div>
        <div className="syl-step-body">
          <textarea className="form-textarea bn" rows={3}
            placeholder="যেমন: আগামীকালের পরীক্ষায় সমাস ও Tense অধ্যায়ে বিশেষ মনোযোগ দিন…"
            value={note} onChange={e => setNote(e.target.value)} />
        </div>
      </div>

      {error && <div className="syl-err bn">⚠️ {error}</div>}

      <div className="syl-action-row">
        <button className="btn btn-outline bn" onClick={onBack}>বাতিল</button>
        <button className="btn btn-yellow bn" onClick={() => handleSave(false)}>💾 ড্রাফট সেভ করুন</button>
        <button className="btn btn-primary bn" onClick={() => handleSave(true)}>📢 প্রকাশ করুন</button>
      </div>
    </div>
  );
}

// ============================================================
// SYLLABUS LIST VIEW
// ============================================================
function SyllabusList({ syllabi, onNew, onDetail, onToggle, onDelete }) {
  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
        <div style={{ fontSize:13, color:"#64748b" }} className="bn">মোট {syllabi.length}টি সিলেবাস</div>
        <button className="btn btn-primary bn" onClick={onNew}>+ নতুন সিলেবাস তৈরি করুন</button>
      </div>

      <div className="stats-grid" style={{ gridTemplateColumns:"repeat(3,1fr)", marginBottom:24 }}>
        {[
          { label:"প্রকাশিত", val:syllabi.filter(s=>s.status==="published").length, icon:"✅", color:"#10b981" },
          { label:"ড্রাফট", val:syllabi.filter(s=>s.status==="draft").length, icon:"📝", color:"#f59e0b" },
          { label:"মোট", val:syllabi.length, icon:"📄", color:"#6366f1" },
        ].map((s,i)=>(
          <div key={i} className="stat-card">
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-val" style={{ color:s.color }}>{s.val}</div>
            <div className="stat-lbl bn">{s.label}</div>
          </div>
        ))}
      </div>

      {syllabi.length === 0 && (
        <div className="card">
          <div className="empty">
            <div className="empty-icon">📄</div>
            <div className="empty-text bn">এখনো কোনো সিলেবাস নেই</div>
            <button className="btn btn-primary bn" style={{ marginTop:16 }} onClick={onNew}>+ প্রথম সিলেবাস তৈরি করুন</button>
          </div>
        </div>
      )}

      {syllabi.map(syl => {
        const totalQ = syl.subjects.reduce((a,s) => a+(s.qCount||0), 0);
        return (
          <div key={syl.id} className={`syl-list-item ${syl.status==="published"?"published":""}`}>
            <div className="syl-list-row">
              <div className="syl-list-info">
                <div className="syl-list-badges">
                  <span className={`badge ${syl.status==="published"?"badge-green":"badge-yellow"}`}>
                    {syl.status==="published"?"✅ প্রকাশিত":"📝 ড্রাফট"}
                  </span>
                  <span className="badge badge-blue">{syl.examDate}</span>
                  <span className="badge badge-gray bn">মোট {totalQ}টি প্রশ্ন</span>
                </div>
                <div className="syl-list-title bn">{syl.title}</div>
                <div className="syl-pills">
                  {syl.subjects.map(sec => {
                    const subj = SUBJECTS.find(s=>s.id===sec.subjectId);
                    if (!subj) return null;
                    const firstTwo = sec.topics ? sec.topics.split(",").slice(0,2).map(t=>t.trim()).filter(Boolean) : [];
                    const extra = sec.topics ? Math.max(0, sec.topics.split(",").length-2) : 0;
                    return (
                      <div key={sec.subjectId} className="syl-pill"
                        style={{ background:subj.color+"15", border:`1px solid ${subj.color}30`, color:subj.color }}>
                        <span>{subj.icon}</span>
                        <span className="bn">{firstTwo.join(", ")}{extra>0?` +${extra}`:""}</span>
                        <span style={{ background:subj.color, color:"#fff", borderRadius:100, padding:"1px 6px", fontSize:10 }}>{sec.qCount}টি</span>
                      </div>
                    );
                  })}
                </div>
                {syl.note && <div className="syl-note-box bn">💬 {syl.note}</div>}
                <div className="syl-meta bn">{syl.publishedAt?`📢 প্রকাশিত: ${syl.publishedAt}`:"এখনো প্রকাশিত হয়নি"}</div>
              </div>
              <div className="syl-list-actions">
                <button className="btn btn-outline btn-sm bn" onClick={() => onDetail(syl.id)}>বিস্তারিত</button>
                <button className={`btn btn-sm bn ${syl.status==="published"?"btn-danger":"btn-green"}`} onClick={() => onToggle(syl.id)}>
                  {syl.status==="published"?"আনপাবলিশ":"📢 প্রকাশ করুন"}
                </button>
                <button className="btn btn-danger btn-sm bn" onClick={() => onDelete(syl.id)}>🗑️ মুছুন</button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// SYLLABUS MANAGER (parent)
// ============================================================
function SyllabusManager() {
  const [syllabi, setSyllabi] = useState(INITIAL_SYLLABI);
  const [view, setView] = useState("list");
  const [selectedId, setSelectedId] = useState(null);

  if (view === "create") {
    return <SyllabusCreateForm
      onBack={() => setView("list")}
      onSave={entry => { setSyllabi(p => [entry, ...p]); setView("list"); }}
    />;
  }
  if (view === "detail" && selectedId) {
    const syl = syllabi.find(s => s.id === selectedId);
    if (!syl) return null;
    return <SyllabusDetail syl={syl} onBack={() => setView("list")} />;
  }
  return (
    <SyllabusList
      syllabi={syllabi}
      onNew={() => setView("create")}
      onDetail={id => { setSelectedId(id); setView("detail"); }}
      onToggle={id => setSyllabi(p => p.map(s => s.id===id ? { ...s, status:s.status==="published"?"draft":"published", publishedAt:s.status==="draft"?new Date().toLocaleString():null } : s))}
      onDelete={id => { if(window.confirm("মুছে ফেলবেন?")) setSyllabi(p => p.filter(s => s.id!==id)); }}
    />
  );
}

// ============================================================
// OTHER PAGES
// ============================================================
function Dashboard() {
  return (
    <div>
      <div className="notif-bar">
        <span style={{ fontSize:18 }}>🔴</span>
        <span className="notif-bar-text bn">আজকের পরীক্ষা চলছে — রোটেটিং বিষয়: <strong>বাংলা সাহিত্য</strong> | সময় বাকি: ৩২ মিনিট</span>
        <button className="btn btn-outline btn-sm">দেখুন</button>
      </div>
      <div className="stats-grid">
        {[
          { label:"মোট পরীক্ষার্থী", value:"1,284", change:"+48 এই মাসে", icon:"👥", cls:"blue" },
          { label:"সক্রিয় সদস্য", value:"876", change:"68% রূপান্তর", icon:"✅", cls:"green" },
          { label:"আজকের পরীক্ষা", value:"342", change:"সম্পন্ন", icon:"📝", cls:"purple" },
          { label:"মাসিক আয়", value:"৳1,74,200", change:"+12%", icon:"💰", cls:"orange" },
        ].map((s,i) => (
          <div key={i} className={`stat-card ${s.cls}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-val">{s.value}</div>
            <div className="stat-lbl bn">{s.label}</div>
            <div className="stat-change up bn">↑ {s.change}</div>
          </div>
        ))}
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title bn">আজকের লিডারবোর্ড</div><span className="badge badge-blue">লাইভ</span></div>
          <div className="card-body">
            {[{n:"সুমাইয়া খানম",s:89,r:1},{n:"নাফিসা আক্তার",s:74,r:2},{n:"রাফি আহমেদ",s:68,r:3}].map((p,i)=>(
              <div key={i} className="leaderboard-row">
                <div className={`rank-badge rank-${p.r}`}>{p.r}</div>
                <div className="lb-name bn">{p.n}</div>
                <div className="lb-score">{p.s}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title bn">বিষয়ভিত্তিক গড় স্কোর</div></div>
          <div className="card-body">
            {FIXED_SUBJECTS.map((s,i)=>{
              const pct=[72,65,78,58][i];
              return (
                <div key={i} style={{ marginBottom:14 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                    <span style={{ fontSize:12, fontWeight:500 }} className="bn">{s.icon} {s.name}</span>
                    <span style={{ fontSize:12, fontWeight:700, color:"#6366f1" }}>{pct}%</span>
                  </div>
                  <div className="prog-bar"><div className="prog-fill" style={{ width:`${pct}%` }}/></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function CreateExam() {
  const [exam, setExam] = useState({ title:"", date:"", duration:60, rotating:"" });
  const [sections, setSections] = useState(FIXED_SUBJECTS.map(s=>({ subjectId:s.id, count:10, useAi:false })));
  return (
    <div>
      <div className="card" style={{ marginBottom:20 }}>
        <div className="card-header"><div className="card-title bn">পরীক্ষার মূল তথ্য</div></div>
        <div className="card-body">
          <div className="form-group"><label className="form-label bn">শিরোনাম</label><input className="form-input bn" placeholder="দৈনিক পরীক্ষা - ২২ এপ্রিল ২০২৬" value={exam.title} onChange={e=>setExam({...exam,title:e.target.value})}/></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label bn">তারিখ</label><input type="date" className="form-input" value={exam.date} onChange={e=>setExam({...exam,date:e.target.value})}/></div>
            <div className="form-group"><label className="form-label bn">রোটেটিং বিষয়</label>
              <select className="form-select bn" value={exam.rotating} onChange={e=>setExam({...exam,rotating:e.target.value})}>
                <option value="">বেছে নিন</option>
                {ROTATING_SUBJECTS.map(s=><option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>
      <div className="card" style={{ marginBottom:20 }}>
        <div className="card-header"><div className="card-title bn">বিষয়ভিত্তিক প্রশ্ন কনফিগ</div></div>
        <div className="card-body">
          <div className="exam-builder">
            {sections.map((sec,i)=>{ const subj=SUBJECTS.find(s=>s.id===sec.subjectId); return (
              <div key={sec.subjectId} className="section-card">
                <div className="section-header">
                  <div className="section-title"><span>{subj?.icon}</span><span className="bn">{subj?.name}</span></div>
                  <span className="badge badge-green">{sec.count}টি</span>
                </div>
                <div className="form-group" style={{ marginBottom:12 }}>
                  <select className="form-select" value={sec.count} onChange={e=>{const ns=[...sections];ns[i]={...sec,count:parseInt(e.target.value)};setSections(ns);}}>
                    {[5,10,15,20,25,30].map(n=><option key={n}>{n}</option>)}
                  </select>
                </div>
                <label className="toggle"><input type="checkbox" checked={sec.useAi} onChange={e=>{const ns=[...sections];ns[i]={...sec,useAi:e.target.checked};setSections(ns);}}/><span className="bn">AI দিয়ে প্রশ্ন তৈরি</span></label>
              </div>
            );})}
          </div>
        </div>
      </div>
      <div style={{ display:"flex", gap:12, justifyContent:"flex-end" }}>
        <button className="btn btn-outline bn">ড্রাফট সেভ</button>
        <button className="btn btn-primary bn">✅ প্রকাশ করুন</button>
      </div>
    </div>
  );
}

function QuestionFormModal({ mode, initial, onSave, onClose }) {
  const empty = { id:null, subjectId:"", topic:"", text:"", options:["","","",""], correct:0, difficulty:"medium", explanation:"" };
  const [q, setQ] = useState(initial ? {
    ...empty, ...initial,
    subjectId: initial.subjectId || SUBJECTS.find(s=>s.name===initial.subject)?.id || "",
    options: initial.options?.length===4 ? initial.options : ["","","",""],
  } : empty);
  const [error, setError] = useState("");
  const labels = ["ক","খ","গ","ঘ"];

  const validate = () => {
    if (!q.subjectId) return "বিষয় বেছে নিন।";
    if (!q.text.trim()) return "প্রশ্নের টেক্সট লিখুন।";
    if (q.options.some(o=>!o.trim())) return "সবগুলো অপশন পূরণ করুন।";
    return "";
  };

  const handleSave = () => {
    const err = validate();
    if (err) { setError(err); return; }
    onSave(q);
  };

  const subj = SUBJECTS.find(s=>s.id===q.subjectId);

  return (
    <div className="modal-overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal" style={{ maxWidth:640 }}>
        <div className="modal-header">
          <div className="modal-title bn">{mode==="edit"?"প্রশ্ন এডিট করুন":"নতুন প্রশ্ন লিখুন"}</div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">

          {/* Subject + Topic + Difficulty */}
          <div className="form-row" style={{marginBottom:0}}>
            <div className="form-group">
              <label className="form-label bn">বিষয় <span style={{color:"#ef4444"}}>*</span></label>
              <select className="form-select bn" value={q.subjectId} onChange={e=>setQ({...q,subjectId:e.target.value})}>
                <option value="">— বেছে নিন —</option>
                {SUBJECTS.map(s=><option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label bn">টপিক / অধ্যায়</label>
              <input className="form-input bn" placeholder="যেমন: সন্ধি, Tense, বীজগণিত" value={q.topic} onChange={e=>setQ({...q,topic:e.target.value})}/>
            </div>
          </div>

          {/* Question text */}
          <div className="form-group">
            <label className="form-label bn">প্রশ্নের টেক্সট <span style={{color:"#ef4444"}}>*</span></label>
            <textarea className="form-textarea bn" rows={3} style={{minHeight:80}}
              placeholder="এখানে প্রশ্নটি লিখুন..."
              value={q.text} onChange={e=>setQ({...q,text:e.target.value})}/>
          </div>

          {/* Options */}
          <div className="form-group">
            <label className="form-label bn">অপশনসমূহ — সঠিক উত্তরের পাশে বৃত্তে ক্লিক করুন ✓</label>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {q.options.map((opt,i)=>{
                const isCorrect = q.correct === i;
                return (
                  <div key={i} style={{display:"flex",alignItems:"center",gap:10}}>
                    {/* Correct selector */}
                    <button
                      style={{
                        width:28, height:28, borderRadius:"50%", border:`2px solid ${isCorrect?"#10b981":"#e2e8f0"}`,
                        background: isCorrect ? "#10b981" : "#fff",
                        cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
                        flexShrink:0, fontSize:14, transition:"all 0.15s",
                      }}
                      onClick={()=>setQ({...q,correct:i})}
                      title="সঠিক উত্তর হিসেবে চিহ্নিত করুন"
                    >
                      {isCorrect && <span style={{color:"#fff",fontWeight:800}}>✓</span>}
                    </button>
                    {/* Label */}
                    <span style={{
                      width:30, height:30, borderRadius:8, flexShrink:0,
                      background: isCorrect ? "#ecfdf5" : "#f8fafc",
                      border: `1.5px solid ${isCorrect?"#a7f3d0":"#e2e8f0"}`,
                      display:"flex", alignItems:"center", justifyContent:"center",
                      fontSize:12, fontWeight:800,
                      color: isCorrect ? "#059669" : "#64748b",
                    }}>{labels[i]}</span>
                    {/* Input */}
                    <input
                      className="form-input bn"
                      style={{
                        flex:1, border:`1.5px solid ${isCorrect?"#a7f3d0":"#e2e8f0"}`,
                        background: isCorrect ? "#f0fdf4" : "#fff",
                      }}
                      placeholder={`অপশন ${labels[i]} লিখুন...`}
                      value={opt}
                      onChange={e=>{const opts=[...q.options];opts[i]=e.target.value;setQ({...q,options:opts});}}
                    />
                  </div>
                );
              })}
            </div>
            {q.correct !== null && (
              <div style={{marginTop:8,fontSize:12,color:"#059669",fontWeight:500}} className="bn">
                ✅ সঠিক উত্তর: অপশন {labels[q.correct]}
              </div>
            )}
          </div>

          {/* Difficulty + Explanation */}
          <div className="form-row">
            <div className="form-group">
              <label className="form-label bn">কঠিনতা</label>
              <select className="form-select bn" value={q.difficulty} onChange={e=>setQ({...q,difficulty:e.target.value})}>
                <option value="easy">সহজ</option>
                <option value="medium">মাঝারি</option>
                <option value="hard">কঠিন</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label bn">ব্যাখ্যা (ঐচ্ছিক)</label>
              <input className="form-input bn" placeholder="সঠিক উত্তরের কারণ..." value={q.explanation||""} onChange={e=>setQ({...q,explanation:e.target.value})}/>
            </div>
          </div>

          {/* Preview */}
          {(q.text || q.options.some(o=>o)) && (
            <div style={{background:"#f8fafc",borderRadius:12,padding:16,border:"1px solid #e2e8f0",marginBottom:18}}>
              <div style={{fontSize:11,fontWeight:700,letterSpacing:2,color:"#94a3b8",textTransform:"uppercase",marginBottom:10}}>প্রিভিউ</div>
              <div style={{fontSize:14,fontWeight:600,lineHeight:1.7,marginBottom:12,color:"#0f172a"}} className="bn">{q.text || "প্রশ্ন লেখা হয়নি..."}</div>
              {q.options.map((opt,i)=>(
                <div key={i} style={{
                  display:"flex",alignItems:"center",gap:10,padding:"7px 12px",borderRadius:8,marginBottom:6,
                  background: i===q.correct?"#ecfdf5":"#fff",
                  border:`1px solid ${i===q.correct?"#a7f3d0":"#e2e8f0"}`,
                }}>
                  <span style={{fontSize:11,fontWeight:800,color:i===q.correct?"#059669":"#94a3b8"}}>{labels[i]}</span>
                  <span style={{fontSize:13,flex:1,color:i===q.correct?"#065f46":"#374151"}} className="bn">{opt||"..."}</span>
                  {i===q.correct&&<span style={{fontSize:12,color:"#059669",fontWeight:700}}>✓ সঠিক</span>}
                </div>
              ))}
            </div>
          )}

          {error && <div style={{background:"#fef2f2",border:"1px solid #fecaca",borderRadius:10,padding:"10px 14px",marginBottom:16,color:"#ef4444",fontSize:13}} className="bn">⚠️ {error}</div>}

          <div style={{display:"flex",gap:12,justifyContent:"flex-end"}}>
            <button className="btn btn-outline bn" onClick={onClose}>বাতিল</button>
            <button className="btn btn-primary bn" onClick={handleSave}>
              {mode==="edit"?"✅ আপডেট করুন":"✅ প্রশ্ন সেভ করুন"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuestionBank() {
  const [questions, setQuestions] = useState([
    { id:1, subjectId:"s1", subject:"বাংলা গ্রামার", topic:"সন্ধি", text:"'বিদ্যালয়' শব্দটি কোন সন্ধির উদাহরণ?", options:["স্বরসন্ধি","ব্যঞ্জনসন্ধি","বিসর্গসন্ধি","নিপাতনে সিদ্ধ"], correct:0, difficulty:"easy", source:"manual", explanation:"বিদ্যা+আলয় = বিদ্যালয় — স্বরসন্ধি" },
    { id:2, subjectId:"s4", subject:"গণিত", topic:"বীজগণিত", text:"x² - 5x + 6 = 0 সমীকরণের মূল দুটি কত?", options:["2 ও 3","3 ও 4","1 ও 6","2 ও 4"], correct:0, difficulty:"medium", source:"manual", explanation:"(x-2)(x-3)=0, তাই x=2 বা x=3" },
    { id:3, subjectId:"s2", subject:"ইংরেজি গ্রামার", topic:"Tense", text:"She ___ in Dhaka since 2010.", options:["lives","lived","has been living","is living"], correct:2, difficulty:"easy", source:"ai", explanation:"'since' থাকলে Present Perfect Continuous ব্যবহার হয়।" },
  ]);
  const [modal, setModal] = useState(null);
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterDiff, setFilterDiff] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = questions.filter(q => {
    const sm = filterSubject==="all" || q.subjectId===filterSubject;
    const dm = filterDiff==="all" || q.difficulty===filterDiff;
    const srm = !search || q.text.includes(search) || (q.topic||"").includes(search);
    return sm && dm && srm;
  });

  const handleSave = (entry) => {
    const subj = SUBJECTS.find(s=>s.id===entry.subjectId);
    const full = { ...entry, subject:subj?.name||"", source: entry.source||"manual" };
    if (entry.id) setQuestions(prev=>prev.map(x=>x.id===entry.id?full:x));
    else setQuestions(prev=>[{...full,id:Date.now(),source:"manual"},...prev]);
    setModal(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("এই প্রশ্নটি মুছে ফেলবেন?")) setQuestions(prev=>prev.filter(q=>q.id!==id));
  };

  return (
    <div>
      {/* Toolbar */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20,gap:12,flexWrap:"wrap"}}>
        <div style={{display:"flex",gap:8,flex:1,flexWrap:"wrap"}}>
          <input className="form-input" style={{width:200}} placeholder="🔍 প্রশ্ন বা টপিক খুঁজুন..." value={search} onChange={e=>setSearch(e.target.value)}/>
          <select className="form-select bn" style={{width:170}} value={filterSubject} onChange={e=>setFilterSubject(e.target.value)}>
            <option value="all">সব বিষয়</option>
            {SUBJECTS.map(s=><option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
          </select>
          <select className="form-select bn" style={{width:130}} value={filterDiff} onChange={e=>setFilterDiff(e.target.value)}>
            <option value="all">সব কঠিনতা</option>
            <option value="easy">সহজ</option>
            <option value="medium">মাঝারি</option>
            <option value="hard">কঠিন</option>
          </select>
        </div>
        <button className="btn btn-primary bn" onClick={()=>setModal({mode:"add"})}>+ নতুন প্রশ্ন লিখুন</button>
      </div>

      {/* Stats row */}
      <div style={{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap"}}>
        {[
          {label:"মোট প্রশ্ন",val:questions.length,color:"#6366f1"},
          {label:"ম্যানুয়াল",val:questions.filter(q=>q.source==="manual").length,color:"#10b981"},
          {label:"AI তৈরি",val:questions.filter(q=>q.source==="ai").length,color:"#8b5cf6"},
          {label:"ফিল্টার ফলাফল",val:filtered.length,color:"#f59e0b"},
        ].map((s,i)=>(
          <div key={i} style={{background:"#fff",borderRadius:12,padding:"10px 16px",border:"1px solid #e2e8f0",display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:20,fontWeight:800,color:s.color}}>{s.val}</span>
            <span style={{fontSize:11,color:"#94a3b8",lineHeight:1.3}} className="bn">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="card">
        {filtered.length===0
          ? <div className="empty"><div className="empty-icon">🗃️</div><div className="empty-text bn">কোনো প্রশ্ন পাওয়া যায়নি</div></div>
          : <div className="table-wrap">
              <table>
                <thead><tr>
                  <th style={{width:36}}>#</th>
                  <th>প্রশ্ন</th>
                  <th style={{width:150}}>বিষয়</th>
                  <th style={{width:110}}>টপিক</th>
                  <th style={{width:90}}>কঠিনতা</th>
                  <th style={{width:100}}>সোর্স</th>
                  <th style={{width:100}}>অ্যাকশন</th>
                </tr></thead>
                <tbody>
                  {filtered.map((q,i)=>{
                    const subj=SUBJECTS.find(s=>s.id===q.subjectId);
                    return (
                      <tr key={q.id}>
                        <td style={{color:"#94a3b8",fontWeight:600}}>{i+1}</td>
                        <td className="bn" style={{maxWidth:280,lineHeight:1.5,fontSize:13}}>{q.text}</td>
                        <td>
                          {subj
                            ? <span style={{display:"inline-flex",alignItems:"center",gap:4,background:subj.color+"15",color:subj.color,padding:"3px 10px",borderRadius:100,fontSize:11,fontWeight:600}}>
                                {subj.icon} <span className="bn">{subj.name}</span>
                              </span>
                            : <span className="badge badge-gray bn">{q.subject}</span>}
                        </td>
                        <td className="bn" style={{fontSize:12,color:"#64748b"}}>{q.topic||"—"}</td>
                        <td><span className={`badge ${q.difficulty==="easy"?"badge-green":q.difficulty==="medium"?"badge-yellow":"badge-red"}`}>{q.difficulty==="easy"?"সহজ":q.difficulty==="medium"?"মাঝারি":"কঠিন"}</span></td>
                        <td><span className={`badge ${q.source==="ai"?"badge-purple":"badge-gray"}`}>{q.source==="ai"?"🤖 AI":"✍️ ম্যানুয়াল"}</span></td>
                        <td>
                          <div style={{display:"flex",gap:6}}>
                            <button className="btn btn-outline btn-sm" title="এডিট" onClick={()=>setModal({mode:"edit",q})}>✏️</button>
                            <button className="btn btn-danger btn-sm" title="মুছুন" onClick={()=>handleDelete(q.id)}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
        }
      </div>

      {modal && <QuestionFormModal mode={modal.mode} initial={modal.q} onSave={handleSave} onClose={()=>setModal(null)}/>}
    </div>
  );
}

function AIGenerate() {
  const [subject, setSubject] = useState("");
  const [count, setCount] = useState(10);
  const [syllabus, setSyllabus] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState([]);
  const [error, setError] = useState("");

  const generate = async () => {
    if (!subject||!syllabus){setError("বিষয় ও সিলেবাস দিন।");return;}
    setError("");setLoading(true);setGenerated([]);
    const subj=SUBJECTS.find(s=>s.id===subject);
    const prompt=`তুমি বাংলাদেশের BCS পরীক্ষার প্রশ্নপ্রণেতা। "${subj?.name}" বিষয়ে এই সিলেবাস অনুযায়ী ${count}টি MCQ তৈরি করো: ${syllabus}\nশুধুমাত্র JSON: {"questions":[{"text":"","options":["","","",""],"correct":0,"difficulty":"easy","topic":""}]}`;
    try {
      const res=await fetch("/api/ai-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })});
      const data=await res.json();
      const text=data.content?.map(b=>b.text||"").join("")||"";
      const parsed=JSON.parse(text.replace(/```json|```/g,"").trim());
      setGenerated(parsed.questions||[]);
    }catch{setError("প্রশ্ন তৈরি ব্যর্থ হয়েছে।");}
    setLoading(false);
  };

  return (
    <div className="grid-2" style={{ alignItems:"start" }}>
      <div className="card">
        <div className="card-header"><div className="card-title bn">🤖 AI দিয়ে প্রশ্ন তৈরি</div></div>
        <div className="card-body">
          <div className="form-group"><label className="form-label bn">বিষয়</label>
            <select className="form-select bn" value={subject} onChange={e=>setSubject(e.target.value)}>
              <option value="">বেছে নিন</option>
              {SUBJECTS.map(s=><option key={s.id} value={s.id}>{s.icon} {s.name}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label bn">প্রশ্নসংখ্যা</label>
            <select className="form-select" value={count} onChange={e=>setCount(parseInt(e.target.value))}>
              {[5,10,15,20].map(n=><option key={n}>{n}</option>)}
            </select>
          </div>
          <div className="form-group"><label className="form-label bn">সিলেবাস / টপিক</label>
            <textarea className="form-textarea bn" rows={4} placeholder="যেমন: সন্ধি, কারক, সমাস..." value={syllabus} onChange={e=>setSyllabus(e.target.value)}/>
          </div>
          {error&&<div style={{ color:"#ef4444",fontSize:13,marginBottom:12 }} className="bn">{error}</div>}
          <button className="btn btn-primary bn" style={{ width:"100%" }} onClick={generate} disabled={loading}>
            {loading?<><div className="ai-spinner"/>তৈরি হচ্ছে...</>:"🚀 প্রশ্ন তৈরি করুন"}
          </button>
        </div>
      </div>
      <div className="card">
        <div className="card-header">
          <div className="card-title bn">তৈরি হওয়া প্রশ্ন</div>
          {generated.length>0&&<button className="btn btn-green btn-sm bn">✅ সব সেভ ({generated.length}টি)</button>}
        </div>
        <div className="card-body">
          {generated.length===0?<div className="empty"><div className="empty-icon">🤖</div><div className="empty-text bn">বাম দিক থেকে তৈরি করুন</div></div>
          :generated.map((q,i)=>(
            <div key={i} style={{ borderBottom:"1px solid #f1f5f9",paddingBottom:14,marginBottom:14 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <span style={{ fontSize:12,fontWeight:700,color:"#6366f1" }} className="bn">প্রশ্ন {i+1} · {q.topic}</span>
                <span className={`badge ${q.difficulty==="easy"?"badge-green":q.difficulty==="medium"?"badge-yellow":"badge-red"}`} style={{ fontSize:10 }}>{q.difficulty==="easy"?"সহজ":q.difficulty==="medium"?"মাঝারি":"কঠিন"}</span>
              </div>
              <div style={{ fontSize:13,fontWeight:500,marginBottom:8,lineHeight:1.6 }} className="bn">{q.text}</div>
              {q.options.map((opt,j)=><div key={j} style={{ fontSize:12,padding:"3px 0",color:j===q.correct?"#059669":"#64748b",fontWeight:j===q.correct?600:400 }} className="bn">{["ক","খ","গ","ঘ"][j]}. {opt} {j===q.correct?"✓":""}</div>)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Students() {
  return (
    <div className="card">
      <div className="card-header"><div className="card-title bn">পরীক্ষার্থীদের তালিকা</div><input className="form-input" style={{ width:200 }} placeholder="🔍 খুঁজুন..."/></div>
      <div className="table-wrap"><table>
        <thead><tr><th>#</th><th>নাম</th><th>ফোন</th><th>সাবস্ক্রিপশন</th><th>পরীক্ষা</th><th>গড়</th><th></th></tr></thead>
        <tbody>{MOCK_STUDENTS.map((s,i)=>(
          <tr key={s.id}>
            <td style={{ color:"#94a3b8" }}>{i+1}</td>
            <td><div style={{ fontWeight:600 }} className="bn">{s.name}</div><div style={{ fontSize:11,color:"#94a3b8" }}>{s.email}</div></td>
            <td style={{ fontSize:12 }}>{s.phone}</td>
            <td><span className={`badge ${s.subscription==="active"?"badge-green":s.subscription==="expired"?"badge-red":"badge-gray"}`}><span className={`dot dot-${s.subscription==="active"?"green":s.subscription==="expired"?"red":"gray"}`}/>{s.subscription==="active"?"সক্রিয়":s.subscription==="expired"?"মেয়াদ শেষ":"নিষ্ক্রিয়"}</span></td>
            <td style={{ fontWeight:600,textAlign:"center" }}>{s.exams}</td>
            <td style={{ fontWeight:700,color:"#6366f1" }}>{s.avg>0?`${s.avg}%`:"—"}</td>
            <td><button className="btn btn-outline btn-sm bn">বিস্তারিত</button></td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );
}

function Results() {
  return (
    <div className="card">
      <div className="card-header"><div className="card-title bn">পরীক্ষার ফলাফল</div></div>
      <div className="table-wrap"><table>
        <thead><tr><th>র‍্যাংক</th><th>পরীক্ষার্থী</th><th>স্কোর</th><th>সময়</th><th>তারিখ</th></tr></thead>
        <tbody>{MOCK_RESULTS.map(r=>(
          <tr key={r.id}>
            <td><span className={`badge ${r.rank===1?"badge-yellow":r.rank===2?"badge-gray":"badge-blue"}`}>#{r.rank}</span></td>
            <td className="bn" style={{ fontWeight:600 }}>{r.student}</td>
            <td><span style={{ fontWeight:800,fontSize:16,color:"#6366f1" }}>{r.score}</span><span style={{ color:"#94a3b8",fontSize:12 }}>/{r.total}</span></td>
            <td style={{ fontSize:12 }} className="bn">{r.time}</td>
            <td style={{ fontSize:12 }}>{r.date}</td>
          </tr>
        ))}</tbody>
      </table></div>
    </div>
  );
}

function Subscriptions() {
  return (
    <div>
      <div className="stats-grid" style={{ gridTemplateColumns:"repeat(3,1fr)",marginBottom:20 }}>
        {[{n:"মাসিক",p:199,c:520,r:103480},{n:"৩ মাসিক",p:499,c:210,r:104790},{n:"বার্ষিক",p:1499,c:84,r:125916}].map((p,i)=>(
          <div key={i} className="stat-card">
            <div className="stat-icon">{["📅","📆","🗓️"][i]}</div>
            <div className="stat-val">৳{p.r.toLocaleString()}</div>
            <div className="stat-lbl bn">{p.n} ({p.c} জন)</div>
          </div>
        ))}
      </div>
      <div className="card">
        <div className="card-header"><div className="card-title bn">সাবস্ক্রিপশন ইতিহাস</div></div>
        <div className="table-wrap"><table>
          <thead><tr><th>পরীক্ষার্থী</th><th>প্ল্যান</th><th>পরিমাণ</th><th>মেয়াদ</th><th>স্ট্যাটাস</th></tr></thead>
          <tbody>{MOCK_STUDENTS.filter(s=>s.plan).map((s,i)=>(
            <tr key={i}>
              <td className="bn" style={{ fontWeight:600 }}>{s.name}</td>
              <td><span className="badge badge-blue bn">{s.plan==="monthly"?"মাসিক":s.plan==="quarterly"?"৩ মাস":"বার্ষিক"}</span></td>
              <td style={{ fontWeight:700 }}>৳{s.plan==="monthly"?199:s.plan==="quarterly"?499:1499}</td>
              <td style={{ fontSize:12 }}>{s.expires}</td>
              <td><span className={`badge ${s.subscription==="active"?"badge-green":"badge-red"}`}>{s.subscription==="active"?"✅ সক্রিয়":"❌ মেয়াদ শেষ"}</span></td>
            </tr>
          ))}</tbody>
        </table></div>
      </div>
    </div>
  );
}

// ============================================================
// MONTHLY EXAM MANAGER (সাম্প্রতিক পরীক্ষা)
// ============================================================
const BN_MONTHS = [
  "জানুয়ারি","ফেব্রুয়ারি","মার্চ","এপ্রিল","মে","জুন",
  "জুলাই","আগস্ট","সেপ্টেম্বর","অক্টোবর","নভেম্বর","ডিসেম্বর"
];
const EN_MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];
const CURRENT_YEAR = 2026;
const YEARS = [2024, 2025, 2026];

const MONTHLY_EXAM_SUBJECTS = [
  { id:"s1",  name:"বাংলা গ্রামার",             icon:"📝", color:"#f59e0b" },
  { id:"s2",  name:"ইংরেজি গ্রামার",             icon:"🔤", color:"#3b82f6" },
  { id:"s3",  name:"ভকেবলারি",                   icon:"📚", color:"#8b5cf6" },
  { id:"s4",  name:"গণিত",                        icon:"🔢", color:"#10b981" },
  { id:"s5a", name:"বাংলাদেশ বিষয়াবলী",         icon:"🇧🇩", color:"#f97316" },
  { id:"s5b", name:"আন্তর্জাতিক বিষয়াবলী",      icon:"🌍", color:"#0ea5e9" },
  { id:"s6",  name:"কম্পিউটার ও তথ্য প্রযুক্তি", icon:"💻", color:"#06b6d4" },
  { id:"s7",  name:"বাংলা সাহিত্য",               icon:"📖", color:"#ec4899" },
  { id:"s8",  name:"ভূগোল",                       icon:"🗺️", color:"#84cc16" },
  { id:"s9",  name:"নৈতিকতা ও সুশাসন",           icon:"⚖️", color:"#a855f7" },
  { id:"s10", name:"বিজ্ঞান",                     icon:"🔬", color:"#14b8a6" },
];

const INITIAL_MONTHLY_EXAMS = [
  {
    id:"me_001",
    month:3, year:2026, monthName:"মার্চ ২০২৬",
    title:"সাম্প্রতিক — মার্চ ২০২৬ পরীক্ষা",
    status:"published",
    duration:90,
    totalQ:55,
    participants:421,
    createdAt:"২ এপ্রিল ২০২৬",
    sections:[
      { subjectId:"s1",  topics:"মার্চ ২০২৬ সালের বাংলা সংক্রান্ত সাম্প্রতিক ঘটনা", qCount:10 },
      { subjectId:"s5a", topics:"বাংলাদেশের মার্চের সাম্প্রতিক রাজনৈতিক ও অর্থনৈতিক ঘটনা", qCount:15 },
      { subjectId:"s5b", topics:"মার্চ ২০২৬ আন্তর্জাতিক সংবাদ ও ঘটনাবলী", qCount:15 },
      { subjectId:"s6",  topics:"প্রযুক্তি জগতের মার্চের আপডেট", qCount:10 },
      { subjectId:"s10", topics:"বিজ্ঞান ও পরিবেশের সাম্প্রতিক সংবাদ", qCount:5 },
    ],
  },
  {
    id:"me_002",
    month:2, year:2026, monthName:"ফেব্রুয়ারি ২০২৬",
    title:"সাম্প্রতিক — ফেব্রুয়ারি ২০২৬ পরীক্ষা",
    status:"published",
    duration:90,
    totalQ:50,
    participants:389,
    createdAt:"৩ মার্চ ২০২৬",
    sections:[
      { subjectId:"s5a", topics:"ফেব্রুয়ারি মাসের বাংলাদেশ বিষয়াবলী", qCount:20 },
      { subjectId:"s5b", topics:"ফেব্রুয়ারির আন্তর্জাতিক ঘটনাবলী", qCount:20 },
      { subjectId:"s6",  topics:"ফেব্রুয়ারির তথ্যপ্রযুক্তি আপডেট", qCount:10 },
    ],
  },
];

function MonthlyExamManager() {
  const [tab, setTab] = useState("create"); // create | list
  const [exams, setExams] = useState(INITIAL_MONTHLY_EXAMS);

  // Create form state
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth()); // 0-based
  const [selectedYear, setSelectedYear] = useState(CURRENT_YEAR);
  const [duration, setDuration] = useState(90);
  const [sections, setSections] = useState(
    MONTHLY_EXAM_SUBJECTS.slice(0, 5).map(s => ({ subjectId:s.id, topics:"", qCount:10, included:s.id==="s5a"||s.id==="s5b"||s.id==="s5" }))
  );
  const [note, setNote] = useState("");
  const [aiLoading, setAiLoading] = useState(null); // subjectId being AI-suggested
  const [error, setError] = useState("");

  const examTitle = `সাম্প্রতিক — ${BN_MONTHS[selectedMonth]} ${selectedYear} পরীক্ষা`;
  const includedSections = sections.filter(s => s.included);
  const totalQ = includedSections.reduce((a, s) => a + s.qCount, 0);

  const toggleSection = (subjectId) => {
    setSections(prev => prev.map(s =>
      s.subjectId === subjectId ? { ...s, included: !s.included } : s
    ));
  };

  const updateSection = (subjectId, field, value) => {
    setSections(prev => prev.map(s =>
      s.subjectId === subjectId ? { ...s, [field]: field==="qCount" ? parseInt(value) : value } : s
    ));
  };

  // AI দিয়ে সাম্প্রতিক টপিক সাজেস্ট করুন
  const suggestTopics = async (subjectId) => {
    const subj = MONTHLY_EXAM_SUBJECTS.find(s => s.id === subjectId);
    setAiLoading(subjectId);
    try {
      const res = await fetch("/api/ai-generate-raw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 300,
          messages: [{
            role: "user",
            content: `${BN_MONTHS[selectedMonth]} ${selectedYear} মাসে "${subj?.name}" বিষয়ে BCS ও ব্যাংক জব পরীক্ষার জন্য প্রাসঙ্গিক সাম্প্রতিক ঘটনা ও টপিকগুলো কমা দিয়ে বাংলায় ১ লাইনে লিখো। শুধু টপিক, আর কিছু নয়।`
          }]
        })
      });
      const data = await res.json();
      const suggested = data.content?.map(b => b.text || "").join("") || "";
      updateSection(subjectId, "topics", suggested.trim());
    } catch (e) {
      console.error(e);
    }
    setAiLoading(null);
  };

  const handlePublish = (isDraft) => {
    if (includedSections.length === 0) { setError("অন্তত একটি বিষয় অন্তর্ভুক্ত করুন।"); return; }
    const already = exams.find(e => e.month === selectedMonth && e.year === selectedYear);
    if (already) { setError(`${BN_MONTHS[selectedMonth]} ${selectedYear} এর পরীক্ষা ইতোমধ্যে তৈরি হয়েছে।`); return; }
    setError("");
    const newExam = {
      id: `me_${Date.now()}`,
      month: selectedMonth,
      year: selectedYear,
      monthName: `${BN_MONTHS[selectedMonth]} ${selectedYear}`,
      title: examTitle,
      status: isDraft ? "draft" : "published",
      duration,
      totalQ,
      participants: 0,
      createdAt: new Date().toLocaleDateString("bn-BD"),
      sections: includedSections,
    };
    setExams(prev => [newExam, ...prev]);
    setTab("list");
  };

  return (
    <div>
      {/* Hero */}
      <div className="me-hero">
        <div className="me-hero-eyebrow">Monthly Current Affairs</div>
        <div className="me-hero-title bn">সাম্প্রতিক মাসিক পরীক্ষা</div>
        <div className="me-hero-sub bn">
          প্রতি মাসের সাম্প্রতিক ঘটনার উপর বিশেষ পরীক্ষা তৈরি করুন
        </div>
      </div>

      {/* Tabs */}
      <div className="me-tabs">
        <button className={`me-tab ${tab==="create"?"active":""} bn`} onClick={() => setTab("create")}>
          ➕ নতুন মাসিক পরীক্ষা তৈরি
        </button>
        <button className={`me-tab ${tab==="list"?"active":""} bn`} onClick={() => setTab("list")}>
          📋 পরীক্ষার তালিকা ({exams.length})
        </button>
      </div>

      {/* ── CREATE TAB ── */}
      {tab === "create" && (
        <div>
          {/* Month + Year Selector */}
          <div className="me-month-selector">
            <div className="me-month-label bn">মাস বেছে নিন:</div>
            <div className="me-month-chips">
              {BN_MONTHS.map((m, i) => (
                <button key={i}
                  className={`me-month-chip ${selectedMonth===i?"active":""}`}
                  onClick={() => setSelectedMonth(i)}>
                  {m}
                </button>
              ))}
            </div>
            <select className="me-year-select" value={selectedYear}
              onChange={e => setSelectedYear(parseInt(e.target.value))}>
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>

          {/* Live title preview */}
          <div className="me-exam-title-preview">
            <span style={{ fontSize:20 }}>🗓️</span>
            <div>
              <div style={{ fontSize:11, opacity:0.6, marginBottom:2 }}>পরীক্ষার শিরোনাম হবে:</div>
              <div className="bn">{examTitle}</div>
            </div>
            <div style={{ marginLeft:"auto", display:"flex", gap:16, fontSize:12, opacity:0.7 }}>
              <span className="bn">⏱ {duration} মিনিট</span>
              <span className="bn">❓ {totalQ}টি প্রশ্ন</span>
            </div>
          </div>

          {/* Duration */}
          <div className="card" style={{ marginBottom:16 }}>
            <div className="card-header">
              <div className="card-title bn">সময়সীমা ও কনফিগ</div>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label bn">সময়সীমা (মিনিট)</label>
                  <select className="form-select" value={duration}
                    onChange={e => setDuration(parseInt(e.target.value))}>
                    {[30,45,60,75,90,120].map(d => (
                      <option key={d} value={d}>{d} মিনিট</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label bn">মোট প্রশ্ন (অন্তর্ভুক্ত বিষয় অনুযায়ী)</label>
                  <div style={{ padding:"10px 14px", background:"#f8fafc", borderRadius:10, border:"1px solid #e2e8f0", fontSize:16, fontWeight:800, color:"#6366f1" }}>
                    {totalQ}টি প্রশ্ন
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Subject sections */}
          <div className="card" style={{ marginBottom:16 }}>
            <div className="card-header">
              <div className="card-title bn">বিষয় ও সাম্প্রতিক টপিক নির্ধারণ</div>
              <div style={{ fontSize:12, color:"#94a3b8" }} className="bn">
                অন্তর্ভুক্ত করতে বিষয়ের বাম পাশের চেকবক্সে ক্লিক করুন
              </div>
            </div>
            <div className="card-body">
              {MONTHLY_EXAM_SUBJECTS.map(subj => {
                const sec = sections.find(s => s.subjectId === subj.id) ||
                  { subjectId:subj.id, topics:"", qCount:10, included:false };
                const isIncluded = sec.included;

                return (
                  <div key={subj.id} className="me-section-card"
                    style={{
                      borderColor: isIncluded ? subj.color+"40" : "#e2e8f0",
                      background: isIncluded ? subj.color+"06" : "#f8fafc",
                      borderLeftColor: isIncluded ? subj.color : "#e2e8f0",
                      borderLeftWidth: 4,
                      opacity: isIncluded ? 1 : 0.65,
                    }}>
                    <div className="me-section-head">
                      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                        {/* Toggle checkbox */}
                        <div
                          style={{
                            width:22, height:22, borderRadius:6,
                            border: `2px solid ${isIncluded ? subj.color : "#cbd5e1"}`,
                            background: isIncluded ? subj.color : "#fff",
                            display:"flex", alignItems:"center", justifyContent:"center",
                            cursor:"pointer", flexShrink:0, transition:"all 0.15s",
                          }}
                          onClick={() => toggleSection(subj.id)}
                        >
                          {isIncluded && <span style={{ color:"#fff", fontSize:13, fontWeight:900 }}>✓</span>}
                        </div>
                        <div className="me-section-name" style={{ color: isIncluded ? subj.color : "#64748b" }}>
                          <span style={{ fontSize:18 }}>{subj.icon}</span>
                          <span className="bn">{subj.name}</span>
                        </div>
                      </div>
                      {isIncluded && (
                        <div className="me-qcount-wrap">
                          <span style={{ fontSize:12, color:"#64748b" }} className="bn">প্রশ্ন:</span>
                          <select className="syl-qcount-sel" value={sec.qCount}
                            onChange={e => updateSection(subj.id, "qCount", e.target.value)}>
                            {[5,10,15,20,25,30].map(n =>
                              <option key={n} value={n}>{n}টি</option>
                            )}
                          </select>
                        </div>
                      )}
                    </div>

                    {isIncluded && (
                      <>
                        <textarea
                          className="me-topic-ta"
                          placeholder={`${BN_MONTHS[selectedMonth]} ${selectedYear} মাসে ${subj.name} সংক্রান্ত সাম্প্রতিক টপিক লিখুন... (কমা দিয়ে আলাদা করুন)`}
                          value={sec.topics}
                          onChange={e => updateSection(subj.id, "topics", e.target.value)}
                        />
                        <div style={{ display:"flex", justifyContent:"flex-end", marginTop:6 }}>
                          <button
                            className="btn btn-outline btn-sm bn"
                            style={{ fontSize:11, gap:5 }}
                            onClick={() => suggestTopics(subj.id)}
                            disabled={aiLoading === subj.id}>
                            {aiLoading === subj.id
                              ? <><div className="ai-spinner"/>AI ভাবছে...</>
                              : "🤖 AI দিয়ে টপিক সাজেস্ট করুন"}
                          </button>
                        </div>
                        {aiLoading === subj.id && (
                          <div className="me-ai-suggest">
                            <div className="me-ai-spinner"/>
                            <span className="bn">AI {BN_MONTHS[selectedMonth]} মাসের সাম্প্রতিক টপিক খুঁজছে...</span>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Note */}
          <div className="card" style={{ marginBottom:20 }}>
            <div className="card-header">
              <div className="card-title bn">💬 পরীক্ষার্থীদের বিশেষ বার্তা (ঐচ্ছিক)</div>
            </div>
            <div className="card-body">
              <textarea className="form-textarea bn" rows={3}
                placeholder={`যেমন: ${BN_MONTHS[selectedMonth]} মাসের সাম্প্রতিক ঘটনাবলী মনোযোগ দিয়ে পড়ুন...`}
                value={note}
                onChange={e => setNote(e.target.value)} />
            </div>
          </div>

          {error && (
            <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, padding:"12px 16px", marginBottom:16, color:"#ef4444", fontSize:13 }} className="bn">
              ⚠️ {error}
            </div>
          )}

          <div style={{ display:"flex", gap:12, justifyContent:"flex-end" }}>
            <button className="btn btn-outline bn" onClick={() => setTab("list")}>বাতিল</button>
            <button className="btn btn-yellow bn" onClick={() => handlePublish(true)}>💾 ড্রাফট সেভ</button>
            <button className="btn btn-primary bn" onClick={() => handlePublish(false)}>
              📢 প্রকাশ করুন
            </button>
          </div>
        </div>
      )}

      {/* ── LIST TAB ── */}
      {tab === "list" && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <div style={{ fontSize:13, color:"#64748b" }} className="bn">
              মোট {exams.length}টি মাসিক পরীক্ষা
            </div>
            <button className="btn btn-primary bn" onClick={() => setTab("create")}>
              + নতুন মাসিক পরীক্ষা
            </button>
          </div>

          {/* Stats */}
          <div className="stats-grid" style={{ gridTemplateColumns:"repeat(3,1fr)", marginBottom:24 }}>
            {[
              { label:"প্রকাশিত", val:exams.filter(e=>e.status==="published").length, icon:"✅", color:"#10b981" },
              { label:"ড্রাফট", val:exams.filter(e=>e.status==="draft").length, icon:"📝", color:"#f59e0b" },
              { label:"মোট অংশগ্রহণ", val:exams.reduce((a,e)=>a+e.participants,0).toLocaleString(), icon:"👥", color:"#6366f1" },
            ].map((s,i) => (
              <div key={i} className="stat-card">
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-val" style={{ color:s.color }}>{s.val}</div>
                <div className="stat-lbl bn">{s.label}</div>
              </div>
            ))}
          </div>

          {exams.length === 0 ? (
            <div className="empty"><div className="empty-icon">🗓️</div><div className="empty-text bn">এখনো কোনো মাসিক পরীক্ষা নেই</div></div>
          ) : exams.map(exam => (
            <div key={exam.id} className="me-exam-list-item">
              <div className="me-exam-list-head">
                <div style={{ flex:1 }}>
                  <div className="me-exam-list-badges">
                    <span className={`badge ${exam.status==="published"?"badge-green":"badge-yellow"}`}>
                      {exam.status==="published"?"✅ প্রকাশিত":"📝 ড্রাফট"}
                    </span>
                    <span className="badge badge-blue bn">🗓️ {exam.monthName}</span>
                    <span className="badge badge-gray bn">❓ {exam.totalQ}টি প্রশ্ন</span>
                    <span className="badge badge-gray bn">⏱ {exam.duration} মিনিট</span>
                    {exam.participants > 0 && (
                      <span className="badge badge-purple bn">👥 {exam.participants} জন</span>
                    )}
                  </div>
                  <div className="me-exam-list-title bn">{exam.title}</div>

                  {/* Included subjects */}
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:6 }}>
                    {exam.sections.map(sec => {
                      const subj = MONTHLY_EXAM_SUBJECTS.find(s => s.id === sec.subjectId);
                      if (!subj) return null;
                      return (
                        <span key={sec.subjectId} className="me-stat-pill"
                          style={{ background:subj.color+"12", color:subj.color, border:`1px solid ${subj.color}25` }}>
                          {subj.icon}
                          <span className="bn">{subj.name.split(" ")[0]}</span>
                          <span style={{ background:subj.color, color:"#fff", borderRadius:100, padding:"0 5px", fontSize:10 }}>{sec.qCount}টি</span>
                        </span>
                      );
                    })}
                  </div>
                  <div style={{ fontSize:11, color:"#94a3b8" }} className="bn">তৈরি: {exam.createdAt}</div>
                </div>
                <div className="me-exam-list-actions">
                  <button className="btn btn-outline btn-sm bn">✏️ এডিট</button>
                  <button
                    className={`btn btn-sm bn ${exam.status==="published"?"btn-danger":"btn-green"}`}
                    onClick={() => setExams(prev => prev.map(e =>
                      e.id===exam.id ? {...e, status:e.status==="published"?"draft":"published"} : e
                    ))}>
                    {exam.status==="published" ? "আনপাবলিশ" : "📢 প্রকাশ করুন"}
                  </button>
                  <button className="btn btn-danger btn-sm bn"
                    onClick={() => { if(window.confirm("মুছে ফেলবেন?")) setExams(prev=>prev.filter(e=>e.id!==exam.id)); }}>
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


// ============================================================
// READING MATERIAL
// ============================================================
const SUBJECTS_FOR_RM = [
  { id:"all",  name:"সব বিষয়",  icon:"📚", color:"#6366f1", bg:"#eff6ff" },
  { id:"s1",   name:"বাংলা গ্রামার", icon:"📝", color:"#f59e0b", bg:"#fffbeb" },
  { id:"s2",   name:"ইংরেজি গ্রামার", icon:"🔤", color:"#3b82f6", bg:"#eff6ff" },
  { id:"s3",   name:"ভকেবলারি", icon:"📚", color:"#8b5cf6", bg:"#faf5ff" },
  { id:"s4",   name:"গণিত", icon:"🔢", color:"#10b981", bg:"#ecfdf5" },
  { id:"s5a",  name:"বাংলাদেশ বিষয়াবলী", icon:"🇧🇩", color:"#f97316", bg:"#fff7ed" },
  { id:"s5b",  name:"আন্তর্জাতিক বিষয়াবলী", icon:"🌍", color:"#0ea5e9", bg:"#f0f9ff" },
  { id:"s6",   name:"কম্পিউটার ও তথ্য প্রযুক্তি", icon:"💻", color:"#06b6d4", bg:"#ecfeff" },
  { id:"s7",   name:"বাংলা সাহিত্য", icon:"📖", color:"#ec4899", bg:"#fdf2f8" },
  { id:"s8",   name:"ভূগোল", icon:"🗺️", color:"#84cc16", bg:"#f7fee7" },
  { id:"s9",   name:"নৈতিকতা ও সুশাসন", icon:"⚖️", color:"#a855f7", bg:"#faf5ff" },
  { id:"s10",  name:"বিজ্ঞান", icon:"🔬", color:"#14b8a6", bg:"#f0fdfa" },
];

const COVER_COLORS = [
  { bg:"#eff6ff", icon:"📘" }, { bg:"#faf5ff", icon:"📕" }, { bg:"#ecfdf5", icon:"📗" },
  { bg:"#fffbeb", icon:"📙" }, { bg:"#fdf2f8", icon:"📓" }, { bg:"#f0fdfa", icon:"📒" },
];

const INITIAL_MATERIALS = [
  {
    id:"rm1", title:"বাংলা গ্রামার সমগ্র", desc:"সন্ধি, সমাস, কারক, বিভক্তি, বাগধারা — সম্পূর্ণ গাইড",
    subjectId:"s1", fileName:"bangla_grammar.pdf", fileSize:"2.4 MB",
    pages:48, uploadedAt:"২২ এপ্রিল ২০২৬", visible:true, downloads:127,
    cover:{ bg:"#fef9c3", icon:"📝" },
  },
  {
    id:"rm2", title:"English Grammar Complete Guide", desc:"Tense, Voice, Narration, Articles, Prepositions with examples",
    subjectId:"s2", fileName:"english_grammar.pdf", fileSize:"3.1 MB",
    pages:64, uploadedAt:"২০ এপ্রিল ২০২৬", visible:true, downloads:213,
    cover:{ bg:"#dbeafe", icon:"🔤" },
  },
  {
    id:"rm3", title:"গণিত শর্টকাট টেকনিক", desc:"BCS ও ব্যাংক জবের জন্য গণিতের দ্রুত সমাধানের পদ্ধতি",
    subjectId:"s4", fileName:"math_shortcuts.pdf", fileSize:"1.8 MB",
    pages:36, uploadedAt:"১৮ এপ্রিল ২০২৬", visible:false, downloads:89,
    cover:{ bg:"#dcfce7", icon:"🔢" },
  },
];

function AddMaterialModal({ onClose, onAdd }) {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [form, setForm] = useState({ title:"", desc:"", subjectId:"", visible:true });
  const [error, setError] = useState("");
  const fileRef = useState(null);

  const handleFile = (f) => {
    if (f && f.type === "application/pdf") setFile(f);
    else setError("শুধুমাত্র PDF ফাইল আপলোড করুন।");
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  };

  const handleSave = () => {
    if (!form.title.trim()) { setError("শিরোনাম দিন।"); return; }
    if (!form.subjectId)    { setError("বিষয় বেছে নিন।"); return; }
    if (!file)              { setError("PDF ফাইল আপলোড করুন।"); return; }
    setError("");
    const subj = SUBJECTS_FOR_RM.find(s => s.id === form.subjectId);
    const coverIdx = Math.floor(Math.random() * COVER_COLORS.length);
    onAdd({
      id: `rm_${Date.now()}`,
      title: form.title,
      desc: form.desc,
      subjectId: form.subjectId,
      fileName: file.name,
      fileSize: (file.size / (1024*1024)).toFixed(1) + " MB",
      pages: Math.floor(Math.random() * 80) + 10,
      uploadedAt: new Date().toLocaleDateString("bn-BD"),
      visible: form.visible,
      downloads: 0,
      cover: COVER_COLORS[coverIdx],
      fileUrl: URL.createObjectURL(file),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal" style={{ maxWidth:560 }}>
        <div className="modal-header">
          <div className="modal-title bn">নতুন Study Material আপলোড করুন</div>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="rm-add-modal-body">

          {/* Drop zone */}
          {!file ? (
            <div
              className={`rm-dropzone ${dragging?"rm-dropzone-active":""}`}
              onDragOver={e => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById("rm-file-input").click()}
            >
              <input id="rm-file-input" type="file" accept=".pdf" style={{ display:"none" }}
                onChange={e => handleFile(e.target.files[0])} />
              <div className="rm-dropzone-icon">📄</div>
              <div className="rm-dropzone-text bn">এখানে PDF ড্র্যাগ করুন</div>
              <div className="rm-dropzone-sub bn">অথবা ক্লিক করে ফাইল বেছে নিন</div>
              <button className="rm-upload-btn bn" style={{ marginTop:12 }}>PDF বেছে নিন</button>
            </div>
          ) : (
            <div className="rm-file-preview">
              <span className="rm-file-preview-icon">📄</span>
              <div style={{ flex:1 }}>
                <div className="rm-file-preview-name">{file.name}</div>
                <div className="rm-file-preview-size">{(file.size/1024/1024).toFixed(1)} MB</div>
              </div>
              <button className="rm-file-remove" onClick={() => setFile(null)}>×</button>
            </div>
          )}

          {/* Form fields */}
          <div className="form-group">
            <label className="form-label bn">শিরোনাম <span style={{color:"#ef4444"}}>*</span></label>
            <input className="form-input bn" placeholder="যেমন: বাংলা গ্রামার সমগ্র"
              value={form.title} onChange={e => setForm({...form, title:e.target.value})} />
          </div>

          <div className="form-group">
            <label className="form-label bn">সংক্ষিপ্ত বিবরণ</label>
            <textarea className="form-textarea bn" rows={2}
              placeholder="এই PDF এ কী কী আছে সংক্ষেপে লিখুন..."
              value={form.desc} onChange={e => setForm({...form, desc:e.target.value})} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label bn">বিষয় <span style={{color:"#ef4444"}}>*</span></label>
              <select className="form-select bn" value={form.subjectId}
                onChange={e => setForm({...form, subjectId:e.target.value})}>
                <option value="">— বেছে নিন —</option>
                {SUBJECTS_FOR_RM.filter(s=>s.id!=="all").map(s=>(
                  <option key={s.id} value={s.id}>{s.icon} {s.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label bn">দৃশ্যমানতা</label>
              <select className="form-select bn" value={form.visible?"1":"0"}
                onChange={e => setForm({...form, visible:e.target.value==="1"})}>
                <option value="1">✅ সবার জন্য দৃশ্যমান</option>
                <option value="0">🔒 লুকানো (ড্রাফট)</option>
              </select>
            </div>
          </div>

          {error && (
            <div style={{ background:"#fef2f2", border:"1px solid #fecaca", borderRadius:10, padding:"10px 14px", marginBottom:16, color:"#ef4444", fontSize:13 }} className="bn">
              ⚠️ {error}
            </div>
          )}

          <div style={{ display:"flex", gap:12, justifyContent:"flex-end" }}>
            <button className="btn btn-outline bn" onClick={onClose}>বাতিল</button>
            <button className="btn btn-primary bn" onClick={handleSave}>✅ আপলোড করুন</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReadingMaterial() {
  const [materials, setMaterials] = useState(INITIAL_MATERIALS);
  const [filterSubject, setFilterSubject] = useState("all");
  const [filterVisible, setFilterVisible] = useState("all");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filtered = materials.filter(m => {
    const sm = filterSubject==="all" || m.subjectId===filterSubject;
    const vm = filterVisible==="all" || (filterVisible==="visible"?m.visible:!m.visible);
    const srm = !search || m.title.includes(search) || m.desc.includes(search);
    return sm && vm && srm;
  });

  const toggleVisible = (id) => setMaterials(p => p.map(m => m.id===id ? {...m, visible:!m.visible} : m));
  const deleteMaterial = (id) => { if(window.confirm("এই material মুছে ফেলবেন?")) setMaterials(p=>p.filter(m=>m.id!==id)); };
  const handleAdd = (entry) => setMaterials(p => [entry, ...p]);

  const totalVisible = materials.filter(m=>m.visible).length;
  const totalDownloads = materials.reduce((a,m)=>a+m.downloads,0);

  return (
    <div>
      {/* Hero */}
      <div className="rm-hero">
        <div className="rm-hero-eyebrow">Content Management</div>
        <div className="rm-hero-title bn">Reading Material</div>
        <div className="rm-hero-sub bn">পরীক্ষার্থীদের জন্য PDF Study Material আপলোড ও পরিচালনা করুন</div>
        <div className="rm-stats">
          <div><div className="rm-stat-num">{materials.length}</div><div className="rm-stat-lbl bn">মোট PDF</div></div>
          <div><div className="rm-stat-num">{totalVisible}</div><div className="rm-stat-lbl bn">প্রকাশিত</div></div>
          <div><div className="rm-stat-num">{totalDownloads}</div><div className="rm-stat-lbl bn">মোট ডাউনলোড</div></div>
        </div>
      </div>

      {/* Upload zone */}
      <div className="rm-upload-zone" onClick={() => setShowModal(true)}>
        <div className="rm-upload-icon">📤</div>
        <div className="rm-upload-title bn">নতুন PDF আপলোড করুন</div>
        <div className="rm-upload-sub bn">ক্লিক করুন অথবা ফাইল এখানে ড্র্যাগ করুন</div>
        <button className="rm-upload-btn bn" onClick={e=>{e.stopPropagation();setShowModal(true);}}>
          + নতুন Material যোগ করুন
        </button>
      </div>

      {/* Filters */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:16, marginBottom:20, flexWrap:"wrap" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {/* Subject filter */}
          <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
            {SUBJECTS_FOR_RM.map(s => (
              <button key={s.id} className={`rm-filter-btn ${filterSubject===s.id?"active":""}`}
                onClick={() => setFilterSubject(s.id)}>
                {s.icon} <span className="bn">{s.id==="all"?"সব":s.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
          {/* Visibility + search */}
          <div style={{ display:"flex", gap:8 }}>
            <input className="form-input" style={{ width:220 }} placeholder="🔍 খুঁজুন..."
              value={search} onChange={e => setSearch(e.target.value)} />
            {["all","visible","hidden"].map(v => (
              <button key={v} className={`rm-filter-btn ${filterVisible===v?"active":""}`}
                onClick={() => setFilterVisible(v)}>
                <span className="bn">{v==="all"?"সব":v==="visible"?"✅ প্রকাশিত":"🔒 লুকানো"}</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ fontSize:13, color:"#64748b", paddingTop:4 }} className="bn">
          {filtered.length}টি ফলাফল
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rm-empty">
          <div className="rm-empty-icon">📭</div>
          <div style={{ fontSize:14, fontWeight:600, color:"#64748b" }} className="bn">কোনো Material পাওয়া যায়নি</div>
        </div>
      ) : (
        <div className="rm-grid">
          {filtered.map(m => {
            const subj = SUBJECTS_FOR_RM.find(s => s.id===m.subjectId);
            return (
              <div key={m.id} className="rm-card">
                {/* Cover */}
                <div className="rm-card-cover" style={{ background:m.cover.bg }}>
                  <span style={{ fontSize:52 }}>{m.cover.icon}</span>
                  <button className="rm-card-cover-del" onClick={() => deleteMaterial(m.id)} title="মুছুন">🗑️</button>
                  {!m.visible && (
                    <div style={{ position:"absolute", top:8, left:8, background:"rgba(0,0,0,0.6)", color:"#fff", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700 }}>
                      🔒 লুকানো
                    </div>
                  )}
                </div>

                <div className="rm-card-body">
                  {subj && (
                    <div className="rm-card-subject" style={{ background:subj.bg, color:subj.color }}>
                      {subj.icon} <span className="bn">{subj.name}</span>
                    </div>
                  )}
                  <div className="rm-card-title bn">{m.title}</div>
                  {m.desc && <div className="rm-card-desc bn">{m.desc}</div>}
                  <div className="rm-card-meta">
                    <span className="bn">📄 {m.pages} পৃষ্ঠা · {m.fileSize}</span>
                    <span className="bn">⬇️ {m.downloads}</span>
                  </div>
                  <div style={{ fontSize:11, color:"#94a3b8", marginBottom:10 }} className="bn">
                    আপলোড: {m.uploadedAt}
                  </div>
                  <div className="rm-card-actions">
                    <button className="rm-card-btn rm-card-btn-view bn"
                      onClick={() => m.fileUrl ? window.open(m.fileUrl,"_blank") : alert("Supabase Storage এ PDF লিংক থাকবে।")}>
                      👁️ দেখুন
                    </button>
                    <button
                      className={`rm-card-btn rm-card-btn-toggle bn ${!m.visible?"hidden":""}`}
                      onClick={() => toggleVisible(m.id)}>
                      {m.visible ? "✅ প্রকাশিত" : "🔒 লুকানো"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showModal && <AddMaterialModal onClose={() => setShowModal(false)} onAdd={handleAdd} />}
    </div>
  );
}

// QuestionFormModal is defined above QuestionBank

// ============================================================
// MAIN APP
// ============================================================
const PAGE_TITLES = {
  dashboard:"ড্যাশবোর্ড", create_exam:"নতুন পরীক্ষা তৈরি", exams_list:"পরীক্ষার তালিকা",
  question_bank:"প্রশ্নব্যাংক", ai_generate:"AI প্রশ্ন তৈরি", syllabus:"সিলেবাস ব্যবস্থাপনা",
  students:"পরীক্ষার্থী", results:"ফলাফল", leaderboard:"লিডারবোর্ড", subscriptions:"সাবস্ক্রিপশন",
  reading_material:"Reading Material",
  monthly_exam:"সাম্প্রতিক মাসিক পরীক্ষা",
};

export default function AdminPanel() {
  const [page, setPage] = useState("question_bank");

  const renderPage = () => {
    switch (page) {
      case "dashboard":     return <Dashboard />;
      case "create_exam":   return <CreateExam />;
      case "question_bank": return <QuestionBank />;
      case "ai_generate":   return <AIGenerate />;
      case "syllabus":      return <SyllabusManager />;
      case "reading_material": return <ReadingMaterial />;
      case "monthly_exam":   return <MonthlyExamManager />;
      case "students":      return <Students />;
      case "results":       return <Results />;
      case "subscriptions": return <Subscriptions />;
      case "leaderboard":
        return (
          <div className="card">
            <div className="card-header"><div className="card-title bn">🏆 লিডারবোর্ড</div></div>
            <div className="card-body">
              {[{n:"সুমাইয়া খানম",s:89,r:1},{n:"নাফিসা আক্তার",s:78.9,r:2},{n:"রাফি আহমেদ",s:72.5,r:3}].map((p,i)=>(
                <div key={i} className="leaderboard-row">
                  <div className={`rank-badge rank-${p.r}`}>{p.r}</div>
                  <div className="lb-name bn">{p.n}</div>
                  <div className="lb-score">{p.s}%</div>
                </div>
              ))}
            </div>
          </div>
        );
      default: return <div className="empty"><div className="empty-icon">🚧</div><div className="empty-text bn">শীঘ্রই আসছে</div></div>;
    }
  };

  return (
    <>
      <style>{S}</style>
      <div className="admin-wrap">
        <div className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-text">ExamPlatform</div>
            <div className="logo-sub">Admin Panel</div>
          </div>
          <div className="sidebar-nav">
            {NAV.map((section, si) => (
              <div key={si}>
                <div className="nav-section">{section.section}</div>
                {section.items.map(item => (
                  <button key={item.id} className={`nav-item ${page===item.id?"active":""}`} onClick={()=>setPage(item.id)}>
                    <span className="nav-icon">{item.icon}</span>
                    <span className="bn">{item.label}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
          <div className="sidebar-footer">
            <div className="admin-badge">
              <div className="admin-avatar">A</div>
              <div><div className="admin-name">Admin</div><div className="admin-role">Super Admin</div></div>
            </div>
          </div>
        </div>
        <div className="main-content">
          <div className="top-bar">
            <div className="page-title bn">{PAGE_TITLES[page]}</div>
            <div className="top-actions">
              <div className="notif-btn">🔔<div className="notif-dot"/></div>
              <button className="btn btn-primary bn" onClick={()=>setPage("create_exam")}>+ নতুন পরীক্ষা</button>
            </div>
          </div>
          <div className="page-body">{renderPage()}</div>
        </div>
        
      </div>
    </>
  );
}
