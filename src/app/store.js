import { configureStore } from "@reduxjs/toolkit";
import productReducer from '../features/ecommerce/categorySlice'

export const store = configureStore({
    reducer: {
        products: productReducer
    }
})