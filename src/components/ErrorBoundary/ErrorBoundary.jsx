import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Xennials Error:', error, errorInfo);
    const msg = String(error?.message || '');
    const isChunkError =
      error?.name === 'ChunkLoadError' ||
      msg.includes('Loading chunk') ||
      msg.includes('Importing a module script failed') ||
      msg.includes('Failed to fetch dynamically imported module');

    if (isChunkError && !sessionStorage.getItem('xennials_chunk_reload')) {
      sessionStorage.setItem('xennials_chunk_reload', '1');
      window.location.reload();
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0f1419',
          color: '#a8b2c1',
          fontFamily: 'JetBrains Mono, monospace',
          padding: '24px',
          textAlign: 'center'
        }}>
          <div>
            <h1 style={{ color: '#4a9a8e', fontSize: '2rem', marginBottom: '16px' }}>
              {'// SYSTEM ERROR'}
            </h1>
            <p style={{ marginBottom: '24px' }}>
              Something went wrong. Please refresh the page.
            </p>
            <button
              onClick={() => {
                sessionStorage.removeItem('xennials_chunk_reload');
                window.location.reload();
              }}
              style={{
                padding: '12px 24px',
                background: '#4a9a8e',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontFamily: 'inherit'
              }}
            >
              Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
