import { patchproductapi } from "../services/PatchService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const patchproduct = createAsyncThunk(
    "patchpro/patchapi",
    async(changeproduct,thunkAPI)=>{
        try{
            const data = await patchproductapi(changeproduct);
            return data;
        }catch(error){
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)