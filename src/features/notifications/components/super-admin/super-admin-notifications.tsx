import NotificationList from "./notifications-list";
import ModalFormNotifications from "./super-admin-modal-form";
import { getSuperAdminNotificationsService } from "../../service/super-admin-service/get-notifications.service";


export default async function SuperAdminNotifications() {
    // Notifications data
    const notificationsData = await getSuperAdminNotificationsService();

    return (
        <div className="space-y-6">
            {/* Send form modal */}
            <ModalFormNotifications />

            {/* Notifications list */}
            <NotificationList notifications={notificationsData} />
        </div>
    )
}