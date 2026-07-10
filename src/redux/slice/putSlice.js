import { putproduct } from "../thunk/putThunk";
import { createSlice } from "@reduxjs/toolkit";

const initialState={
    products:[],
    loading:false,
    error:null,
}
const putSlice = createSlice({
    name:"products",
    initialState,
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(putproduct.pending,(state)=>{
            state.loading= true;
            state.error= false;
        })
        .addCase(putproduct.fulfilled,(state,action)=>{
            state.loading= false;
            state.products.push(action.payload);
        })
        .addCase(putproduct.rejected,(state,action)=>{
            state.loading= false;
            state.error = action.payload;
        });
    }
});

export default putSlice.reducer;