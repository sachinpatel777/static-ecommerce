import axios from "axios";
import { DELETEAPI } from "../api/Api";

export const deleteproductapi = async () => {
    const res = await axios.delete(DELETEAPI);
    return res.data;
}