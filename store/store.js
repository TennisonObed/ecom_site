import { configureStore } from "@reduxjs/toolkit";
import { productSlice } from "./productSlice";
import { counterSlice } from "./counterSlice";


export const store = configureStore({
    reducer:{
        counter: counterSlice.reducer,
        product: productSlice.reducer
    }
})