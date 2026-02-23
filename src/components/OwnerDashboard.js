import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const OwnerDashboard = () => {
  const { ctxLogout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // Add a dummy state to history to detect back button
    window.history.pushState(null, '', window.location.href);

    const handlePopState = () => {
      // User clicked back button, log them out
      ctxLogout();
      navigate('/', { replace: true });
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [ctxLogout, navigate]);
  const dashboardStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '70vh',
    padding: '40px 20px',
    backgroundColor: '#f5f7fa'
  };

  const containerStyle = {
    textAlign: 'center',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    padding: '40px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
    maxWidth: '600px',
    width: '100%'
  };

  const titleStyle = {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px'
  };

  const subtitleStyle = {
    fontSize: '16px',
    color: '#666',
    marginBottom: '30px'
  };

  return (
    <div style={dashboardStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Welcome to Owner Dashboard</h1>
        <p style={subtitleStyle}>Manage your projects and issues efficiently</p>
      </div>
    </div>
  );
};

export default OwnerDashboard;
