import axios from "axios";
import { PUTAPI } from "../api/Api";

export const putproductapi = async (PUTPRO) => {
    const res = await axios.put(PUTAPI,PUTPRO);
    return res.data;
}