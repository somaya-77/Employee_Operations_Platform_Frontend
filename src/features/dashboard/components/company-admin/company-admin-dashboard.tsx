
import Recent from "./recent";
import Attendance from "./attendance";
import StatsGrid from "../super-admin/StatsGrid";
import HeaderDashboard from "../header-dashboard";
import { getCompanyAdminStatsConfig } from "@/lib/constance/dashboard";

import { getCompanyAdminDashboard } from "../../services/company-admin/get-company-admin-dashboard.service";

export default async function CompanyAdminDashboard() {
    // Get data
    const payload = await getCompanyAdminDashboard();
    const dashboardData = payload?.data ?? payload;
    if (!dashboardData?.stats) {
        return (
            <div className="p-6 text-sm text-muted-foreground">
                تعذر تحميل بيانات لوحة التحكم حاليًا. أعد المحاولة أو تحقق من صلاحيات الحساب.
            </div>
        );
    }
    
    const { stats, recent = [] } = dashboardData;
    console.log("dashboardData",stats)
    const cards = getCompanyAdminStatsConfig(stats);
    return (
        <div className="space-y-8">
            {/*  Header  */}
            <HeaderDashboard />

            {/*  Stats  */}
            <StatsGrid cards={cards} />

            {/* Attendance bar */}
            <Attendance stats={stats} />

            {/* Recent */}
            <Recent recent={recent} />
        </div>
    )
}