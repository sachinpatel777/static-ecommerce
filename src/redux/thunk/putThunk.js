import { createAsyncThunk } from "@reduxjs/toolkit";
import { putproductapi } from "../services/putservice";

export const putproduct = createAsyncThunk(
    "putproduct/putapi",
    async (PUTPRO, thunkAPI) => {
        try {
            const data = await putproductapi(PUTPRO);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
) 