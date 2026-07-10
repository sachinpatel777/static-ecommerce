import { patchproduct } from "../thunk/patchThunk";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products: [],
    loading: false,
    error: null
};

const patchSlice =  createSlice({
    name: "patchproduct",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(patchproduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(patchproduct.fulfilled, (state, action) => {
                state.loading = false;
                state.products.push(action.payload);
            })
            .addCase(patchproduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    }
});

export default patchSlice.reducer;