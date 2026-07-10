import axios from "axios";
import { PATCHAPI } from "../api/Api";

export const patchproductapi = async (changeproduct) => {
    const res = await axios.patch(PATCHAPI,changeproduct);
    return res.data;
}