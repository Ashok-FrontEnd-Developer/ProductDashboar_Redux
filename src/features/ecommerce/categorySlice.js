import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { deleteProductAPI, fetchProductAPI } from "../../API/EcoomerceAPI";

export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
    const { data } = await fetchProductAPI();
    return data;
})
export const deleteProducts = createAsyncThunk("products/deleteProducts", async (id) => {
    await deleteProductAPI(id);
    return id
})

export const initialState = {
    products: [],
    searchText: "",
    error: null,
    loading: false
}

export const productSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        setSearchText: (state, action) => {
            state.searchText = action.payload || "";
        }
    },
    extraReducers: (builder) => {
        builder
            //FETCH 
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true,
                    state.loading = false
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.products = action.payload || [];
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.error = action.error.message;
                state.loading = false;
            })
            //DELETE
            .addCase(deleteProducts.fulfilled, (state, action) => {
                state.products = state.products.filter((p) => p.id !== action.payload)
            })
    }
})
export const { setSearchText } = productSlice.actions
export default productSlice.reducer