import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PostCard from '../components/PostCard';

function Favorites() {
  const currentUser = useSelector(state => state.auth.currentUser);
  
  const posts = useSelector(state => state.posts.posts);
  
  const favorites = useSelector(state => state.ui.favorites);

  const userFavoriteIds = favorites[currentUser?.id] || [];

  const favoritePosts = userFavoriteIds
    .map(postId => posts.find(post => post.id === postId))
    .filter(post => post !== undefined);  
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="bi bi-star-fill me-2 text-warning"></i>
          My Favorites
        </h2>
        <span className="badge bg-warning text-dark fs-6">
          {favoritePosts.length} {favoritePosts.length === 1 ? 'post' : 'posts'}
        </span>
      </div>

      <div className="alert alert-info mb-4">
        <i className="bi bi-info-circle me-2"></i>
        Your favorite posts are saved here for quick access. 
        Click the star icon on any post to add or remove it from favorites.
      </div>

      {favoritePosts.length > 0 ? (
        <div className="row g-4">
          {favoritePosts.map(post => (
            <div key={post.id} className="col-md-6 col-lg-4">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
            <i className="bi bi-star display-1 text-muted"></i>
          </div>
          <h4 className="mt-3 text-muted">No Favorites Yet</h4>
          <p className="text-muted mb-4">
            You haven't saved any posts to your favorites yet.<br />
            Browse posts and click the star icon to save them here!
          </p>
          <Link to="/posts" className="btn btn-primary btn-lg">
            <i className="bi bi-search me-2"></i>
            Browse Posts
          </Link>
        </div>
      )}

      {favoritePosts.length > 0 && (
        <div className="card mt-4 border-warning">
          <div className="card-header bg-warning bg-opacity-10">
            <i className="bi bi-lightbulb me-2 text-warning"></i>
            Quick Tips
          </div>
          <div className="card-body">
            <ul className="mb-0">
              <li>Click the yellow star button to remove a post from favorites</li>
              <li>Your favorites are saved even if you logout</li>
              <li>Favorites are personal - only you can see your saved posts</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export default Favorites;
