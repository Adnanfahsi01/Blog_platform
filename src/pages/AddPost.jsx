import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addPost } from '../store/postsSlice';

function AddPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Technology');
  const [error, setError] = useState('');
  const titleInputRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const currentUser = useSelector(state => state.auth.currentUser);

  const categories = [
    'Technology',
    'Lifestyle',
    'Travel',
    'Food',
    'Other'
  ];

  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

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
    const newPost = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      category: category,
      authorId: currentUser.id,
      authorName: currentUser.name
    };
    dispatch(addPost(newPost));
    navigate(`/posts/${newPost.id}`);
  };

  const handleCancel = () => {
    if (title.trim() || content.trim()) {
      if (window.confirm('Are you sure you want to discard your changes?')) {
        navigate('/posts');
      }
    } else {
      navigate('/posts');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            <i className="bi bi-plus-circle me-2 text-success"></i>
            Create New Post
          </h2>
          <span className="badge bg-warning text-dark">
            <i className="bi bi-pen me-1"></i>
            {currentUser?.name}
          </span>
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
                  className="btn btn-success btn-lg"
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Publish Post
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
        <div className="card mt-4 border-info">
          <div className="card-header bg-info bg-opacity-10">
            <i className="bi bi-lightbulb me-2 text-info"></i>
            Writing Tips
          </div>
          <div className="card-body">
            <ul className="mb-0">
              <li>Use a clear, descriptive title that captures attention</li>
              <li>Break your content into paragraphs for better readability</li>
              <li>Choose the most relevant category for your post</li>
              <li>Include examples or code snippets when explaining technical concepts</li>
              <li>Proofread your post before publishing</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddPost;
