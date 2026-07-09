import api from "./axiosClient";



export const getStoreSettings = async () => {  

    const response = await api.get("/api/admin/settings/public/store-settings");

    return response.data;

}