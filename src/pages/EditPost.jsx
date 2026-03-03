import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { updatePost } from '../store/postsSlice';

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentUser = useSelector(state => state.auth.currentUser);
  const posts = useSelector(state => state.posts.posts);
  const post = posts.find(p => p.id === id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Technology');
  const [error, setError] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  const titleInputRef = useRef(null);

  const categories = [
    'Technology',
    'Lifestyle',
    'Travel',
    'Food',
    'Other'
  ];

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setContent(post.content);
      setCategory(post.category);
    }
  }, [post]);

  useEffect(() => {
    if (post) {
      const changed = 
        title !== post.title ||
        content !== post.content ||
        category !== post.category;
      setHasChanges(changed);
    }
  }, [title, content, category, post]);

  if (!post) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-question-circle display-1 text-muted"></i>
        <h3 className="mt-3">Post Not Found</h3>
        <p className="text-muted">The post you're trying to edit doesn't exist.</p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/posts')}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Posts
        </button>
      </div>
    );
  }

  if (currentUser?.id !== post.authorId) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-shield-exclamation display-1 text-danger"></i>
        <h3 className="mt-3 text-danger">Unauthorized</h3>
        <p className="text-muted">You can only edit your own posts.</p>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/posts')}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Posts
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Please enter a title for your post.');
      titleInputRef.current?.focus();
      return;
    }
    if (!content.trim()) {
      setError('Please enter content for your post.');
      return;
    }
    if (content.trim().length < 50) {
      setError('Post content must be at least 50 characters.');
      return;
    }
    const updatedPost = {
      id: post.id,
      title: title.trim(),
      content: content.trim(),
      category: category
    };
    dispatch(updatePost(updatedPost));
    navigate(`/posts/${post.id}`);
  };

  const handleCancel = () => {
    if (hasChanges) {
      if (window.confirm('Are you sure you want to discard your changes?')) {
        navigate(`/posts/${post.id}`);
      }
    } else {
      navigate(`/posts/${post.id}`);
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="bi bi-pencil-square me-2 text-primary"></i>
            Edit Post
          </h2>
          {hasChanges && (
            <span className="badge bg-warning text-dark">
              <i className="bi bi-exclamation-circle me-1"></i>
              Unsaved Changes
            </span>
          )}
        </div>
        <div className="card shadow">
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
                <label htmlFor="title" className="form-label">
                  <i className="bi bi-type-h1 me-1"></i>
                  Post Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  ref={titleInputRef}
                  className="form-control form-control-lg"
                  id="title"
                  placeholder="Enter an engaging title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  maxLength={100}
                />
                <div className="form-text">
                  {title.length}/100 characters
                </div>
              </div>
              <div className="mb-3">
                <label htmlFor="category" className="form-label">
                  <i className="bi bi-tag me-1"></i>
                  Category <span className="text-danger">*</span>
                </label>
                <select
                  className="form-select"
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label htmlFor="content" className="form-label">
                  <i className="bi bi-file-text me-1"></i>
                  Content <span className="text-danger">*</span>
                </label>
                <textarea
                  className="form-control"
                  id="content"
                  rows="12"
                  placeholder="Write your post content here... (minimum 50 characters)"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                ></textarea>
                <div className="form-text d-flex justify-content-between">
                  <span>Minimum 50 characters required</span>
                  <span className={content.length < 50 ? 'text-danger' : 'text-success'}>
                    {content.length} characters
                  </span>
                </div>
              </div>
              <div className="d-flex gap-3">
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={!hasChanges}
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Save Changes
                </button>
                <button 
                  type="button" 
                  className="btn btn-outline-secondary btn-lg"
                  onClick={handleCancel}
                >
                  <i className="bi bi-x-circle me-2"></i>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="card mt-4 border-secondary">
          <div className="card-header bg-secondary bg-opacity-10">
            <i className="bi bi-info-circle me-2"></i>
            Post Information
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-sm-6">
                <small className="text-muted">Post ID:</small>
                <p className="mb-2"><code>{post.id}</code></p>
              </div>
              <div className="col-sm-6">
                <small className="text-muted">Author:</small>
                <p className="mb-2">{post.authorName}</p>
              </div>
              <div className="col-sm-6">
                <small className="text-muted">Likes:</small>
                <p className="mb-2">
                  <i className="bi bi-heart me-1 text-danger"></i>
                  {post.likes.length}
                </p>
              </div>
              <div className="col-sm-6">
                <small className="text-muted">Comments:</small>
                <p className="mb-0">
                  <i className="bi bi-chat me-1 text-primary"></i>
                  {post.comments.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditPost;
