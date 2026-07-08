const BASE_URL = "https://dummyjson.com/products";

export const GetProduct = async () => {
    const res = await fetch(BASE_URL)
    const data = await res.json();
    console.log(data);
    return data.products;
};