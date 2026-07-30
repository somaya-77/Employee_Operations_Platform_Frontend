export enum NotificationType {
    INFO = "info",
    WARNING = "warning",
    ERROR = "error",
    SUCCESS = "success",
}

export enum NotificationChannel {
    IN_APP = "in_app",
    EMAIL = "email",
    BOTH = "both",
}

export enum NotificationTarget {
    ALL = "all",
    COMPANY_ADMIN = "company_admin",
    MANAGER = "manager",
    EMPLOYEE = "employee",
}

export interface NotificationData {
    id: string;
    title: string;
    message: string;
    type: NotificationType;
    channel: NotificationChannel;
    target_role: NotificationTarget;
    company_id: string | null;
    sent_at: string | null;
    created_at: string;
}