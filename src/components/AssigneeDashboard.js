import React, { useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AssigneeDashboard = () => {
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
    maxWidth: '500px',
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

  const buttonStyle = {
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-block',
    backgroundColor: '#007bff',
    color: 'white',
    transition: 'background-color 0.3s ease'
  };

  return (
    <div style={dashboardStyle}>
      <div style={containerStyle}>
        <h1 style={titleStyle}>Welcome to Assignee Dashboard</h1>
        <p style={subtitleStyle}>View and manage your assigned issues</p>

        <Link 
          to="/assignee/issues" 
          style={buttonStyle}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          📋 View My Issues
        </Link>
      </div>
    </div>
  );
};

export default AssigneeDashboard;
