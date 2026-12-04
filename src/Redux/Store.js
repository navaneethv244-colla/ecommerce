import {configureStore} from '@reduxjs/toolkit'
import whishlistSlice from './Slices/whishlistSlice'
export const store = configureStore({
    reducer:{
        whishlistReducer:whishlistSlice
    }
})