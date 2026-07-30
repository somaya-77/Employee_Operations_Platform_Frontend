"use server";

import { revalidatePath } from "next/cache";
import { PostNotification, postSuperAdminNotificationsService } from '../../service/super-admin-service/post-notifications.service';

export async function sendNotificationAction(formData: PostNotification) {
    try {
        const payload = {
            ...formData,
            target_role: formData.target_role || null,
        };

        await postSuperAdminNotificationsService(payload);

        revalidatePath("/notifications");

        return { success: true, message: "Notification sent successfully" };
    } catch (error: any) {
        return {
            success: false,
            error: error?.response?.data?.message || "Failed to send notification",
        };
    }
}