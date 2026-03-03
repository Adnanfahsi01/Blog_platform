import { createSlice } from '@reduxjs/toolkit';
import initialPosts from '../data/initialPosts';


const initialState = {
  posts: initialPosts
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action) => {
      const newPost = {
        ...action.payload,
        likes: [],
        comments: []
      };
      
      state.posts.unshift(newPost);
      localStorage.setItem('posts', JSON.stringify(state.posts));
    },

    updatePost: (state, action) => {
      const postIndex = state.posts.findIndex(
        post => post.id === action.payload.id
      );
      
      if (postIndex !== -1) {
        state.posts[postIndex] = {
          ...state.posts[postIndex],
          title: action.payload.title,
          content: action.payload.content,
          category: action.payload.category
        };
        
        localStorage.setItem('posts', JSON.stringify(state.posts));
      }
    },

    deletePost: (state, action) => {
      state.posts = state.posts.filter(post => post.id !== action.payload);
      localStorage.setItem('posts', JSON.stringify(state.posts));
    },

    toggleLike: (state, action) => {
      const { postId, userId } = action.payload;
      const post = state.posts.find(p => p.id === postId);
      
      if (post) {
        const likeIndex = post.likes.indexOf(userId);
        
        if (likeIndex === -1) {
          post.likes.push(userId);
        } else {
          post.likes.splice(likeIndex, 1);
        }
        
        localStorage.setItem('posts', JSON.stringify(state.posts));
      }
    },

    addComment: (state, action) => {
      const { postId, comment } = action.payload;
      const post = state.posts.find(p => p.id === postId);
      
      if (post) {
        post.comments.push(comment);
        localStorage.setItem('posts', JSON.stringify(state.posts));
      }
    },

    deleteComment: (state, action) => {
      const { postId, commentId } = action.payload;
      const post = state.posts.find(p => p.id === postId);
      
      if (post) {
        post.comments = post.comments.filter(c => c.id !== commentId);
        localStorage.setItem('posts', JSON.stringify(state.posts));
      }
    },

    restorePosts: (state) => {
      const savedPosts = localStorage.getItem('posts');
      
      if (savedPosts) {
        state.posts = JSON.parse(savedPosts);
      }
    }
  }
});

export const { 
  addPost, 
  updatePost, 
  deletePost, 
  toggleLike, 
  addComment, 
  deleteComment,
  restorePosts 
} = postsSlice.actions;

export default postsSlice.reducer;
