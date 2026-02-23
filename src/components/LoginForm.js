import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "../context/AuthContext";
import { login, loginUser } from "../services/UserService";
 
const LoginScreen = () => {
    const [form, setForm] = useState({});
 
    const [fieldErrors, setFieldErrors] = useState({});
 
    const [user, setUser] = useState(null);
 
    const [success, setSuccess] = useState(false);
 
    const [error, setError] = useState(false);
 
    const { ctxLogin, user: loggedInUser } = useContext(AuthContext);
 
    const navigate = useNavigate();
 
    const isLoggedOut = loggedInUser === null;
 
    // Redirect already logged-in users to their dashboard
    useEffect(() => {
        if (loggedInUser && loggedInUser.role !== undefined) {
            const roleNum =loggedInUser.role;
            if (roleNum === 0) {
                navigate('/owner', { replace: true });
            } else if (roleNum === 1) {
                navigate('/assignee', { replace: true });
            }
        }
    }, [loggedInUser, navigate]);
 
    useEffect(
        () => {
            setForm({});
            setFieldErrors({});
            setUser(null);
            setSuccess(false);
            setError(false);
        }, [isLoggedOut]
    )
 
    const handleSubmit = async (e) => {
        e.preventDefault();
        const hasErrors = Object.values(fieldErrors).some(error => error);
        if (!hasErrors) {
            const result = await login(form.email, form.password);
            if (result && result.success && result.user) {
                ctxLogin(result.user);
                setUser(result.user);
                setSuccess(true);
                setError(false);
                const role = result.user.role;
                const roleNum = role;
                
                if (roleNum === 0) {
                    navigate('/owner');
                } else if (roleNum === 1) {
                    navigate('/assignee');
                } else {
                    navigate('/');
                }
            }
            else {
                setUser(null);
                setSuccess(false);
                setError(true);
            }
        }
        else {
            setSuccess(false);
            setError(true);
        }
    }
 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value })
        setFieldErrors({ ...fieldErrors, [name]: '' })
    }
 
    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = getFieldError(name, value);
        setFieldErrors({ ...fieldErrors, [name]: error })
    }
 
    const getFieldError = (name, value) => {
        switch (name) {
            case 'email':
                if (!value.trim())
                    return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value))
                    return 'Email is Invalid';
                break;
            case 'password':
                if (!value)
                    return 'Password is Required.';
                if (value.length < 6)
                    return 'Password must be at least 6 characters.';
                break;
            default:
                break;
        }
        return '';
    }
 
 
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            backgroundColor: '#f5f5f5',
            padding: '20px'
        }}>
            <div style={{
                backgroundColor: '#ffffff',
                border: '1px solid #ddd',
                borderRadius: '8px',
                padding: '40px',
                width: '100%',
                maxWidth: '400px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
            }}>
                <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>Login</h2>
                <form onSubmit={handleSubmit}>
                    {success && user && (
                        <div style={{ color: 'green', marginBottom: '10px', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>Logged in successfully!</div>
                    )}
                    {error && (
                        <div style={{ color: 'red', marginBottom: '10px', padding: '10px', backgroundColor: '#ffebee', borderRadius: '4px' }}>Invalid credentials! Please try again.</div>
                    )}
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email</label>
                        <input
                            type='email'
                            value={form.email || ''}
                            name='email'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter your email"
                            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
                        />
                        {fieldErrors.email && <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{fieldErrors.email}</div>}
                    </div>
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Password</label>
                        <input
                            type='password'
                            value={form.password || ''}
                            name='password'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter your password"
                            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
                        />
                        {fieldErrors.password && <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{fieldErrors.password}</div>}
                    </div>
                    <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }}>
                        Login
                    </button>
                    <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px' }}>
                        Don't have an account? <a href="/signup" style={{ color: '#007bff', textDecoration: 'none', fontWeight: '500' }}>Sign up</a>
                    </div>
                </form>
            </div>
        </div>
    )
}
 
export default LoginScreen