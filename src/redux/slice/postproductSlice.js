// import { postproduct } from "../thunk/postproductThunk";
// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     products: [],
//     loading: false,
//     error: null,
// }
// export const postproductSlice = createSlice({
//     name: "products",
//     initialState,
//     reducers: {},

//     extraReducers: (builder) => {
//         builder
//             .addCase(postproduct.pending, (state) => {
//                 state.loading = true;
//                 // state.error = false;
//             })
//             .addCase(postproduct.fulfilled, (state, action) => {
//                 state.loading = false;
//                 state.products.push(action.payload);
//             })
//             .addCase(postproduct.rejected, (state, action) => {
//                 state.loading = false;
//                 state.error = action.payload;
//             })
//     }
// })

// export default postproductSlice.reducer;

import { postaxios } from "../../redux/thunk/postproductThunk";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products:[],
    loading:false,
    error:null,
}

export const postproductSlice = createSlice({
    name:"products",
    initialState,
    reducers:{},

    extraReducers:(builder)=>{
        builder
        .addCase(postaxios.pending,(state)=>{
            state.loading = true;
        })
        .addCase(postaxios.fulfilled,(state,action)=>{
            state.loading = false;
            state.products.push(action.payload);
        })
        .addCase(postaxios.rejected,(state,action)=>{
            state.loading = false;
            state.error= action.payload;
        })
    }

})
export default postproductSlice.reducer;
