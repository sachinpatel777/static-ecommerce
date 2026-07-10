// import axios from "axios";
// import { POSTAPI } from "../api/Api";

// const POST_API = POSTAPI;

// export const postproductapi = async (productData) => {
//     const res = await axios.post(POSTAPI,productData);
//     return res.data;
// }



import axios from "axios";
import { POSTAPI } from "../api/Api";

export const postaxiosapi = async (senddata) => {
    const res = await axios.post(POSTAPI, senddata);
    return res.data;
}