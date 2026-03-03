import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deletePost } from '../store/postsSlice';
import { toggleFavorite } from '../store/uiSlice';
import LikeButton from './LikeButton';

function PostCard({ post, showActions = true }) {
  const navigate = useNavigate();
  
  const dispatch = useDispatch();
  
  const { currentUser, isAuthenticated } = useSelector(state => state.auth);
  
  const favorites = useSelector(state => state.ui.favorites);
  
  const isFavorite = isAuthenticated && 
    favorites[currentUser?.id]?.includes(post.id);

  const isOwner = isAuthenticated && currentUser?.id === post.authorId;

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

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <span className={`badge ${getCategoryColor(post.category)}`}>
          {post.category}
        </span>
        
        {isAuthenticated && (
          <button 
            className={`btn btn-sm ${isFavorite ? 'btn-warning' : 'btn-outline-warning'}`}
            onClick={handleFavorite}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <i className={`bi ${isFavorite ? 'bi-star-fill' : 'bi-star'}`}></i>
          </button>
        )}
      </div>

      <div className="card-body">
        <h5 className="card-title">
          <Link 
            to={`/posts/${post.id}`} 
            className="text-decoration-none text-dark"
          >
            {post.title}
          </Link>
        </h5>

        <p className="card-subtitle mb-2 text-muted small">
          <i className="bi bi-pen me-1"></i>
          By{' '}
          <Link 
            to={`/writer/${post.authorId}`} 
            className="text-decoration-none"
          >
            {post.authorName}
          </Link>
        </p>

        <p className="card-text text-secondary">
          {truncateContent(post.content)}
        </p>
      </div>

      <div className="card-footer bg-white">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex gap-3">
            <LikeButton post={post} />
            
            <span className="text-muted">
              <i className="bi bi-chat me-1"></i>
              {post.comments.length}
            </span>
          </div>

          <div className="d-flex gap-2">
            <Link 
              to={`/posts/${post.id}`} 
              className="btn btn-sm btn-outline-primary"
            >
              Read More
            </Link>

            {showActions && isOwner && (
              <>
                <button 
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => navigate(`/edit/${post.id}`)}
                  title="Edit post"
                >
                  <i className="bi bi-pencil"></i>
                </button>

                <button 
                  className="btn btn-sm btn-outline-danger"
                  onClick={handleDelete}
                  title="Delete post"
                >
                  <i className="bi bi-trash"></i>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostCard;
