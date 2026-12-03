import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: '80vh',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 24px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Arial, sans-serif',
      }}
    >
      <p
        style={{
          fontSize: '120px',
          fontWeight: 700,
          color: '#1d1d1f',
          letterSpacing: '-0.01em',
          lineHeight: 1,
          margin: '0 0 8px',
        }}
      >
        404
      </p>
      <p
        style={{
          fontSize: '28px',
          fontWeight: 600,
          color: '#1d1d1f',
          margin: '0 0 32px',
          letterSpacing: '-0.003em',
        }}
      >
        Page not found.
      </p>
      <p
        style={{
          fontSize: '17px',
          color: '#6e6e73',
          margin: '0 0 32px',
          maxWidth: '400px',
          lineHeight: 1.6,
        }}
      >
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          fontSize: '17px',
          color: '#0071e3',
          textDecoration: 'none',
          fontWeight: 400,
        }}
      >
        Go to Apple.com &#8250;
      </Link>
    </main>
  );
}
