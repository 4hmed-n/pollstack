import Link from "next/link";

export default function Home() {
  return (
    <main>
      <div style={{
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        padding: '48px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
        marginBottom: '32px',
      }}>
        <h1 style={{
          fontSize: '48px',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '12px',
        }}>pollstack</h1>
        <p style={{
          fontSize: '18px',
          color: '#64748b',
          marginBottom: '32px',
        }}>Create beautiful surveys, collect responses, view results.</p>
        <nav style={{
          display: 'flex',
          gap: '16px',
          flexWrap: 'wrap',
        }}>
          <Link href="/surveys" style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '14px',
            transition: 'all 0.2s',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
          }}>View Surveys</Link>
          <Link href="/new" style={{
            background: 'white',
            color: '#667eea',
            padding: '12px 24px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 600,
            fontSize: '14px',
            border: '2px solid #667eea',
            transition: 'all 0.2s',
          }}>Create Survey</Link>
        </nav>
      </div>
      <style>{`
        a:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5) !important;
        }
      `}</style>
    </main>
  );
}
