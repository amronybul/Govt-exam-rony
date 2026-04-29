-- ExamAI Database Schema
-- Supabase SQL Editor এ পেস্ট করে Run দিন

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  auth_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT DEFAULT 'student' CHECK (role IN ('student','admin')),
  subscription_status TEXT DEFAULT 'inactive',
  subscription_plan TEXT,
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.exams (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  exam_date DATE NOT NULL,
  duration_minutes INT DEFAULT 60,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft','published','live','ended')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id TEXT,
  topic TEXT,
  question_text TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_answer INT NOT NULL,
  explanation TEXT,
  difficulty TEXT DEFAULT 'medium',
  source TEXT DEFAULT 'manual',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.submissions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id),
  exam_id UUID REFERENCES public.exams(id),
  answers JSONB DEFAULT '{}',
  score NUMERIC(6,2) DEFAULT 0,
  total_correct INT DEFAULT 0,
  time_taken_seconds INT,
  rank INT,
  is_completed BOOLEAN DEFAULT FALSE,
  submitted_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.reading_materials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  subject_id TEXT,
  file_url TEXT,
  file_name TEXT,
  file_size TEXT,
  is_visible BOOLEAN DEFAULT TRUE,
  downloads INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id),
  plan TEXT NOT NULL,
  amount NUMERIC(10,2),
  transaction_id TEXT,
  payment_method TEXT,
  status TEXT DEFAULT 'active',
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
