import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts, getProductById, createProduct, updateProduct, deleteProduct } from "../api/marketApi";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, thunkAPI) => {
        try {
            return await getProducts();
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка загрузки товаров!"
            );
        }
    }
);

export const fetchProductById = createAsyncThunk(
    "products/fetchProductById",
    async (id, thunkAPI) => {
        try {
            return await getProductById(id);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка загрузки товара!"
            );
        }
    }
)

export const addProduct = createAsyncThunk(
    "products/addProduct",
    async (product, thunkAPI) => {
        try {
            return await createProduct(product);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка добавление нового товара!"
            );
        }
    }
)

export const editProduct = createAsyncThunk(
    "products/editProduct",
    async ({ id, product }, thunkAPI) => {
        try {
            return await updateProduct(id, product);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка обновление товара!"
            );
        }
    }
)

export const removeProduct = createAsyncThunk(
    "products/removeProduct",
    async (id, thunkAPI) => {
        try {
            await deleteProduct(id);
            return id
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                "Ошибка при удаление товара!"
            );
        }
    }
)

const initialState = {
    products: [],
    selectedProduct: null,

    loading: false,
    error: null
}


const productSlise = createSlice({
    name: 'products',
    initialState,
    reducers: {
        clearSelectedProduct: (state) => {
            state.selectedProduct = null
        },
        clearProductError: (state) => {
            state.error = null
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false,
                    state.products = action.payload
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })


            .addCase(fetchProductById.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false,
                    state.selectedProduct = action.payload
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })


            .addCase(addProduct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.loading = false,
                    state.products.push(action.payload)
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })


            .addCase(editProduct.pending, (state) => {
                state.loading = true,
                    state.error = null
            })
            .addCase(editProduct.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.products.findIndex(
                    (product) => product.id === action.payload.id
                );

                if (index !== -1) {
                    state.products[index] = action.payload;
                }

                if (
                    state.selectedProduct?.id == action.payload.id
                ) {
                    state.selectedProduct = action.payload
                }
            })
            .addCase(editProduct.rejected, (state, action) => {
                state.loading = false,
                    state.error = action.payload
            })


            .addCase(removeProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeProduct.fulfilled, (state, action) => {
                state.loading = false;

                state.products = state.products.filter(
                    (product) => product.id !== action.payload
                );

                if (state.selectedProduct?.id === action.payload) {
                    state.selectedProduct = null;
                }
            })

            .addCase(removeProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
})

export const {
    clearProductError,
    clearSelectedProduct
} = productSlise.actions;

export default productSlise.reducer;