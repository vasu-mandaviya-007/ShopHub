import api from "../../../apis/axiosClient";

export const getDashboardData = async () => {

    const response = await api.get("/api/admin/dashboard/summary")

    return response.data;

}