import React, { useState, useEffect } from "react";
import axios from "axios";
import { LoaderCircle } from 'lucide-react';
export function GetAxios() {
    const [product, setProductData] = useState([]);
    const [ loading, setLoading] = useState(true);
    useEffect( () => {
        const getAxios = async () => {
            // try{
            // const res = await axios.get("https://dummyjson.com/products");
            // console.log(res.data);
            // setProductData(res.data.products);
            // }catch(error){
            //     console.log("ERROR",error);
            // }finally{
            //     setLoading(false);
            // }

            axios.get("https://dummyjson.com/products")
            .then(res =>{
                // alert("get complate");
                console.log(res.data);
                setProductData(res.data.products);
                setLoading(false);
            })
            .catch(error =>{
                alert("error done");
                console.log("error done");
                setLoading(false);

            })
        }

        getAxios();
    },[]);

    if(loading) return <p>Loading....  <LoaderCircle  className="animate-spin"/></p>
    if(!product.length) return <p>No Products</p>
    return (
        <>
        {product.map((item)=>(
            <div key={item.id}>
                <h1>
                    {item.title}
                </h1>
            </div>
        ))}
        </>
    )
}