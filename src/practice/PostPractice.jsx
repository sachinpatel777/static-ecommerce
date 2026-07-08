// import React, { useState } from "react";

// export function PostPractice() {

//     const [title, setTitle] = useState("");

//     const handlePost = async () => {

//         const res = await fetch("https://dummyjson.com/products/add", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 title: title,
//                 // price: 999
//                 description: "sachin"
//             })
//         });

//         const data = await res.json();
//         console.log(data);
//     };

//     return (
//         <div>

//             <input
//                 type="text"
//                 placeholder="Enter product name"
//                 onChange={(e) => setTitle(e.target.value)}
//             />

//             <button onClick={handlePost}>
//                 Add Product
//             </button>


//         </div>
//     );
// }
import React, {useState} from "react";
export function PostPractice(){
    const [ title, setTitle]=useState("");
    // const postapi = async () => {
    //     const res = await fetch('https://dummyjson.com/products/add',{
    //         method:"POST",
    //         headers:{
    //             "Content-type":"application/json"
    //         },
    //         body:JSON.stringify({
    //             title:title,
    //             description:"sachin"
    //         })
    //     })
    //     const data = await res.json();
    //     console.log(data);
    // }
    const postapi = () => {
        fetch("https://dummyjson.com/products/add",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                title:title
            })
        })
        .then((res)=>{
            if(!res.ok){
                throw new Error("error");

            }
                return res.json();

        })
        .then((data)=>{
            console.log(data);
        })
        .catch((error)=>{
            console.log(error.message)
        })
    }
    return(
        <>
        <input type="text" placeholder="enter post value" onChange={(e)=>setTitle(e.target.value)}/>
        <button onClick={postapi}>add post data</button>
        </>
    )
}

