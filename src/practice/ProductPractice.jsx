// import React, { useState } from "react";
// import { useEffect } from "react";
// export function ProductPractice() {

//     const [productData, setproductData] = useState([]);
//     useEffect(() => {
//         const getproduct = async () => {
//             const res = await fetch("https://dummyjson.com/products");
//             const data = await res.json();
//             console.log(data);
//             setproductData(data.products);
//         }
//         getproduct();
//     }, []);
//     return (
//         <>
//             {productData.map((item) => (
//                 <div key={item.id}>
//                     {/* <h1>                {item.reviews[0]?.comment}</h1> */}
//                     {item.reviews && item.reviews.map((review, index) => (
//                         <div key={index}>
//                             <p>Rating: {review.rating}</p>
//                             <p>Comment: {review.comment}</p>
//                             <p>Name: {review.reviewerName}</p>
//                         </div>
//                     ))}
//                 </div>
//             ))}
//         </>
//     )
// }
// import React, { useEffect, useState } from "react";

// export function ProductPractice() {
//     const [productData, setProductData] = useState([]);
//     // useEffect(() => {
//     //     const getdata = async () => {
//     //         const res = await fetch("https://dummyjson.com/products");
//     //         const data = await res.json();
//     //         console.log(data);
//     //         setProductData(data.products);
//     //     }
//     //     getdata();
//     // }, [])
//     useEffect(() => {
//         fetch("https://dummyjson.com/products")
//             .then((res)=>res.json())
//             .then((data)=>{
//                 console.log(data);
//                 setProductData(data.products)
//             })
//             .catch((error)=>{
//                 console.log("error", error)
//             })
//     },[])
//     return (
//         <>
//             {productData.map((item) => (
//                 <div key={item.id}>
//                     <h1>
//                         {item.description}
//                     </h1>
//                     {item.reviews && item.reviews.map((review, index) => (
//                         <div key={index}>
//                             <h1>
//                                 {review.comment}
//                             </h1>
//                         </div>
//                     ))}
//                 </div>
//             ))}
//         </>
//     )
// }


import React, { useEffect, useState } from "react";
export function ProductPractice() {
    const [product, setProduct] = useState([]);
    // useEffect(() => {
    //     const getapi = async () => {
    //         const res = await fetch("https://dummyjson.com/products")
    //         const data = await res.json();
    //         console.log(data);
    //         setProduct(data.products);
    //     }
    //     getapi()
    // }, []);
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((res)=> res.json())
        .then ((data)=>{
             console.log(data);
            setProduct(data.products);
        })
        .catch((error)=> error.message)

    },[])
    return (
        <>
            {product.map((item) => (
                <div key={item.id}>
                    <h1>
                        {item.description}
                    </h1>
                </div>
            ))}
        </>
    )
}