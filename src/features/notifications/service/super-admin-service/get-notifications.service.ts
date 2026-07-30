import { axiosServer } from "@/lib/axiosServer";

export async function getSuperAdminNotificationsService() {
    try {
        const api = await axiosServer();

        const response = await api.get("/super-admin/notifications");

        return response.data.data;
    } catch (error) {

        return null;
    }
}