'use client';
import dynamic from 'next/dynamic';

const AdminPanel = dynamic(() => import('../../components/AdminPanel'), {
  ssr: false,
  loading: () => (
    <div style={{
      display:'flex', alignItems:'center', justifyContent:'center',
      minHeight:'100vh', background:'#f0f2f7',
      fontFamily:'sans-serif', fontSize:14, color:'#9ca3af'
    }}>
      Admin Panel লোড হচ্ছে...
    </div>
  )
});

export default function AdminPage() {
  return <AdminPanel />;
}
