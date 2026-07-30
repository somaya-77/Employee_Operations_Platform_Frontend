import { ROLES } from "@/types";
import { authOptions } from "@/auth";
import { getServerSession } from "next-auth";
import SuperAdminNotifications from "@/features/notifications/components/super-admin/super-admin-notifications";


export default async function NotificationsPage() {
    // Get the session on the server side
    const session = await getServerSession(authOptions);

    // Role-based rendering logic
    const role = session?.user?.role as string;

    return (
        <div className="">
            {role === ROLES.SUPER_ADMIN && (
                <SuperAdminNotifications />
            )}
            {/* {role === ROLES.COMPANY_ADMIN && (
                    <CompanyAdminDashboard />
                )} */}
        </div>
    )

}

