// import axios from "axios";
// import { API } from "../api/Api";

// // const API_URL = "https://dummyjson.com/products";
// const API_URL = API;

// export const fetchProductsAPI = async () => {
//     const res = await axios.get(API_URL);
//     return res.data.products;
// }

// // call api
import axios from "axios";
import { API } from "../api/Api";

const API_URL = API;

export const getaxiosapi = async () => {
    const res = await axios.get(API_URL);
    return res.data.products;
}
