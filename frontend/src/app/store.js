import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/productsSlice';

const store = configureStore({
  reducer: {
    products: productsReducer,
  },
  // Redux DevTools enabled automatically in development
});

export default store;
