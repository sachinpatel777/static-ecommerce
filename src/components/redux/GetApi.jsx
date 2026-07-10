// // import React, { useEffect } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// // import { fetchProducts } from "../../redux/thunk/productThunk";

// // export default function GetApi() {
// //     const dispatch = useDispatch();

// //     const { products, loading, error } = useSelector(
// //         (state) => state.products  // this key same in ui component useselector in state
// //     );

// //     useEffect(()=>{
// //         dispatch(fetchProducts());
// //     },[dispatch]);

// //     if (loading) return <p>Loading...</p>
// //     if (error) return <p>Error.....{error}</p>

// //     return(
// //         <>
// //         {products.map((item)=>(
// //             <div key={item.id}>{item.price}</div>
// //         ))}
// //         </>
// //     )
// // }

// import React, { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { getproduct } from "../../redux/thunk/productThunk";

// export default function GetApi() {
//     const dispatch = useDispatch();

//     const { products, loading, error } = useSelector(
//         (state) => state.products
//     );

//     useEffect(() => {
//         dispatch(getproduct());
//     }, [dispatch]);

//     if (loading) return <p>Loading.......</p>
//     if (error) return <p>Errorrrrrrrrrrrrrrr</p>
//     return (
//         <>
//             {products.map((item) => (
//                 <div key={item.id}>
//                     {item.title}
//                 </div>
//             ))}
//         </>
//     )
// }
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getaxios } from "../../redux/thunk/productThunk";

export default function GetApi() {
    const dispatch = useDispatch();

    const { products, loading, error } = useSelector(
        (state) => state.products,
    )

    useEffect(() => {
        dispatch(getaxios());
    }, [dispatch])

    if (loading) return<p> loading.........</p>
    if(error) return <p> error.............</p>
    return (
        <>
        {products.map((item)=>(
            <div key={item.id}>{item.title}</div>
        ))}
        </>
    )
}