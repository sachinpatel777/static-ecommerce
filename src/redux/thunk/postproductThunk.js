// import {createAsyncThunk } from "@reduxjs/toolkit";
// import { postproductapi } from "../services/postproductService";

// export const postproduct = createAsyncThunk(
//     "products/postproduct",
//     async(productData, thunkAPI)=>{
//         try{
//             const data = await postproductapi(productData);
//             return data;
//         }catch(error){
//             return thunkAPI.rejectWithValue(error.message);
//         }
//     }
// )

import { postaxiosapi } from "../services/postproductService";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const postaxios = createAsyncThunk(
    "postproduct/postapi",
    async (senddata, thunkAPI) => {
        try {
            const data =await postaxiosapi(senddata);
            return data;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)