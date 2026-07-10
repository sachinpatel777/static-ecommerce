import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { patchproduct } from "../../redux/thunk/patchThunk";

export function PatchApi() {
    const [title,setTitle]= useState("");
    const dispatch = useDispatch();

    const patchcall = ()=>{
       dispatch(patchproduct({title:title}))
    }
    return (
        <>
        <input type="text" placeholder="enter patch title" value={title} onChange={(e)=>setTitle(e.target.value)} />
        <button onClick={patchcall}>enter</button>
        </>
    )
}