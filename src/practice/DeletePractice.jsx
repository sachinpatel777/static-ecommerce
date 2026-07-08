import React from "react";
import { useState } from "react";
export function DeletePractice() {
    // const [title , setTitle]= 
    // const deleteapi = async () => {
    //     const res = await fetch("https://dummyjson.com/products/1", {
    //         method: "DELETE",
    //         headers: {
    //             "Content-Type": "application/json"
    //         },
    //         // body
    //     })
    //     if (!res.ok) {
    //         console.log("error");
    //         return;
    //     }else{
    //         console.log("succes");
    //         return;
    //     }
    //     const data =await res.json();
    //     console.log(data)
    // }
    // const deleteapi =  () =>{
    //     fetch("https://dummyjson.com/products/1",{
    //         method:"DELETE"
    //     })
    //     .then((res)=>{
    //         if(!res.ok){
    //             throw new Error("error");
    //         }
    //         return res.json();
    //     })
    //     .then((data)=>{
    //         console.log(data);
    //     })
    //     .catch((error)=>{
    //         console.log(error.message);
    //     });
    // };
    const deleteapi = () => {
        fetch("https://dummyjson.com/products/1", {
            method: "delete"
        }).then((res) => {
            if (!res.ok) {
                throw new Error("error");
            }
            return res.json();
        })
            .then((data) => {
                console.log(data)
            })
            .catch((error) => {
                console.log(error.message)
            })
    }
    return (
        <>
            <button onClick={deleteapi}>delete</button>
        </>
    )
}