import React from 'react';
import { AuthProvider } from './context/AuthContext';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Suppress the "Cannot redefine property" error from browser extensions
const originalDefineProperty = Object.defineProperty;
Object.defineProperty = function(obj, prop, descriptor) {
  try {
    return originalDefineProperty.call(this, obj, prop, descriptor);
  } catch (e) {
    if (e.message && e.message.includes('Cannot redefine property')) {
      console.warn('Suppressed property redefinition error (likely from browser extension):', e);
      return obj;
    }
    throw e;
  }
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <AuthProvider>
    <App/>
  </AuthProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
