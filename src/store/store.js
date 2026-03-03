
import { configureStore } from '@reduxjs/toolkit';

import authReducer from './authSlice';
import postsReducer from './postsSlice';
import uiReducer from './uiSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,   
    posts: postsReducer, 
    ui: uiReducer        
  }
});


export default store;
