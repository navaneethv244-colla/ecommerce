
import { createSlice } from '@reduxjs/toolkit'

const whishlistSlice = createSlice({
    name: 'whishlist',

    initialState: {
        items: []
    },

    reducers: {
        addtoWhishList(state, action) {

            const product = action.payload

            const existingProduct = state.items.find(
                item => item.id === product.id
            )

            if (existingProduct) {
                alert('Product already exists')
            }
            else {
                state.items.push(product)
                alert('Product added')
            }
        },
        removeWhishlist(state,action){
            const productId = action.payload
            return{
                ...state,item:state.item.filter(item=>item.id!=productId)
            }
        }
    }
})

export const { addtoWhishList,removeWhishlist } = whishlistSlice.actions

export default whishlistSlice.reducer
