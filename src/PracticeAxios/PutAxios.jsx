import axios from "axios";
import React, { useState } from "react";
import { Loader } from 'lucide-react';

export function PutAxios() {
    const [title, setTitle] = useState("");
    const [loader, setLoader] = useState(false);
    const putaxios = async () => {
        if (!title.trim()) {
            alert("Enter title");
            return;
        }

        setLoader(true);
        try {
            const res = await axios.put("https://dummyjson.com/products/1", { title: title })
            console.log(res.data);
            setTitle("");
        } catch (error) {
            console.log("errorrr", error);
        }
        // } finally {
        //     setLoader(false);
        // }

        setTimeout(() => {
            setLoader(false);
        }, 10000);

    }


    return (
        <>
            {loader && (
                <p> <Loader className="animate-spin" /></p>
            )}
            <input type="text" placeholder="Enter" value={title} onChange={(e) => setTitle(e.target.value)} />
            <button onClick={putaxios}>{loader ? <Loader className="animate-spin" /> : "Enter"}</button>
        </>
    )
}