import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  currentUser: null,
  users: [],
  isAuthenticated: false
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerUser: (state, action) => {
      
      state.users.push(action.payload);
      
      
      state.currentUser = action.payload;
      state.isAuthenticated = true;
      
      localStorage.setItem('users', JSON.stringify(state.users));
      localStorage.setItem('currentUser', JSON.stringify(action.payload));
      localStorage.setItem('isAuthenticated', 'true');
    },

    loginUser: (state, action) => {
      
      const user = state.users.find(
        u => u.email.toLowerCase() === action.payload.toLowerCase()
      );
      
      if (user) {
        state.currentUser = user;
        state.isAuthenticated = true;
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('isAuthenticated', 'true');
      }
    },

    logoutUser: (state) => {
      state.currentUser = null;
      state.isAuthenticated = false;
      
      localStorage.removeItem('currentUser');
      localStorage.setItem('isAuthenticated', 'false');
    },


    updateProfile: (state, action) => {
      const userIndex = state.users.findIndex(
        u => u.id === state.currentUser.id
      );
      
      if (userIndex !== -1) {
        state.users[userIndex] = {
          ...state.users[userIndex],
          name: action.payload.name,
          bio: action.payload.bio
        };
        
        state.currentUser = state.users[userIndex];
        
        localStorage.setItem('users', JSON.stringify(state.users));
        localStorage.setItem('currentUser', JSON.stringify(state.currentUser));
      }
    },

    restoreAuth: (state) => {
      const savedUsers = localStorage.getItem('users');
      const savedCurrentUser = localStorage.getItem('currentUser');
      const savedIsAuthenticated = localStorage.getItem('isAuthenticated');
      
      if (savedUsers) {
        state.users = JSON.parse(savedUsers);
      }
      
      if (savedCurrentUser && savedIsAuthenticated === 'true') {
        state.currentUser = JSON.parse(savedCurrentUser);
        state.isAuthenticated = true;
      }
    }
  }
});

export const { 
  registerUser, 
  loginUser, 
  logoutUser, 
  updateProfile, 
  restoreAuth 
} = authSlice.actions;

export default authSlice.reducer;
