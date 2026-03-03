
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deletePost } from '../store/postsSlice';
import { toggleFavorite } from '../store/uiSlice';
import LikeButton from '../components/LikeButton';
import CommentList from '../components/CommentList';

function PostDetails() {
  const { id } = useParams();
  
  const navigate = useNavigate();
  
  const dispatch = useDispatch();
  
  const { currentUser, isAuthenticated } = useSelector(state => state.auth);
  
  const posts = useSelector(state => state.posts.posts);
  
  const favorites = useSelector(state => state.ui.favorites);
  
  const post = posts.find(p => p.id === id);
  
  if (!post) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-question-circle display-1 text-muted"></i>
        <h3 className="mt-3">Post Not Found</h3>
        <p className="text-muted">The post you're looking for doesn't exist.</p>
        <Link to="/posts" className="btn btn-primary">
          <i className="bi bi-arrow-left me-2"></i>
          Back to Posts
        </Link>
      </div>
    );
  }

  const isOwner = isAuthenticated && currentUser?.id === post.authorId;

  const isFavorite = isAuthenticated && 
    favorites[currentUser?.id]?.includes(post.id);

  const handleFavorite = () => {
    if (isAuthenticated) {
      dispatch(toggleFavorite({
        userId: currentUser.id,
        postId: post.id
      }));
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch(deletePost(post.id));
      navigate('/posts');
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Technology': 'bg-primary',
      'Lifestyle': 'bg-success',
      'Travel': 'bg-info',
      'Food': 'bg-warning text-dark',
      'Other': 'bg-secondary'
    };
    return colors[category] || 'bg-secondary';
  };

  const formatContent = (content) => {
    return content.split('\n\n').map((paragraph, index) => (
      <p key={index} className="mb-3" style={{ whiteSpace: 'pre-wrap' }}>
        {paragraph}
      </p>
    ));
  };

  return (
    <div>
      <div className="mb-3">
        <button 
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back
        </button>
      </div>

      <article className="card shadow">
        <div className="card-header bg-white py-3">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
            <div>
              <span className={`badge ${getCategoryColor(post.category)} mb-2`}>
                {post.category}
              </span>
              <h1 className="h2 mb-0">{post.title}</h1>
            </div>

            <div className="d-flex gap-2">
              {isAuthenticated && (
                <button 
                  className={`btn ${isFavorite ? 'btn-warning' : 'btn-outline-warning'}`}
                  onClick={handleFavorite}
                  title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <i className={`bi ${isFavorite ? 'bi-star-fill' : 'bi-star'} me-1`}></i>
                  {isFavorite ? 'Saved' : 'Save'}
                </button>
              )}

              {isOwner && (
                <button 
                  className="btn btn-outline-secondary"
                  onClick={() => navigate(`/edit/${post.id}`)}
                >
                  <i className="bi bi-pencil me-1"></i>
                  Edit
                </button>
              )}

              {isOwner && (
                <button 
                  className="btn btn-outline-danger"
                  onClick={handleDelete}
                >
                  <i className="bi bi-trash me-1"></i>
                  Delete
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 text-muted">
            <i className="bi bi-pen me-1"></i>
            Written by{' '}
            <Link 
              to={`/writer/${post.authorId}`} 
              className="text-decoration-none fw-bold"
            >
              {post.authorName}
            </Link>
          </div>
        </div>

        <div className="card-body">
          <div className="post-content fs-5">
            {formatContent(post.content)}
          </div>
        </div>

        <div className="card-footer bg-white">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-3 align-items-center">
              <LikeButton post={post} />
              
              <span className="text-muted">
                <i className="bi bi-chat me-1"></i>
                {post.comments.length} {post.comments.length === 1 ? 'comment' : 'comments'}
              </span>
            </div>

            <div className="d-flex gap-2">
              <button className="btn btn-sm btn-outline-secondary" title="Share">
                <i className="bi bi-share"></i>
              </button>
              <button className="btn btn-sm btn-outline-secondary" title="Print">
                <i className="bi bi-printer"></i>
              </button>
            </div>
          </div>
        </div>
      </article>

      <div className="card shadow mt-4">
        <div className="card-body">
          <CommentList postId={post.id} comments={post.comments} />
        </div>
      </div>
    </div>
  );
}

export default PostDetails;
