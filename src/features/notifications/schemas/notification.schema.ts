import { NotificationChannel, NotificationTarget, NotificationType } from "@/types/notification.type";
import { z } from "zod";

export const NotificationSchema = z.object({
    title: z.string().min(1, "Notification title is required"),

    message: z.string().min(1, "Message is required"),

    type: z.nativeEnum(NotificationType),

    channel: z.nativeEnum(NotificationChannel),

    target_role: z.nativeEnum(NotificationTarget),

});

export const NotificationDefaultValue: NotificationSchemaType = {
    title: "",
    message: "",
    type: NotificationType.INFO,
    channel: NotificationChannel.IN_APP,
    target_role: NotificationTarget.ALL
};

export type NotificationSchemaType = z.infer<typeof NotificationSchema>;