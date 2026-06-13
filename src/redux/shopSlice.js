import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from '../services/api';

/**
 * transformProduct: Bitta mahsulotni frontend formatiga o'tkazadi.
 */
const transformProduct = (product) => {
  if (!product) return null;
  const image = product.imageUrl || product.image || product.img;
  let imgPath = '/assets/no-img.png';
  
  if (image) {
    imgPath = (image.startsWith('http') || image.startsWith('data:')) 
      ? image 
      : `/assets/${image}`;
  }

  return {
    ...product,
    id: String(product.id).startsWith('static') ? product.id : Number(product.id),
    name: product.name || '',
    price: Number(product.price || 0),
    img: imgPath,
    // Category ma'lumotini saqlaymiz (filter uchun)
    Category: product.Category || null,
    categoryId: product.categoryId || null,
  };
};

/**
 * transformCart: Backend ma'lumotlarini frontendga moslaydi.
 */
const transformCart = (data) => {
  const items = data?.CartItems || (Array.isArray(data) ? data : []);
  return items.map(item => {
    // Mahsulot o'chirilgan bo'lsa, bu elementni o'tkazib yuboramiz
    if (!item.Product && item.productId) return null;
    const product = item.Product || item;
    const transformed = transformProduct(product);
    if (!transformed || !transformed.id) return null;
    if (!transformed.name) return null;
    if (isNaN(Number(transformed.id)) && !String(transformed.id).startsWith('static')) return null;
    return {
      ...transformed,
      quantity: Number(item.quantity || 1)
    };
  }).filter(Boolean);
};

/**
 * transformWishlist: Backend ma'lumotlarini frontendga moslaydi.
 */
const transformWishlist = (data) => {
  const items = Array.isArray(data) ? data : [];
  return items.map(item => {
    // Mahsulot o'chirilgan bo'lsa, bu elementni o'tkazib yuboramiz
    if (!item.Product && item.productId) return null;
    const product = item.Product || item;
    const transformed = transformProduct(product);
    if (!transformed || !transformed.id) return null;
    if (!transformed.name) return null;
    if (isNaN(Number(transformed.id)) && !String(transformed.id).startsWith('static')) return null;
    return transformed;
  }).filter(Boolean);
};

// --- API ACTIONS ---

export const loginUser = createAsyncThunk('shop/loginUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await api.post('/auth/login', userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const registerUser = createAsyncThunk('shop/registerUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const googleLoginUser = createAsyncThunk('shop/googleLoginUser', async (userData, { rejectWithValue }) => {
  try {
    const response = await api.post('/auth/google', userData);
    return response.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || error.message);
  }
});

export const fetchProducts = createAsyncThunk('shop/fetchProducts', async () => {
  const response = await api.get('/products');
  return response.data;
});

export const fetchCategories = createAsyncThunk('shop/fetchCategories', async () => {
  const response = await api.get('/categories');
  return response.data;
});

export const fetchCart = createAsyncThunk('shop/fetchCart', async () => {
  const response = await api.get('/cart');
  return transformCart(response.data);
});

export const fetchWishlist = createAsyncThunk('shop/fetchWishlist', async () => {
  const response = await api.get('/wishlist');
  return transformWishlist(response.data);
});

export const addToCart = createAsyncThunk('shop/addToCart', async (product, { getState }) => {
  const { user } = getState().shop;
  if (user && !String(product.id).startsWith('static')) {
    await api.post('/cart', { productId: product.id, quantity: 1 });
    // Fetch updated cart after adding
    const cartRes = await api.get('/cart');
    return transformCart(cartRes.data);
  }
  return { ...transformProduct(product), quantity: 1 };
});

export const removeFromCart = createAsyncThunk('shop/removeFromCart', async (productId, { getState }) => {
  const { user } = getState().shop;
  if (user && !String(productId).startsWith('static')) {
    await api.delete(`/cart/${productId}`);
    const cartRes = await api.get('/cart');
    return transformCart(cartRes.data);
  }
  return productId;
});

export const addtoWishlist = createAsyncThunk('shop/addtoWishlist', async (product, { getState }) => {
  const { user } = getState().shop;
  if (user && !String(product.id).startsWith('static')) {
    await api.post('/wishlist', { productId: product.id });
    const wishRes = await api.get('/wishlist');
    return transformWishlist(wishRes.data);
  }
  return transformProduct(product);
});

export const removeFromWish = createAsyncThunk('shop/removeFromWish', async (productId, { getState }) => {
  const { user } = getState().shop;
  if (user && !String(productId).startsWith('static')) {
    await api.delete(`/wishlist/${productId}`);
    const wishRes = await api.get('/wishlist');
    return transformWishlist(wishRes.data);
  }
  return productId;
});

export const createOrder = createAsyncThunk('shop/createOrder', async () => {
  const response = await api.post('/orders');
  return response.data;
});

// Banners
export const fetchBanners = createAsyncThunk('shop/fetchBanners', async () => {
  const response = await api.get('/banners');
  return response.data;
});
export const createBanner = createAsyncThunk('shop/createBanner', async (bannerData) => {
  const response = await api.post('/banners', bannerData);
  return response.data;
});
export const deleteBanner = createAsyncThunk('shop/deleteBanner', async (id) => {
  await api.delete(`/banners/${id}`);
  return id;
});

