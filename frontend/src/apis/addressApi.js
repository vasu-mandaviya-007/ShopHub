import api from "./axiosClient"


export const getAddress = async () => {

    const response = await api.get("/api/address/get")

    return response.data;

}
 

export const updateAddress = async (id, updateData) => {

    const response = await api.put(`/api/address/update/${id}`, updateData)

    return response.data;

}


export const addAddress = async (data) => {

    const response = await api.post("/api/address/add", data);

    return response.data;

}


export const deleteAddress = async (id) => {

    const response = await api.delete(`/api/address/delete/${id}`)

    return response.data;

}
