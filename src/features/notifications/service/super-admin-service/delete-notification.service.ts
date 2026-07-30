import { axiosServer } from "@/lib/axiosServer";

export async function deleteSuperAdminNotificationsService(id: string) {
    try {
        const api = await axiosServer();

        const response = await api.delete(`/super-admin/notifications/${id}`);


        return { success: true, data: response.data.data };
    } catch (error: any) {
        const message = error.response?.data?.message || "Failed to delete notification";
        return { success: false, message };
    }
}