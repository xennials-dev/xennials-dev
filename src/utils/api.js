/**
 * Unified API URL resolver for local development & Vercel production
 */
export const getApiUrl = (endpoint) => {
  if (process.env.REACT_APP_API_URL) {
    return `${process.env.REACT_APP_API_URL.replace(/\/$/, '')}${endpoint}`;
  }
  // In local browser dev on localhost, route to standalone backend port 5000 if not proxying
  if (
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
    window.location.port !== '5000'
  ) {
    return `http://localhost:5000${endpoint}`;
  }
  // In production (Vercel / cloud), use same-origin relative path to hit Vercel serverless /api
  return endpoint;
};
