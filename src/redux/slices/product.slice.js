import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: []
    },
    reducers: {
        setProducts: (state, action) => {

            console.log(state, "inside the reduzx state")
            console.log(action, "inside the action")
            state.products = action.payload
        }
    }
})

export const { setProducts } = productSlice.actions
export default productSlice.reducer