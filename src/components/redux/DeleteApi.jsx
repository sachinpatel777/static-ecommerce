import React from "react";
import { useDispatch } from "react-redux";
import { deleteproduct } from "../../redux/thunk/deleteThunk";
export function DeleteApi() {
    const dispatch = useDispatch();
    const handleDelete = ()=>{
        dispatch(deleteproduct());
    }
    return (
        <>
            <button onClick={handleDelete}>delete</button>
        </>
    )
}