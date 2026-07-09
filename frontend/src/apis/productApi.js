import api from "./axiosClient";



export const getAllProducts = async () => {

    const response = await api.get("/api/products/allproducts");

    return response.data;

}

export const getProductDetails = async (id) => {

    const response = await api.get(`/api/products/${id}`); 

    return response.data;

}


export const getPopularInWomen = async () => {

    const response = await api.get("/api/products/popularinwomen");

    return response.data;

}


export const getNewCollections = async () => {

    const response = await api.get("/api/products/newcollections");

    return response.data;

}