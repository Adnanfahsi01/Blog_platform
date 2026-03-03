
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PostCard from '../components/PostCard';

function Home() {
  const { currentUser, isAuthenticated } = useSelector(state => state.auth);
  
  const posts = useSelector(state => state.posts.posts);
  
  const recentPosts = posts.slice(0, 3);

  return (
    <div>
      <section className="bg-primary text-white rounded-3 p-5 mb-5">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <h1 className="display-4 fw-bold mb-3">
              Welcome to Blog Platform!
            </h1>
            <p className="lead mb-4">
              Discover amazing articles from talented writers. Share your thoughts,
              connect with the community, and explore topics that matter to you.
            </p>
            
            <div className="d-flex flex-wrap gap-3">
              {isAuthenticated ? (
                <>
                  <span className="btn btn-light btn-lg">
                    <i className="bi bi-person-check me-2"></i>
                    Welcome back, {currentUser.name}!
                  </span>
                  {currentUser.role === 'writer' && (
                    <Link to="/add" className="btn btn-warning btn-lg">
                      <i className="bi bi-plus-circle me-2"></i>
                      Write a Post
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <Link to="/register" className="btn btn-light btn-lg">
                    <i className="bi bi-person-plus me-2"></i>
                    Get Started
                  </Link>
                  <Link to="/posts" className="btn btn-outline-light btn-lg">
                    <i className="bi bi-file-text me-2"></i>
                    Browse Posts
                  </Link>
                </>
              )}
            </div>
          </div>
          
          <div className="col-lg-4 d-none d-lg-block text-center">
            <i className="bi bi-book display-1" style={{ fontSize: '8rem' }}></i>
          </div>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="text-center mb-4">
          Why Choose Our Platform?
        </h2>
        
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm text-center">
              <div className="card-body p-4">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                  <i className="bi bi-pen text-primary display-6"></i>
                </div>
                <h5 className="card-title">Share Your Stories</h5>
                <p className="card-text text-muted">
                  Become a writer and share your knowledge with thousands of readers.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm text-center">
              <div className="card-body p-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                  <i className="bi bi-people text-success display-6"></i>
                </div>
                <h5 className="card-title">Engage with Community</h5>
                <p className="card-text text-muted">
                  Like, comment, and interact with posts that inspire you.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 border-0 shadow-sm text-center">
              <div className="card-body p-4">
                <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3">
                  <i className="bi bi-star text-warning display-6"></i>
                </div>
                <h5 className="card-title">Save Your Favorites</h5>
                <p className="card-text text-muted">
                  Bookmark posts to read later and build your personal reading list.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            Recent Posts
          </h2>
          <Link to="/posts" className="btn btn-outline-primary">
            View All Posts
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>

        <div className="row g-4">
          {recentPosts.map(post => (
            <div key={post.id} className="col-md-4">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </section>

      {!isAuthenticated && (
        <section className="bg-light rounded-3 p-5 text-center">
          <h3 className="mb-3">
            <i className="bi bi-rocket-takeoff me-2 text-primary"></i>
            Ready to Join?
          </h3>
          <p className="text-muted mb-4">
            Create an account to start interacting with posts or become a writer!
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/register" className="btn btn-primary btn-lg">
              <i className="bi bi-person-plus me-2"></i>
              Sign Up Now
            </Link>
            <Link to="/login" className="btn btn-outline-primary btn-lg">
              <i className="bi bi-box-arrow-in-right me-2"></i>
              Login
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;
