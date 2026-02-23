import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/UserService';
 
const SignUpForm = () => {
    const [ form, setForm ] = useState({});
 
    const [ fieldErrors, setFieldErrors ] = useState({});
 
    const [ success, setSuccess ] = useState(false);
 
    const [ error, setError ] = useState(false);
 
    const [ errorMessage, setErrorMessage ] = useState('');
 
 
    const [ selectedAvatar, setSelectedAvatar ] = useState('');
 
    const navigate = useNavigate();
 
   
 
    const handleSubmit = async (e) => {
        e.preventDefault();
 
        const hasErrors = Object.values(fieldErrors).some(error => error);
        if (!hasErrors) {
            // Convert role to number: PROJECT_OWNER = 0, ASSIGNEE = 1
            const roleValue = form.role === 'PROJECT_OWNER' ? 0 : 1;

            const randomSeed = Math.random().toString(36).substring(2, 15);
            const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${randomSeed}`;

            const result = await registerUser(
                form.email,
                form.name,
                form.password,
                roleValue,
                avatarUrl // Send avatar as profile
            );

            if (result.success) {
                setSuccess(true);
                setError(false);
                setErrorMessage('');
                // Redirect to login after 2 seconds
                setTimeout(() => {
                    navigate('/');
                }, 2000);
            } else {
                setSuccess(false);
                setError(true);
                setErrorMessage(result.message || 'Registration failed! Please try again.');
            }
        } else {
            setSuccess(false);
            setError(true);
            setErrorMessage('Please fix the errors in the form.');
        }
    };
 
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
        setFieldErrors({ ...fieldErrors, [name]: '' });
    };
 
    const handleBlur = (e) => {
        const { name, value } = e.target;
        const error = getFieldError(name, value);
        setFieldErrors({ ...fieldErrors, [name]: error });
    };
 
    const getFieldError = (name, value) => {
        switch (name) {
            case 'name':
                if (!value.trim())
                    return 'Name is required';
                if (value.trim().length < 2)
                    return 'Name must be at least 2 characters';
                break;
            case 'email':
                if (!value.trim())
                    return 'Email is required';
                if (!/^\S+@\S+\.\S+$/.test(value))
                    return 'Email is Invalid';
                break;
            case 'password':
                if (!value)
                    return 'Password is required';
                if (value.length < 6)
                    return 'Password must be at least 6 characters';
                break;
            case 'confirmPassword':
                if (!value)
                    return 'Please confirm your password';
                if (value !== form.password)
                    return 'Passwords do not match';
                break;
            case 'role':
                if (!value)
                    return 'Role is required';
                break;
            default:
                break;
        }
        return '';
    };
 
   
 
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
                <h2 style={{ marginBottom: '30px', textAlign: 'center' }}>Sign Up</h2>
                <form onSubmit={handleSubmit}>
                    {success && (
                        <div style={{ color: 'green', marginBottom: '10px', padding: '10px', backgroundColor: '#e8f5e9', borderRadius: '4px' }}>Account created successfully! Redirecting to login...</div>
                    )}
                    {error && (
                        <div style={{ color: 'red', marginBottom: '10px', padding: '10px', backgroundColor: '#ffebee', borderRadius: '4px' }}>{errorMessage}</div>
                    )}
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Full Name</label>
                        <input
                            type='text'
                            value={form.name || ''}
                            name='name'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Enter your full name"
                            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
                        />
                        {fieldErrors.name && <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{fieldErrors.name}</div>}
                    </div>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email Address</label>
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
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Select Role</label>
                        <select
                            value={form.role || ''}
                            name='role'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
                        >
                            <option value="">Choose your role</option>
                            <option value="PROJECT_OWNER">Project Owner</option>
                            <option value="ASSIGNEE">Assignee</option>
                        </select>
                        {fieldErrors.role && <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{fieldErrors.role}</div>}
                    </div>
                    <div style={{ marginBottom: '15px' }}>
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
                    <div style={{ marginBottom: '20px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Confirm Password</label>
                        <input
                            type='password'
                            value={form.confirmPassword || ''}
                            name='confirmPassword'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Confirm your password"
                            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', boxSizing: 'border-box' }}
                        />
                        {fieldErrors.confirmPassword && <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>{fieldErrors.confirmPassword}</div>}
                    </div>
                    <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }}>
                        Create Account
                    </button>
                    <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px' }}>
                        Already have an account? <a href="/" style={{ color: '#007bff', textDecoration: 'none', fontWeight: '500' }}>Sign in</a>
                    </div>
                </form>
            </div>
        </div>
    );
};
 
export default SignUpForm;