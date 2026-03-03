
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/authSlice';

function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();
  
  const dispatch = useDispatch();
  
  const users = useSelector(state => state.auth.users);

  /**
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    setError('');
    
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    
    const userExists = users.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    );
    
    if (!userExists) {
      setError('No account found with this email. Please register first.');
      return;
    }
    
    dispatch(loginUser(email));
    
    navigate('/');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-5">
        <div className="card shadow">
          <div className="card-header bg-primary text-white text-center py-3">
            <h4 className="mb-0">
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Login to Your Account
            </h4>
          </div>

          <div className="card-body p-4">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show" role="alert">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {error}
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setError('')}
                ></button>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="email" className="form-label">
                  <i className="bi bi-envelope me-1"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <div className="form-text">
                  Enter the email you used to register.
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary btn-lg w-100 mb-3"
              >
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Login
              </button>
            </form>

            <div className="text-center">
              <p className="mb-0 text-muted">
                Don't have an account?{' '}
                <Link to="/register" className="text-decoration-none">
                  Register here
                </Link>
              </p>
            </div>
          </div>

          <div className="card-footer bg-light">
            <small className="text-muted">
              <i className="bi bi-info-circle me-1"></i>
              <strong>Note:</strong> This is a demo login. Register an account first, then login with your email.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
