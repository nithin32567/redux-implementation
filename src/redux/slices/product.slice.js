import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";



export const fetchProducts = createAsyncThunk("prodcuts/fetchproducts", async () => {
    try {

        const response = await axios.get("https://dummyjson.com/products")
        return response.data.products
    } catch (error) {
        console.log(error)
    }
})


export const deleteProduct = createAsyncThunk("products/deleteProduct", async (id) => {
    try {
        const response = await axios.delete(`https://dummyjson.com/products/${id}`)
        return response.data
    } catch (error) {
        console.log(error)
    }
    
})


const productSlice = createSlice({
    name: "product",
    initialState: {
        products: [],
        isLoading: false
    },
    reducers: {
    },

    extraReducers: (builder) => {

        builder.addCase(fetchProducts.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.isLoading = false
            state.products = action.payload
        })
        builder.addCase(fetchProducts.rejected, (state) => {
            state.isLoading = false
        })

        builder.addCase(deleteProduct.pending, (state) => {
            state.isLoading = true
        })
        builder.addCase(deleteProduct.fulfilled, (state, action) => {
            state.isLoading = false
            state.products = state.products.filter((product) => product.id !== action.payload.id)
        })
        builder.addCase(deleteProduct.rejected, (state) => {
            state.isLoading = false
        })
    }
})

export const { setProducts } = productSlice.actions
export default productSlice.reducer