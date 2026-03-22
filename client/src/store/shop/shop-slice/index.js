import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Thunks for API calls
export const fetchFilteredProducts = createAsyncThunk(
  "shop/fetchFilteredProducts",
  async (filters) => {
    const queryParams = new URLSearchParams();
    if (filters.category) queryParams.append("category", filters.category);
    if (filters.brand) queryParams.append("brand", filters.brand);
    if (filters.sortBy) queryParams.append("sortBy", filters.sortBy);
    if (filters.minPrice) queryParams.append("minPrice", filters.minPrice);
    if (filters.maxPrice) queryParams.append("maxPrice", filters.maxPrice);
    if (filters.page) queryParams.append("page", filters.page);

    const response = await fetch(
      'http://localhost:5000/api/shop/products/get?${queryParams}'
    );
    const data = await response.json();
    return data;
  }
);

export const fetchServices = createAsyncThunk(
  "shop/fetchServices",
  async () => {
    const response = await fetch("http://localhost:5000/api/shop/services");
    const data = await response.json();
    return data.data || [];
  }
);

const shopSlice = createSlice({
  name: "shop",
  initialState: {
    products: [],
    services: [],
    filteredProducts: [],
    productDetails: null,
    cart: [],
    cartCount: 0,
    isLoading: false,
    error: null,
  },
  reducer: {
    addToCart: (state, action) => {
      const { productId, title, image, price, quantity } = action.payload;
      const existingItem = state.cart.find((item) => item.productId === productId);

      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        state.cart.push({
          productId,
          title,
          image,
          price,
          quantity,
        });
      }
      state.cartCount = state.cart.length;
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.productId !== action.payload);
      state.cartCount = state.cart.length;
    },
    updateCartQuantity: (state, action) => {
      const item = state.cart.find((item) => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
    clearCart: (state) => {
      state.cart = [];
      state.cartCount = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFilteredProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchFilteredProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.data || [];
        state.filteredProducts = action.payload.data || [];
      })
      .addCase(fetchFilteredProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      })
      .addCase(fetchServices.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.isLoading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { addToCart, removeFromCart, updateCartQuantity, clearCart } =
  shopSlice.actions;
export default shopSlice.reducer;