import { useState } from "react";
import React from "react";
export function PutProduct (){
    const [title, setTitle]= useState("");
    const putapi = async () =>{
        const res = await fetch("https://dummyjson.com/products/1",{
            method:"PUT",
            headers:{
                "Content-type":"application/json"
            },
            body: JSON.stringify({
                title: title,
                description:"sachin put api hogya"
            })
        })
        const data = await res.json();
        console.log(data);
        if(!res.ok){
            console.log("error error")
        }
    }
    return(
        <>
        <input type="text" placeholder="add put item" onChange={(e)=>setTitle(e.target.value)}/>
        <button onClick={putapi}>chnage item</button>
        </>
    )
}