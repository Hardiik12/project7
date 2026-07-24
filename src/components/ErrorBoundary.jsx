import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('SkyPulse Application Error:', error, errorInfo);
  }

  handleReload = () => {
    try {
      localStorage.removeItem('skypulse_search_history');
    } catch {
      // ignore
    }
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      const errorMessage = this.state.error?.message || String(this.state.error || 'Unknown error');

      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          padding: '20px',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>SkyPulse 🌤️</h1>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 500, color: '#f87171' }}>Something went wrong</h2>
          
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            padding: '16px 24px',
            maxWidth: '560px',
            margin: '20px 0 25px',
            fontSize: '0.92rem',
            color: 'rgba(255, 255, 255, 0.9)',
            wordBreak: 'break-word'
          }}>
            <p style={{ margin: 0, fontWeight: 600, color: '#fca5a5' }}>
              Error: {errorMessage}
            </p>
          </div>

          <button
            onClick={this.handleReload}
            style={{
              padding: '14px 32px',
              borderRadius: '999px',
              border: 'none',
              background: '#ffffff',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}
          >
            🔄 Reset & Reload Dashboard
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
