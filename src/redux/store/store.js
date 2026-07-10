// import { configureStore } from "@reduxjs/toolkit";
// import productReducer from "../slice/productSlice";

// export const store = configureStore({
//     reducer:{
//         products: productReducer,  // this key same in ui component useselector in state
//     },
// });

import { configureStore } from "@reduxjs/toolkit";
import productReducer from "../slice/productSlice";
import postreducer from "../slice/postproductSlice";
import patchreducer from "../slice/patchSlice"; 
import putreducer from "../slice/putSlice";
import deletereducer from "../slice/deleteSlice";
// import postproduct from "../slice/productSlice";

export const store = configureStore({
    reducer: {
        products: productReducer,
        postproducts: postreducer,
        patch: patchreducer,
        put:putreducer,
        delete:deletereducer,
    }
})

