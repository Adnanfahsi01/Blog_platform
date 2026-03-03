import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PostCard from '../components/PostCard';

function Writer() {
  const { id } = useParams();
  
  const users = useSelector(state => state.auth.users);
  
  const posts = useSelector(state => state.posts.posts);
  
  const writer = users.find(user => user.id === id);
  
  const writerFromPosts = posts.find(post => post.authorId === id);
  const writerInfo = writer || (writerFromPosts ? {
    id: writerFromPosts.authorId,
    name: writerFromPosts.authorName,
    bio: 'A passionate writer sharing knowledge and experiences.',
    role: 'writer'
  } : null);
  
  if (!writerInfo) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-person-x display-1 text-muted"></i>
        <h3 className="mt-3">Writer Not Found</h3>
        <p className="text-muted">The writer profile you're looking for doesn't exist.</p>
        <Link to="/posts" className="btn btn-primary">
          <i className="bi bi-arrow-left me-2"></i>
          Browse Posts
        </Link>
      </div>
    );
  }

  const writerPosts = posts.filter(post => post.authorId === id);

  const totalLikes = writerPosts.reduce((sum, post) => sum + post.likes.length, 0);

  const totalComments = writerPosts.reduce((sum, post) => sum + post.comments.length, 0);

  return (
    <div>
      <div className="mb-3">
        <Link to="/posts" className="btn btn-outline-secondary">
          <i className="bi bi-arrow-left me-2"></i>
          Back to Posts
        </Link>
      </div>

      <div className="card shadow mb-4">
        <div className="card-body p-4">
          <div className="row align-items-center">
            <div className="col-md-8">
              <div className="d-flex align-items-center mb-3">
                <div className="bg-warning bg-opacity-25 rounded-circle p-3 me-3">
                  <i className="bi bi-person-circle display-4 text-warning"></i>
                </div>
                
                <div>
                  <h2 className="mb-1">{writerInfo.name}</h2>
                  <span className="badge bg-warning text-dark fs-6">
                    <i className="bi bi-pen me-1"></i>
                    Writer
                  </span>
                </div>
              </div>
              
              <div className="mt-3">
                <h6 className="text-muted">
                  <i className="bi bi-file-text me-1"></i>
                  About
                </h6>
                <p className="mb-0">
                  {writerInfo.bio || 'This writer has not added a bio yet.'}
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-light rounded p-3">
                <h6 className="text-muted mb-3">
                  <i className="bi bi-bar-chart me-1"></i>
                  Statistics
                </h6>
                
                <div className="row text-center">
                  <div className="col-4">
                    <div className="h3 mb-0 text-primary">{writerPosts.length}</div>
                    <small className="text-muted">Posts</small>
                  </div>
                  
                  <div className="col-4">
                    <div className="h3 mb-0 text-danger">{totalLikes}</div>
                    <small className="text-muted">Likes</small>
                  </div>
                  
                  <div className="col-4">
                    <div className="h3 mb-0 text-info">{totalComments}</div>
                    <small className="text-muted">Comments</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>
            <i className="bi bi-file-text me-2 text-primary"></i>
            Posts by {writerInfo.name}
          </h3>
          <span className="badge bg-primary fs-6">
            {writerPosts.length} {writerPosts.length === 1 ? 'post' : 'posts'}
          </span>
        </div>

        {writerPosts.length > 0 ? (
          <div className="row g-4">
            {writerPosts.map(post => (
              <div key={post.id} className="col-md-6 col-lg-4">
                <PostCard post={post} showActions={false} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5 bg-light rounded">
            <i className="bi bi-file-earmark-x display-1 text-muted"></i>
            <h4 className="mt-3 text-muted">No Posts Yet</h4>
            <p className="text-muted">
              This writer hasn't published any posts yet.<br />
              Check back later!
            </p>
          </div>
        )}
      </div>

      {writerPosts.length > 0 && (
        <div className="card">
          <div className="card-header">
            <i className="bi bi-tags me-2"></i>
            Topics Written About
          </div>
          <div className="card-body">
            <div className="d-flex flex-wrap gap-2">
              {[...new Set(writerPosts.map(post => post.category))].map(category => {
                const count = writerPosts.filter(p => p.category === category).length;
                return (
                  <span 
                    key={category} 
                    className="badge bg-secondary fs-6"
                  >
                    {category}
                    <span className="badge bg-light text-dark ms-1">{count}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Writer;
