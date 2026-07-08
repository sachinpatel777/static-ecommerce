import axios from "axios";
import React, { useState } from "react";
export function DeleteAxios() {
    const deleteaxios = async () => {
        // try {
        //     const res = await axios.delete("https://dummyjson.com/products/1777777777");
        //     console.log(res.data);
        //     if (res.status === 200) {
        //         alert("delete item");
        //     }
        // } catch (error) {
        //     console.log("errorrr", error);
        //     alert("error");
        // }
        axios.delete("https://dummyjson.com/products/1")
        .then(res => {
            console.log(res);
            alert("delete done")
        })
        .catch(error =>{
            console.log("errrorr",error);
            alert("error in delete")
        })
    }
    

    return (
        <>
            <button onClick={deleteaxios}>Delete</button>
        </>
    )
}