// Features
export const fetchFeatures = createAsyncThunk('shop/fetchFeatures', async () => {
  const response = await api.get('/features');
  return response.data;
});
export const upsertFeature = createAsyncThunk('shop/upsertFeature', async (featureData) => {
  const response = await api.post('/features', featureData);
  return response.data;
});
export const deleteFeature = createAsyncThunk('shop/deleteFeature', async (id) => {
  await api.delete(`/features/${id}`);
  return id;
});

// --- SLICE ---

const getLocalCart = () => {
  try {
    const data = JSON.parse(localStorage.getItem('cart')) || [];
    return data.filter(i => i && i.id && (!isNaN(Number(i.id)) || String(i.id).startsWith('static')));
  } catch(e) { return []; }
};

const getLocalWishlist = () => {
  try {
    const data = JSON.parse(localStorage.getItem('wishlist')) || [];
    return data.filter(i => i && i.id && (!isNaN(Number(i.id)) || String(i.id).startsWith('static')));
  } catch(e) { return []; }
};

const shopSlice = createSlice({
  name: 'shop',
  initialState: {
    products: [],
    categories: [],
    cart: getLocalCart(),
    wishlist: getLocalWishlist(),
    user: JSON.parse(localStorage.getItem('user')) || null,
    banners: [],
    features: [],
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.cart = [];
      state.wishlist = [];
      localStorage.removeItem('user');
      localStorage.removeItem('cart');
      localStorage.removeItem('wishlist');
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cart.find(i => Number(i.id) === Number(id));
      if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(state.cart));
      }
    },
    clearCart: (state) => {
      state.cart = [];
      localStorage.removeItem('cart');
    }
  },
  extraReducers: (builder) => {
    // Auth Success
    const authSuccess = (state, action) => {
      state.user = action.payload;
      localStorage.setItem('user', JSON.stringify(action.payload));
    };
    builder.addCase(loginUser.fulfilled, authSuccess);
    builder.addCase(registerUser.fulfilled, authSuccess);
    builder.addCase(googleLoginUser.fulfilled, authSuccess);

    // Fetching
    builder.addCase(fetchProducts.fulfilled, (state, action) => { 
        state.products = action.payload.map(p => transformProduct(p)); 
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => { 
        state.categories = action.payload; 
    });
    builder.addCase(fetchCart.fulfilled, (state, action) => { 
        state.cart = action.payload; 
        localStorage.setItem('cart', JSON.stringify(state.cart));
    });
    builder.addCase(fetchWishlist.fulfilled, (state, action) => { 
        state.wishlist = action.payload; 
        localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    });

    // Cart Logic
    builder.addCase(addToCart.fulfilled, (state, action) => {
      if (Array.isArray(action.payload)) {
        state.cart = action.payload;
      } else {
        const product = action.payload;
        const item = state.cart.find(i => Number(i.id) === Number(product.id));
        if (item) item.quantity++;
        else state.cart.push(product);
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    });
    builder.addCase(removeFromCart.fulfilled, (state, action) => {
      if (Array.isArray(action.payload)) {
        state.cart = action.payload;
      } else {
        state.cart = state.cart.filter(i => String(i.id) !== String(action.payload));
      }
      localStorage.setItem('cart', JSON.stringify(state.cart));
    });

    // Wishlist Logic
    builder.addCase(addtoWishlist.fulfilled, (state, action) => {
      if (Array.isArray(action.payload)) {
        state.wishlist = action.payload;
      } else {
        const product = action.payload;
        const exists = state.wishlist.find(i => Number(i.id) === Number(product.id));
        if (!exists) state.wishlist.push(product);
      }
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    });
    builder.addCase(removeFromWish.fulfilled, (state, action) => {
      if (Array.isArray(action.payload)) {
        state.wishlist = action.payload;
      } else {
        state.wishlist = state.wishlist.filter(i => String(i.id) !== String(action.payload));
      }
      localStorage.setItem('wishlist', JSON.stringify(state.wishlist));
    });

    // Order Success
    builder.addCase(createOrder.fulfilled, (state) => {
      state.cart = [];
      localStorage.removeItem('cart');
    });

    // Banners
    builder.addCase(fetchBanners.fulfilled, (state, action) => {
      state.banners = action.payload;
    });
    builder.addCase(createBanner.fulfilled, (state, action) => {
      state.banners.push(action.payload);
    });
    builder.addCase(deleteBanner.fulfilled, (state, action) => {
      state.banners = state.banners.filter(b => String(b.id) !== String(action.payload));
    });

    // Features
    builder.addCase(fetchFeatures.fulfilled, (state, action) => {
      state.features = action.payload;
    });
    builder.addCase(upsertFeature.fulfilled, (state, action) => {
      const idx = state.features.findIndex(f => f.position === action.payload.position);
      if (idx !== -1) {
        state.features[idx] = action.payload;
      } else {
        state.features.push(action.payload);
      }
    });
    builder.addCase(deleteFeature.fulfilled, (state, action) => {
      state.features = state.features.filter(f => String(f.id) !== String(action.payload));
    });
  }
});

export const { logout, updateQuantity, clearCart } = shopSlice.actions;
export default shopSlice.reducer;
