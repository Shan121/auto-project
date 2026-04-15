import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, SortOption } from '@/types/product';

interface ProductsState {
  items: Product[];
  filteredItems: Product[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  sortOption: SortOption;
}

const initialState: ProductsState = {
  items: [],
  filteredItems: [],
  loading: false,
  error: null,
  searchQuery: '',
  sortOption: 'name-asc',
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const data: Product[] = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue((error as Error).message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.filteredItems = filterAndSortProducts(state.items, state.searchQuery, state.sortOption);
    },
    setSortOption: (state, action: PayloadAction<SortOption>) => {
      state.sortOption = action.payload;
      state.filteredItems = filterAndSortProducts(state.items, state.searchQuery, state.sortOption);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = filterAndSortProducts(action.payload, state.searchQuery, state.sortOption);
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

const filterAndSortProducts = (
  products: Product[],
  query: string,
  sort: SortOption
): Product[] => {
  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );

  filtered.sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name-asc':
        return a.title.localeCompare(b.title);
      case 'name-desc':
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  return filtered;
};

export const { setSearchQuery, setSortOption } = productsSlice.actions;
export default productsSlice.reducer;