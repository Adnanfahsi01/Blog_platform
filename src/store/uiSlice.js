import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: {},
  searchTerm: ''
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const { userId, postId } = action.payload;
      if (!state.favorites[userId]) {
        state.favorites[userId] = [];
      }
      const favoriteIndex = state.favorites[userId].indexOf(postId);
      if (favoriteIndex === -1) {
        state.favorites[userId].push(postId);
      } else {
        state.favorites[userId].splice(favoriteIndex, 1);
      }
      localStorage.setItem('favorites', JSON.stringify(state.favorites));
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    clearSearch: (state) => {
      state.searchTerm = '';
    },
    restoreUI: (state) => {
      const savedFavorites = localStorage.getItem('favorites');
      if (savedFavorites) {
        state.favorites = JSON.parse(savedFavorites);
      }
    }
  }
});

export const { 
  toggleFavorite, 
  setSearchTerm, 
  clearSearch,
  restoreUI 
} = uiSlice.actions;

export default uiSlice.reducer;
