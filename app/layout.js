import './globals.css';

export const metadata = {
  title: 'ExamAI — দৈনিক পরীক্ষা',
  description: 'BCS ও ব্যাংক জব প্রস্তুতির জন্য দৈনিক MCQ পরীক্ষা',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
