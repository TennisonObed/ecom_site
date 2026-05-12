import { createSlice } from '@reduxjs/toolkit'


const initialState = {
  mobile:[],
  clothing:[]
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  },
})

export const  {  } = productSlice.actions 