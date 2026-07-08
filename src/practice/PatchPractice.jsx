import React, { useState } from "react";
export function PatchPractice() {
    const [title, setTitle] = useState("");
    const patchapi = async () => {
        const res = await fetch("https://dummyjson.com/products/1", {
            method: "PATCH",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                title: title,

            })
        })
        if (!res.ok) {
            console.log("error");
            return;
        }

        const data = await res.json();
        console.log(data);


    }
    return (
        <>
            <input type="text" placeholder="enter patch data" onChange={(e) => setTitle(e.target.value)} />
            <button onClick={patchapi}>send patch data</button>
        </>
    )
}