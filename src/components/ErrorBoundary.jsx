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
    console.error('SkyPulse App Error:', error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
          color: '#ffffff',
          fontFamily: '-apple-system, sans-serif',
          padding: '20px',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>SkyPulse 🌤️</h1>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 500, color: '#ef4444' }}>Something went wrong</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '480px', margin: '15px 0 25px' }}>
            An unexpected error occurred while processing weather data.
          </p>
          <button
            onClick={this.handleReload}
            style={{
              padding: '12px 28px',
              borderRadius: '999px',
              border: 'none',
              background: '#ffffff',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            🔄 Reload Dashboard
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
