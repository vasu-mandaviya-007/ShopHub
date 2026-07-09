

import api from "./axiosClient";


export const createPromoCode = async (payload) => {
    const response = await api.post('/api/promo/admin/promo', payload);
    return response.data;
};


export const deletePromoCode = async (id) => {
    const response = await api.delete(`/api/promo/admin/promo/${id}`);
    return response.data;
};


export const updatePromoCode = async (id, payload) => {
    const response = await api.put(`/api/promo/admin/promo/${id}`, payload);
    return response.data;
};


export const listPromoCodes = async () => {
    const response = await api.get('/api/promo/admin/promo');
    return response.data;
};


export const deactivatePromoCode = async (id) => {
    const response = await api.patch(`/api/promo/admin/promo/${id}/deactivate`);
    return response.data;
};


export const reactivatePromoCode = async (id) => {
    const response = await api.patch(`/api/promo/admin/promo/${id}/activate`);
    return response.data;
};