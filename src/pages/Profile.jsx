import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../store/authSlice';

function Profile() {
  const currentUser = useSelector(state => state.auth.currentUser);
  
  const posts = useSelector(state => state.posts.posts);
  
  const favorites = useSelector(state => state.ui.favorites);
  
  const navigate = useNavigate();
  
  const dispatch = useDispatch();
  
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
      setBio(currentUser.bio || '');
    }
  }, [currentUser]);

  useEffect(() => {
    if (isEditing) {
      nameInputRef.current?.focus();
    }
  }, [isEditing]);

  const userPostsCount = posts.filter(
    post => post.authorId === currentUser?.id
  ).length;

  const userFavoritesCount = (favorites[currentUser?.id] || []).length;

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
    setSuccess('');
  };

  const handleCancel = () => {
    setName(currentUser.name);
    setBio(currentUser.bio || '');
    setIsEditing(false);
    setError('');
  };

  const handleSave = () => {
    setError('');
    setSuccess('');
    
    if (!name.trim()) {
      setError('Name cannot be empty.');
      nameInputRef.current?.focus();
      return;
    }
    
    dispatch(updateProfile({
      name: name.trim(),
      bio: bio.trim()
    }));
    
    setIsEditing(false);
    setSuccess('Profile updated successfully!');
    
    setTimeout(() => setSuccess(''), 3000);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="bi bi-person-circle me-2 text-primary"></i>
            My Profile
          </h2>
          
          <span className={`badge fs-6 ${currentUser?.role === 'writer' ? 'bg-warning text-dark' : 'bg-info'}`}>
            {currentUser?.role === 'writer' ? (
              <><i className="bi bi-pen me-1"></i>Writer</>
            ) : (
              <><i className="bi bi-person me-1"></i>User</>
            )}
          </span>
        </div>

        {success && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            <i className="bi bi-check-circle me-2"></i>
            {success}
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setSuccess('')}
            ></button>
          </div>
        )}

        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <div className="d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="bi bi-person-lines-fill me-2"></i>
                Profile Information
              </h5>
              
              {!isEditing ? (
                <button 
                  className="btn btn-light btn-sm"
                  onClick={handleEdit}
                >
                  <i className="bi bi-pencil me-1"></i>
                  Edit Profile
                </button>
              ) : (
                <div className="d-flex gap-2">
                  <button 
                    className="btn btn-success btn-sm"
                    onClick={handleSave}
                  >
                    <i className="bi bi-check me-1"></i>
                    Save
                  </button>
                  <button 
                    className="btn btn-light btn-sm"
                    onClick={handleCancel}
                  >
                    <i className="bi bi-x me-1"></i>
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="card-body p-4">
            {error && (
              <div className="alert alert-danger" role="alert">
                <i className="bi bi-exclamation-triangle me-2"></i>
                {error}
              </div>
            )}

            <div className="text-center mb-4">
              <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-4">
                <i className="bi bi-person-circle display-1 text-primary"></i>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-md-6">
                <label className="form-label fw-bold">
                  <i className="bi bi-person me-1"></i>
                  Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    ref={nameInputRef}
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                  />
                ) : (
                  <p className="form-control-plaintext border rounded px-3 py-2 bg-light">
                    {currentUser?.name}
                  </p>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold">
                  <i className="bi bi-envelope me-1"></i>
                  Email
                  <span className="badge bg-secondary ms-2">Read-only</span>
                </label>
                <p className="form-control-plaintext border rounded px-3 py-2 bg-light text-muted">
                  {currentUser?.email}
                </p>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold">
                  <i className="bi bi-shield me-1"></i>
                  Role
                  <span className="badge bg-secondary ms-2">Read-only</span>
                </label>
                <p className="form-control-plaintext border rounded px-3 py-2 bg-light">
                  {currentUser?.role === 'writer' ? (
                    <span className="text-warning fw-bold">
                      <i className="bi bi-pen me-1"></i>Writer
                    </span>
                  ) : (
                    <span className="text-info fw-bold">
                      <i className="bi bi-person me-1"></i>User
                    </span>
                  )}
                </p>
              </div>

              <div className="col-md-6">
                <label className="form-label fw-bold">
                  <i className="bi bi-fingerprint me-1"></i>
                  User ID
                </label>
                <p className="form-control-plaintext border rounded px-3 py-2 bg-light">
                  <code>{currentUser?.id}</code>
                </p>
              </div>

              <div className="col-12">
                <label className="form-label fw-bold">
                  <i className="bi bi-file-text me-1"></i>
                  Bio
                </label>
                {isEditing ? (
                  <textarea
                    className="form-control"
                    rows="4"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell us about yourself..."
                  ></textarea>
                ) : (
                  <p className="form-control-plaintext border rounded px-3 py-2 bg-light" style={{ minHeight: '100px' }}>
                    {currentUser?.bio || <span className="text-muted fst-italic">No bio provided</span>}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <i className="bi bi-bar-chart me-2"></i>
            Activity Statistics
          </div>
          <div className="card-body">
            <div className="row text-center">
              {currentUser?.role === 'writer' && (
                <div className="col-md-4">
                  <div className="p-3">
                    <i className="bi bi-file-text display-4 text-primary"></i>
                    <h3 className="mt-2 mb-0">{userPostsCount}</h3>
                    <small className="text-muted">Posts Written</small>
                  </div>
                </div>
              )}

              <div className={`col-md-${currentUser?.role === 'writer' ? '4' : '6'}`}>
                <div className="p-3">
                  <i className="bi bi-star display-4 text-warning"></i>
                  <h3 className="mt-2 mb-0">{userFavoritesCount}</h3>
                  <small className="text-muted">Saved Favorites</small>
                </div>
              </div>

              <div className={`col-md-${currentUser?.role === 'writer' ? '4' : '6'}`}>
                <div className="p-3">
                  <i className={`bi ${currentUser?.role === 'writer' ? 'bi-pen' : 'bi-person'} display-4 ${currentUser?.role === 'writer' ? 'text-warning' : 'text-info'}`}></i>
                  <h3 className="mt-2 mb-0 text-capitalize">{currentUser?.role}</h3>
                  <small className="text-muted">Account Type</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card mt-4">
          <div className="card-header">
            <i className="bi bi-lightning me-2"></i>
            Quick Actions
          </div>
          <div className="card-body">
            <div className="d-flex flex-wrap gap-2">
              {currentUser?.role === 'writer' && (
                <button 
                  className="btn btn-success"
                  onClick={() => navigate('/add')}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Write New Post
                </button>
              )}
              
              <button 
                className="btn btn-warning"
                onClick={() => navigate('/favorites')}
              >
                <i className="bi bi-star me-2"></i>
                View Favorites
              </button>
              
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/posts')}
              >
                <i className="bi bi-file-text me-2"></i>
                Browse Posts
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
