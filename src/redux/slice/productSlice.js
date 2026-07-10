// import { createSlice } from "@reduxjs/toolkit";
// import { fetchProducts } from "../thunk/productThunk";

// const initialState = {
//     products: [],
//     loading: false,
//     error: null,
// };

// const productSlice = createSlice({
//     name: "products",
//     initialState,
//     reducers: {},

//     extraReducers: (builder) => {
//         builder

//         // pending (API start)
//         .addCase(fetchProducts.pending,(state)=>{
//             state.loading = true;
//             state.error = null;
//         })
//         .addCase(fetchProducts.fulfilled, (state, action)=>{
//             state.loading = false;
//             state.products  = action.payload;       
//         })
//         .addCase(fetchProducts.rejected, (state, action)=>{
//             state.loading = false;
//             state.error = action.payload;
//         });
//     },
// });

// export default productSlice.reducer;

// //state manage

import { createSlice } from "@reduxjs/toolkit";
import { getaxios } from "../thunk/productThunk";

const initialState = {
    products:[],
    loading: false,
    error:null,
}

const productSlice = createSlice({
    name:"products",
    initialState,
    reducers:{},

    extraReducers:(builder)=>{
        builder
        .addCase(getaxios.pending,(state)=>{
            state.loading = true;
            state.error= false;
        })
        .addCase(getaxios.fulfilled,(state,action)=>{
            state.loading = false;
            state.products = action.payload;
        })
        .addCase(getaxios.rejected,(state,action)=>{
            state.loading= false;
            state.error = action.payload;
        })
    }
})

export default productSlice.reducer;