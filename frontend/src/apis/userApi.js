import api from "./axiosClient";


export const loginUser = async (formData) => {

    const response = await api.post("/api/auth/login", formData)

    return response.data;

}


export const registerUser = async (formData) => {

    const response = await api.post("/api/auth/register", formData)

    return response.data;

}


export const forgetPassword = async (email) => {

    const response = await api.post("/api/auth/forgetPass", email)

    return response.data;

}


export const verifyOtp = async (data) => {

    const response = await api.post("/api/auth/verifyOtp", data)

    return response.data;

}


export const getOtpTimer = async (data) => {

    const response = await api.post("/api/auth/getOtpTimer", data)

    return response.data;

}

export const updatePass = async (data) => {

    const response = await api.post("/api/auth/updatePass", data)

    return response.data;

}



export const getUserProfileApi = async () => {

    const response = await api.get("/api/users/profile")

    return response.data;

}


export const updateUserAccount = async (updateData) => {

    const response = await api.post("/api/users/update", updateData)

    return response.data;

}


export const updateUserPassword = async (updateData) => {

    const response = await api.post("/api/users/changepassword", updateData)

    return response.data;

}