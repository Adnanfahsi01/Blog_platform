import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { restoreAuth } from './store/authSlice';
import { restorePosts } from './store/postsSlice';
import { restoreUI } from './store/uiSlice';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Posts from './pages/Posts';
import PostDetails from './pages/PostDetails';
import AddPost from './pages/AddPost';
import EditPost from './pages/EditPost';
import Favorites from './pages/Favorites';
import Profile from './pages/Profile';
import Writer from './pages/Writer';

import ProtectedRoute from './components/ProtectedRoute';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(restoreAuth());
    dispatch(restorePosts());
    dispatch(restoreUI());
  }, [dispatch]);

  return (
    <div className="App">
      <Navbar />
      
      <main className="container mt-4 mb-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="/writer/:id" element={<Writer />} />

          <Route 
            path="/add" 
            element={
              <ProtectedRoute requiredRole="writer">
                <AddPost />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/edit/:id" 
            element={
              <ProtectedRoute>
                <EditPost />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/favorites" 
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>

      <footer className="bg-dark text-white text-center py-3 mt-auto">
        <div className="container">
          <p className="mb-0">
            <i className="bi bi-journal-richtext me-2"></i>
            Blog Platform © 2026 - Built with React & Redux
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
