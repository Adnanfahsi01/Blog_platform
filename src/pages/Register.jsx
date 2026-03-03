import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../store/authSlice';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('user'); 
  const [bio, setBio] = useState('');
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
    
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    
    const emailExists = users.find(
      u => u.email.toLowerCase() === email.toLowerCase()
    );
    
    if (emailExists) {
      setError('An account with this email already exists. Please login instead.');
      return;
    }
    
    const newUser = {
      id: `user-${Date.now()}`,  
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role: role,
      bio: bio.trim() || `Hello! I'm a new ${role} on Blog Platform Plus.`
    };
    
    dispatch(registerUser(newUser));
    
    navigate('/');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <div className="card shadow">
          <div className="card-header bg-success text-white text-center py-3">
            <h4 className="mb-0">
              <i className="bi bi-person-plus me-2"></i>
              Create Your Account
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
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  <i className="bi bi-person me-1"></i>
                  Full Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  <i className="bi bi-envelope me-1"></i>
                  Email Address <span className="text-danger">*</span>
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <div className="form-text">
                  You'll use this email to login.
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">
                  <i className="bi bi-people me-1"></i>
                  Choose Your Role <span className="text-danger">*</span>
                </label>
                
                <div className="row g-3">
                  <div className="col-6">
                    <div 
                      className={`card h-100 cursor-pointer ${role === 'writer' ? 'border-warning bg-warning bg-opacity-10' : ''}`}
                      onClick={() => setRole('writer')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body text-center">
                        <input
                          type="radio"
                          className="form-check-input me-2"
                          name="role"
                          value="writer"
                          checked={role === 'writer'}
                          onChange={(e) => setRole(e.target.value)}
                        />
                        <i className="bi bi-pen display-6 d-block my-2 text-warning"></i>
                        <h6 className="card-title mb-1">Writer</h6>
                        <small className="text-muted">
                          Can create, edit & delete posts
                        </small>
                      </div>
                    </div>
                  </div>

                  <div className="col-6">
                    <div 
                      className={`card h-100 cursor-pointer ${role === 'user' ? 'border-info bg-info bg-opacity-10' : ''}`}
                      onClick={() => setRole('user')}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="card-body text-center">
                        <input
                          type="radio"
                          className="form-check-input me-2"
                          name="role"
                          value="user"
                          checked={role === 'user'}
                          onChange={(e) => setRole(e.target.value)}
                        />
                        <i className="bi bi-person display-6 d-block my-2 text-info"></i>
                        <h6 className="card-title mb-1">User </h6>
                        <small className="text-muted">
                          Can read, like, comment & favorite
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="bio" className="form-label">
                  <i className="bi bi-file-text me-1"></i>
                  Bio <span className="text-muted">(optional)</span>
                </label>
                <textarea
                  className="form-control"
                  id="bio"
                  rows="3"
                  placeholder="Tell us a little about yourself..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-success btn-lg w-100 mb-3"
              >
                <i className="bi bi-person-plus me-2"></i>
                Create Account
              </button>
            </form>

            <div className="text-center">
              <p className="mb-0 text-muted">
                Already have an account?{' '}
                <Link to="/login" className="text-decoration-none">
                  Login here
                </Link>
              </p>
            </div>
          </div>

          <div className="card-footer bg-light">
            <small className="text-muted">
              <i className="bi bi-shield-check me-1"></i>
              Your data is stored locally in your browser for this demo.
            </small>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
