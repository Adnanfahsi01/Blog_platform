import React, { useRef, useEffect } from 'react';

function SearchBar({ 
  searchTerm, 
  onSearchChange, 
  categoryFilter, 
  onCategoryChange, 
  categories 
}) {
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);


  const handleClear = () => {
    onSearchChange('');
    onCategoryChange('');
    searchInputRef.current?.focus();
  };

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-3 align-items-center">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
              </span>
              
              <input
                type="text"
                ref={searchInputRef}
                className="form-control"
                placeholder="Search posts by title or content..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          <div className="col-md-4">
            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-filter"></i>
              </span>
              
              <select
                className="form-select"
                value={categoryFilter}
                onChange={(e) => onCategoryChange(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="col-md-2">
            <button 
              className="btn btn-outline-secondary w-100"
              onClick={handleClear}
              disabled={!searchTerm && !categoryFilter}
            >
              <i className="bi bi-x-circle me-1"></i>
              Clear
            </button>
          </div>
        </div>

        {(searchTerm || categoryFilter) && (
          <div className="mt-3">
            <small className="text-muted">
              <i className="bi bi-info-circle me-1"></i>
              Filtering by:
              {searchTerm && (
                <span className="badge bg-primary ms-2">
                  Search: "{searchTerm}"
                </span>
              )}
              {categoryFilter && (
                <span className="badge bg-success ms-2">
                  Category: {categoryFilter}
                </span>
              )}
            </small>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
