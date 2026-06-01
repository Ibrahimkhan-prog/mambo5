import Link from 'next/link';
export default function NotFound() {
  return (
    <div style={{minHeight:'100vh',background:'linear-gradient(135deg,#1A0A00,#3D0E0E)',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',textAlign:'center',padding:20}}>
      <div style={{fontSize:80,marginBottom:20}}>🍕</div>
      <h1 style={{fontSize:48,fontWeight:800,color:'white',marginBottom:8}}>404</h1>
      <p style={{color:'rgba(255,255,255,0.7)',fontSize:18,marginBottom:28}}>Oops! This page got eaten. Let&apos;s get you back on track.</p>
      <Link href="/" style={{background:'#D4A017',color:'#1A0A00',padding:'14px 28px',borderRadius:12,fontWeight:700,textDecoration:'none',fontSize:16}}>
        Back to Home
      </Link>
    </div>
  );
}
