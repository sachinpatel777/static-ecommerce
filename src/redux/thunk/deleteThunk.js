import { deleteproductapi } from "../services/deleteService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const deleteproduct = createAsyncThunk(
    "deleteproducts/deleteapi",
    async(_,thunkAPI)=>{
        try{
            const res = await deleteproductapi();
            return res;
        }catch(error){
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)