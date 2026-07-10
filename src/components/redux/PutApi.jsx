import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { putproduct } from "../../redux/thunk/putThunk";

export function PutApi(){
    const [title, setTitle] = useState("");
    const dispatch = useDispatch();

    const putcall = ()=>{
        const res = {
            title:title
        };
        dispatch(putproduct(res));
        console.log("done",res);
    }
    return(
        <>
        <input type="text"  placeholder="enter PUT item" value={title} onChange={(e)=>setTitle(e.target.value)}/>
        <button onClick={putcall}>enter</button>
        </>
    )
}