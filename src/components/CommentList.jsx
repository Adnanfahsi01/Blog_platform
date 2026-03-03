
import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addComment, deleteComment } from '../store/postsSlice';

function CommentList({ postId, comments }) {

  const [newComment, setNewComment] = useState('');
  

  const inputRef = useRef(null);
  

  const dispatch = useDispatch();
  
  // Get current user from Redux store
  const { currentUser, isAuthenticated } = useSelector(state => state.auth);


  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    const comment = {
      id: `comment-${Date.now()}`,  
      userId: currentUser.id,
      userName: currentUser.name,
      text: newComment.trim(),
      date: new Date().toISOString().split('T')[0]  
    };
    
    dispatch(addComment({
      postId: postId,
      comment: comment
    }));
    
    setNewComment('');
    
    inputRef.current?.focus();
  };


  const handleDelete = (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      dispatch(deleteComment({
        postId: postId,
        commentId: commentId
      }));
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="comments-section mt-4">
      <h5 className="mb-3">
        <i className="bi bi-chat-dots me-2"></i>
        Comments ({comments.length})
      </h5>

      {isAuthenticated ? (
        <form onSubmit={handleSubmit} className="mb-4">
          <div className="input-group">
            <input
              type="text"
              ref={inputRef}
              className="form-control"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={!newComment.trim()}
            >
              <i className="bi bi-send me-1"></i>
              Post
            </button>
          </div>
        </form>
      ) : (
        <div className="alert alert-info mb-4">
          <i className="bi bi-info-circle me-2"></i>
          Please <a href="/login">login</a> to leave a comment.
        </div>
      )}

      {comments.length > 0 ? (
        <div className="list-group">
          {comments.map(comment => (
            <div
              key={comment.id} 
              className="list-group-item list-group-item-action"
            >
              <div className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <span className="fw-bold">
                    <i className="bi bi-person-circle me-1 text-primary"></i>
                    {comment.userName}
                  </span>
                  
                  <small className="text-muted ms-2">
                    <i className="bi bi-calendar me-1"></i>
                    {formatDate(comment.date)}
                  </small>
                </div>

                {isAuthenticated && currentUser?.id === comment.userId && (
                  <button 
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(comment.id)}
                    title="Delete comment"
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                )}
              </div>

              <p className="mb-0">{comment.text}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center text-muted py-4">
          <i className="bi bi-chat display-4"></i>
          <p className="mt-2">No comments yet. Be the first to comment!</p>
        </div>
      )}
    </div>
  );
}

export default CommentList;
