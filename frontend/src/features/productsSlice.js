import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import API from '../api/axiosInstance';

// ─────────────────────────────────────────────────────────────────────────────
// Async Thunks
// ─────────────────────────────────────────────────────────────────────────────

/** Fetch paginated products */
export const fetchProducts = createAsyncThunk(
  'products/fetchAll',
  async ({ page = 1, limit = 10, category = '' } = {}, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams({ page, limit });
      if (category) params.append('category', category);
      const res = await API.get(`/products?${params}`);
      return res.data; // { data, pagination }
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || err.message);
    }
  }
);

/** Full-text search */
export const searchProducts = createAsyncThunk(
  'products/search',
  async (query, { rejectWithValue }) => {
    try {
      const res = await API.get(`/products/search?query=${encodeURIComponent(query)}`);
      return res.data; // { data, count }
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || err.message);
    }
  }
);

/** Create product (with optional image upload) */
export const createProduct = createAsyncThunk(
  'products/create',
  async (formData, { rejectWithValue }) => {
    try {
      const res = await API.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || err.message);
    }
  }
);

/** Delete product */
export const deleteProduct = createAsyncThunk(
  'products/delete',
  async (id, { rejectWithValue }) => {
    try {
      await API.delete(`/products/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.error || err.message);
    }
  }
);

// ─────────────────────────────────────────────────────────────────────────────
// Slice
// ─────────────────────────────────────────────────────────────────────────────
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    pagination: null,
    status: 'idle',   // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
    searchResults: [],
    searchStatus: 'idle',
  },
  reducers: {
    clearSearch(state) {
      state.searchResults = [];
      state.searchStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    // fetchProducts
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });

    // searchProducts
    builder
      .addCase(searchProducts.pending, (state) => {
        state.searchStatus = 'loading';
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.searchStatus = 'succeeded';
        state.searchResults = action.payload.data;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.searchStatus = 'failed';
        state.error = action.payload;
      });

    // createProduct — prepend new item to list
    builder.addCase(createProduct.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
    });

    // deleteProduct — remove from list
    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.items = state.items.filter((p) => p._id !== action.payload);
    });
  },
});

export const { clearSearch } = productsSlice.actions;
export default productsSlice.reducer;
