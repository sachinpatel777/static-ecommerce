import { createSlice } from "@reduxjs/toolkit";
import { deleteproduct } from "../thunk/deleteThunk";

const initialState = {
    products: [],
    loading: false,
    error: null,
}
const deleteSlice = createSlice({
    name: "products",
    initialState,
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(deleteproduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteproduct.fulfilled, (state, action) => {
                state.loading = false;
                // state.products.push(action.payload);
                state.products = state.products.filter(
                    (item) => item.id !== action.payload.id
                );
            })
            .addCase(deleteproduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export default deleteSlice.reducer;