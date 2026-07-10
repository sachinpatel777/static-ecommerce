// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { postproduct } from "../../redux/thunk/postproductThunk";

// export function PostApi() {
//     const dispatch = useDispatch();
//     const [title, setTitle] = useState("");

//     // const handleSubmit = (e) => {
//     const handleSubmit = () => {
//         // e.preventDefault();

//         const newProduct = {
//             title: title,
//         };

//         dispatch(postproduct(newProduct)); // ✅ send data
//     };

//     return (
//         // <form onSubmit={handleSubmit}>
//         <>
//             <input
//                 type="text"
//                 placeholder="Enter product title"
//                 value={title}
//                 onChange={(e) => setTitle(e.target.value)}
//             />
//             <button type="submit" onClick={handleSubmit}>Add Product</button>
//             {/* </form> */}
//         </>

//     );
// }


import { useState } from "react";
import React from "react";
import { useDispatch } from "react-redux";
import { postaxios } from "../../redux/thunk/postproductThunk";

export function PostApi() {
    const dispatch = useDispatch();
    const [title, setTitle]= useState("");
    const axioscall = () => {
        const call = {
            title: title
        }
        dispatch(postaxios(call));
    }


    return (
        <>
    <input type="text" placeholder="enter axios title" onChange={(e)=>setTitle(e.target.value)}/>
    <button onClick={axioscall}> enter </button>
        </>
    )
}