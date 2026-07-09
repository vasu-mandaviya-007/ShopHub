import api from "../../../apis/axiosClient";

export const getAllCustomers = async () => {

    const response = await api.get("/api/users/allusers")

    return response.data;

}

export const deleteCustomer = async (customerId) => {

    const response = await api.delete(`/api/users/admin/delete/${customerId}`);

    return response.data;

}

export const updateCustomer = async (customerId, updateData) => {

    const response = await api.put(`/api/users/admin/update/${customerId}`, updateData);

    return response.data;

}