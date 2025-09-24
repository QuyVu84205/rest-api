import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from './lib/axios.js';

// Lấy posts và map sang format sản phẩm {id, title, price}
export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const res = await api.get('/posts');                 // <-- JSONPlaceholder
  const posts = res.data;

  // Tạo giá giả lập từ id (để UI hiển thị được)
  const items = posts.slice(0, 12).map((p) => ({
    id: p.id,
    title: p.title,                                    // dùng title làm tên
    price: (10 + (p.id % 90)) * 1000,                  // VND: 10k–99k
  }));

  return items;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => { s.status = 'loading'; s.error = null; });
    b.addCase(fetchProducts.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload; });
    b.addCase(fetchProducts.rejected, (s, a) => { s.status = 'failed'; s.error = a.error?.message || 'Fetch failed'; });
  },
});

export default productsSlice.reducer;

export const selectProductItems  = (s) => s.products.items;
export const selectProductStatus = (s) => s.products.status;
export const selectProductError  = (s) => s.products.error;
