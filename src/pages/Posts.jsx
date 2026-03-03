/**
 * 📌 POSTS PAGE - List All Blog Posts
 * 
 * This page displays all blog posts with:
 * - Search functionality
 * - Category filtering
 * - Responsive grid layout
 * - Post cards with previews
 */

import React, { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import PostCard from '../components/PostCard';
import SearchBar from '../components/SearchBar';

function Posts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  
  const posts = useSelector(state => state.posts.posts);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(posts.map(post => post.category))];
    return uniqueCategories.sort();
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = searchTerm === '' || 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.content.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = categoryFilter === '' || 
        post.category === categoryFilter;
      
      return matchesSearch && matchesCategory;
    });
  }, [posts, searchTerm, categoryFilter]);

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          All Posts
        </h2>
        <span className="badge bg-primary fs-6">
          {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}
        </span>
      </div>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
        categories={categories}
      />

      {filteredPosts.length > 0 ? (
        <div className="row g-4">
          {filteredPosts.map(post => (
            <div key={post.id} className="col-md-6 col-lg-4">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5">
          <i className="bi bi-search display-1 text-muted"></i>
          <h4 className="mt-3 text-muted">No Posts Found</h4>
          <p className="text-muted">
            {searchTerm || categoryFilter 
              ? 'Try adjusting your search or filter criteria.' 
              : 'There are no posts yet. Check back later!'}
          </p>
          {(searchTerm || categoryFilter) && (
            <button 
              className="btn btn-outline-primary"
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('');
              }}
            >
              <i className="bi bi-x-circle me-2"></i>
              Clear Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default Posts;
