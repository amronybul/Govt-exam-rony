# ExamAI — Deploy Guide

## ✅ Vercel এর সঠিক Settings

### Root Directory
```
(খালি রাখুন — কিছু লিখবেন না)
```

### Framework Preset
```
Next.js
```

### Build Command
```
npm run build
```

### Output Directory
```
(খালি রাখুন)
```

### Environment Variables (Vercel এ যোগ করুন)
```
ANTHROPIC_API_KEY = sk-ant-আপনার-key
```
(Supabase পরে যোগ করতে পারবেন)

---

## GitHub আপলোডের নিয়ম

এই ফাইলগুলো **সরাসরি** GitHub এ আপলোড করুন:
- app/
- components/
- database/
- .gitignore
- .env.example
- next.config.js
- package.json
- README.md

⚠️ কোনো ফোল্ডারের ভেতরে রাখবেন না।

---

## App URL সমূহ

| পেজ | URL |
|-----|-----|
| পরীক্ষার্থী | your-app.vercel.app/student |
| অ্যাডমিন | your-app.vercel.app/admin |
