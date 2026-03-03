import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleLike } from '../store/postsSlice';

function LikeButton({ post }) {
  const dispatch = useDispatch();
  
  const { currentUser, isAuthenticated } = useSelector(state => state.auth);

  const isLiked = isAuthenticated && post.likes.includes(currentUser?.id);

  const handleLike = () => {
    if (isAuthenticated) {
      dispatch(toggleLike({
        postId: post.id,
        userId: currentUser.id
      }));
    }
  };

  return (
    <button 
      className={`btn btn-sm ${isLiked ? 'btn-danger' : 'btn-outline-danger'}`}
      onClick={handleLike}
      disabled={!isAuthenticated}
      title={isAuthenticated ? (isLiked ? 'Unlike' : 'Like') : 'Login to like'}
    >
      <i className={`bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'} me-1`}></i>
      
      {post.likes.length}
    </button>
  );
}

export default LikeButton;
