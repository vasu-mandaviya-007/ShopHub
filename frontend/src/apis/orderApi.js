import api from "./axiosClient";


export const createCheckoutSession = async (data) => {

    const response = await api.post("/api/stripe/create-checkout-session", data)

    return response.data;

}


export const verifyPayment = async (data) => {

    const response = await api.post("/api/stripe/verify-payment", data)

    return response.data;

}

export const placeOrder = async (orderData) => {

    const response = await api.post("/api/orders/place", orderData);

    return response.data;

}

export const cancelOrder = async (id) => {

    const response = await api.post(`/api/orders/${id}/cancel`);

    return response.data;

}

export const getMyorders = async () => {

    const response = await api.get("/api/orders/myorders");

    return response.data;

}


export const getOrderDetails = async (id) => {

    const response = await api.get(`/api/orders/${id}`);

    return response.data;

}