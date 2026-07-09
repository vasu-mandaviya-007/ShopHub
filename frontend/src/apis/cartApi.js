import api from "./axiosClient";



export const getCartItemsApi = async () => {

    const response = await api.post("/api/cart/getcartitem");

    return response.data;

}


export const addToCartApi = async (itemid) => {

    const response = await api.post("/api/cart/addtocart", itemid);

    return response.data;

}

export const removeFromCartApi = async (itemid) => {

    const response = await api.post("/api/cart/removefromcart", itemid);

    return response.data;

}


export const updateQuantityCartApi = async (itemId, action) => {

    const response = await api.post("/api/cart/updateQuantity", { itemId, action });

    return response.data;

}


export const applyPromo = async (payload) => { 

    const response = await api.post("/api/cart/apply-promo", payload); 

    return response.data;

}


export const removePromo = async () => { 

    const response = await api.delete("/api/cart/remove-promo"); 

    return response.data;

}
