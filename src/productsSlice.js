import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from './lib/axios.js';

export const fetchProducts = createAsyncThunk(
  'products/fetch',
  async (_, { signal, rejectWithValue }) => {
    try {
      const res = await api.get('/products', { signal, params: { limit: 12 } });
      return res.data.products || [];
    } catch (err) {

      if (axios.isCancel?.(err) || err?.code === 'ERR_CANCELED') return rejectWithValue('canceled');
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
 
        if (action.payload === 'canceled') {
          state.status = 'idle';
        } else {
          state.status = 'failed';
          state.error = action.payload || 'Fetch failed';
        }
      });
  },
});

export default productsSlice.reducer;

// selectors
export const selectProductItems = (s) => s.products.items;
export const selectProductStatus = (s) => s.products.status;
export const selectProductError = (s) => s.products.error;
