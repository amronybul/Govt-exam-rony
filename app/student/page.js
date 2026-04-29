'use client';
import dynamic from 'next/dynamic';

const StudentApp = dynamic(() => import('../../components/StudentApp'), {
  ssr: false,
  loading: () => (
    <div style={{
      display:'flex', alignItems:'center', justifyContent:'center',
      minHeight:'100vh', background:'#f5f4f0',
      fontFamily:'sans-serif', fontSize:14, color:'#9ca3af'
    }}>
      লোড হচ্ছে...
    </div>
  )
});

export default function StudentPage() {
  return <StudentApp />;
}
