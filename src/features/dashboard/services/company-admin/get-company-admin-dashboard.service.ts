import axios from "axios";
import { axiosServer } from "@/lib/axiosServer";

export async function getCompanyAdminDashboard() {
    try {
        const api = await axiosServer();
        const response = await api.get("/company-admin/dashboard");
        return response.data?.data ?? response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(
                "DASHBOARD FETCH ERROR:",
                error.response?.status,
                error.response?.data,
            );
        } else {
            console.error("DASHBOARD FETCH ERROR:", error);
        }
        throw error;
    }
}