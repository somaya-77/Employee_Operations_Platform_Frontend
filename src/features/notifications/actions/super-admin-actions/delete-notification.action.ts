"use server";

import { authOptions } from "@/auth";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { deleteSuperAdminNotificationsService } from "../../service/super-admin-service/delete-notification.service";


export async function deleteNotificationAction(id: string) {
    const session = await getServerSession(authOptions);
    if (!session) return { success: false, message: "Unauthorized" };

    const result = await deleteSuperAdminNotificationsService(id);
    
    if (result.success) {
        revalidatePath("/notifications");
        return { success: true, data: result.data };
    }
    
    return { success: false, message: result.message };
}