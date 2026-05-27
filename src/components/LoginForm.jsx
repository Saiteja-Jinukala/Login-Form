import React, { useState } from 'react';
import './LoginForm.css';

export default function LoginForm() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const [errors, setErrors] = useState({ email: '', password: '' });


  const [isSubmitted, setIsSubmitted] = useState(false);

  
  const [isLoading, setIsLoading] = useState(false);


  const isValidEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  };

 
  const handleSubmit = (event) => {
    // Prevent the default browser reload on form submission
    event.preventDefault();

   
    const newErrors = { email: '', password: '' };
    let hasErrors = false;

   
    if (!email.trim()) {
      newErrors.email = 'Email is required';
      hasErrors = true;
    } else if (!isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
      hasErrors = true;
    }


    if (!password) {
      newErrors.password = 'Password is required';
      hasErrors = true;
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
      hasErrors = true;
    }

   
    setErrors(newErrors);

   
    if (!hasErrors) {
      setIsLoading(true);
      
   
      setTimeout(() => {
        setIsLoading(false);
        setIsSubmitted(true);
      }, 800);
    }
  };

  
  const handleReset = () => {
    setEmail('');
    setPassword('');
    setErrors({ email: '', password: '' });
    setIsSubmitted(false);
  };

  if (isSubmitted) {
    return (
      <div className="login-card success-card animate-fade-in">
        <div className="success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        
        <h2 className="success-title">Welcome Back!</h2>
        <p className="success-message">You have successfully logged in.</p>
        
        <div className="submitted-details">
          <div className="detail-row">
            <span className="detail-label">Email:</span>
            <span className="detail-value">{email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className="detail-tag">Authenticated</span>
          </div>
        </div>

        <button className="reset-button" onClick={handleReset}>
          Sign Out & Reset
        </button>
      </div>
    );
  }

 
  return (
    <div className="login-card animate-fade-in">
      <div className="login-header">
        <h2 className="login-title">Sign In</h2>
        <p className="login-subtitle">Enter your secure credentials to proceed</p>
      </div>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        {/* Email Field Group */}
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? 'input-error' : ''}
            disabled={isLoading}
          />
          {errors.email && (
            <div className="error-message-container animate-slide-down">
              <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span className="error-text">{errors.email}</span>
            </div>
          )}
        </div>

        {/* Password Field Group */}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={errors.password ? 'input-error' : ''}
            disabled={isLoading}
          />
          {errors.password && (
            <div className="error-message-container animate-slide-down">
              <svg className="error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span className="error-text">{errors.password}</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-button" disabled={isLoading}>
          {isLoading ? (
            <div className="spinner"></div>
          ) : (
            'Sign In'
          )}
        </button>
      </form>
    </div>
  );
}
