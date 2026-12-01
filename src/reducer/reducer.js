import { createAction, createAsyncThunk, createReducer } from "@reduxjs/toolkit";
import axios from "../axiosURL";

export const updateCart = createAction("cart/addToCart");
export const loadCart = createAsyncThunk("cart/loadCart", async () =>{
    const res = await axios.get("/cart", {withCredentials:true})
    return res.data;
});

const initalState = {
    cart:[]
}

const shopReducer = createReducer(initalState,(builder)=>{
    builder.addCase(loadCart.fulfilled, (state,action)=>{
        
        return{
            ...state,
            cart:action.payload
        }
    })
    .addCase(updateCart, (state,action)=>{



        const itemIndex = state.cart.findIndex((v)=>v._id == action.payload._id);
        const itemCopy = {...state.cart[itemIndex]};
        itemCopy.completed = action.payload.completed

        const cartArrayCopy = [...state.cart];
        cartArrayCopy[itemIndex] = itemCopy;

        return{
            ...state,
            cart:cartArrayCopy
        }
    })
})

export default shopReducer;