import React, { useState } from "react";
import axios from "axios";
import { LoaderPinwheel } from 'lucide-react';

export function PostAxios() {

    const [title, setTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const postapi = async () => {
        setLoading(true);

        try {
            const res = await axios.post("https://dummyjson.com/products/add", { title: title, description: "ddd" });
            console.log(res.data);
            setTitle("");
        } catch (error) {
            console.log(error);
        } finally {
            console.log("loading");
            setLoading(false);
            return;
        }

    }
    // if (loading) return <p>Loading.... <LoaderPinwheel className="animate-spin"/></p>
    return (
        <>
            {loading && (
                <p>
                    <LoaderPinwheel className="animate-spin"/>
                </p>
            )}
            <input type="text" placeholder="enter post axios text" value={title} onChange={(e) => setTitle(e.target.value)} />
            <button onClick={postapi}>{loading ? <LoaderPinwheel className="animate-spin" /> : "Enter"}</button>
        </>
    )
}