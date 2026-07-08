import axios from "axios";
import React, { useState } from "react";
export function PatchAxios() {
    const [price, setPrice] = useState("");
    const [loader, setLoader] = useState(false);
    const patchaxios = async () => {
        // setLoader(true);
        // try{
        //     const res = await axios.patch("https://dummyjson.com/products/1", {price:Number(price)});
        //     console.log(res.data);
        //     // setPrice("");
        // }catch(error){
        //     console.log("errorrrr", error);
        // }finally{
        //     setLoader(false);
        // }
        // if(!Number(price)){
        //     alert("enter only number");
        //     return;
        // }else{
        //     alert("perfect enter number");
        //     return;
        // }
        axios.patch("https://dummyjson.com/products/1", { price: Number(price) })
            .then(res => {
                console.log("complate patch")
                alert("complete patch")
            })
            .catch(error => {
                console.log("error patch")
                alert("error patch")
            })
    }
    return (
        <>
            <input type="text" placeholder="enter patch" onChange={(e) => setPrice(e.target.value)} />
            <button onClick={patchaxios}>enter</button>
        </>
    )
}