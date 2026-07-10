// import { createAsyncThunk } from "@reduxjs/toolkit";
// import { fetchProductsAPI } from "../services/productService";

// export const fetchProducts = createAsyncThunk(
//     "products/fetchProducts", //action name //slicename/feature name //unique name  slicename/thunkname use any name
//     async (_, thunkAPI) => {
//         try {
//             const data = await fetchProductsAPI();
//             return data;
//         } catch (error) {
//             console.log(error);
//             return thunkAPI.rejectWithValue(error.message);
//         }
//     }
//     //     Without arg	       With arg
//     //   static API	         dynamic API
//     //   same data	         different data
//     //   no filter	         filter possible
// )

//slicename/feature name

//async logic
import {createAsyncThunk} from "@reduxjs/toolkit" ;
import { getaxiosapi } from "../services/productService";

export const getaxios = createAsyncThunk(
    "products/getproducts",
    async(_,thunkAPI)=>{
        try{
            const data = await getaxiosapi();
            return data;
        }catch(error){
            console.log("error", error);
            return thunkAPI.rejectWithValue(error.message);
        }
    }
)