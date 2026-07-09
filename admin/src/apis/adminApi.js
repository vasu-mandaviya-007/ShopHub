import api from "./axiosClient";


export const sendOtp = async (email) => {

    const response = await api.post("/api/admin/auth/send-otp", { email })

    return response.data;

}

export const verifyOtp = async (data) => {

    const response = await api.post("/api/admin/auth/verify-otp", data)

    return response.data;

}


export const getProfile = async () => {

    const response = await api.get("/api/admin/auth/me");

    return response.data;

}


export const updateProfile = async (updateData) => {

    const response = await api.put("/api/admin/auth/update", updateData);

    return response.data;


}


export const getAppearance = async () => {


    const response = await api.get("/api/admin/settings/appearance-settings");

    return response.data;

}

export const updateAppearance = async (updateData) => {


    const response = await api.put("/api/admin/settings/appearance-settings", updateData);

    return response.data;

}


export const getStoreSettings = async () => {


    const response = await api.get("/api/admin/settings/store-settings");

    return response.data;

}

export const updateStoreSettings = async (updateData) => {


    const response = await api.put("/api/admin/settings/store-settings", updateData);

    return response.data;

}


export const getNotificationSettings = async () => {


    const response = await api.get("/api/admin/settings/notification-settings");

    return response.data;

}

export const updateNotificationSettings = async (updateData) => {


    const response = await api.put("/api/admin/settings/notification-settings", updateData);

    return response.data;

}


export const exportData = async () => {

    const response = await api.get('/api/admin/settings/export-data', { responseType: 'blob' });

    return response;

}


export const clearCache = async () => {

    const response = await api.post("/api/admin/settings/clear-cache");

    return response.data;

}


export const deleteAccount = async () => {

    const response = await api.delete("/api/admin/delete-account");

    return response.data;

}



export const globalSearch = async (debounced) => {

    const response = await api.get(`/api/admin/auth/global-search?q=${debounced}`);

    return response.data;

}