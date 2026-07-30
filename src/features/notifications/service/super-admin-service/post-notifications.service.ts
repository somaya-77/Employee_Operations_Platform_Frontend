import { axiosServer } from "@/lib/axiosServer";

export type PostNotification = {
    title: string;
    body: string;
    target_role: string | null;
}
export async function postSuperAdminNotificationsService(data: PostNotification) {
    try {
        const api = await axiosServer();

        const response = await api.post("/super-admin/notifications", data);

        return response.data;
    } catch (error) {

        return null;
    }
}