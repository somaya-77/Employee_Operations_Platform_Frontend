// import { Stats } from "@/types/dashboard.types";


// export default function Attendance({ stats }: { stats: Stats }) {

//     return (
//         <div className="rounded-xl border border-border bg-sidebar p-5">
//             <div className="flex items-center justify-between mb-3">
//                 <h2 className="text-sm font-medium">Today's Attendance</h2>
//                 <span className="text-xs text-muted-foreground">{stats.attendance.rate}%</span>
//             </div>
//             <div className="flex gap-1 h-3 rounded-full overflow-hidden">
//                 <div className="bg-emerald-500 transition-all" style={{ width: `${Math.round((stats.attendance.present_today / Math.max(stats.employees.active, 1)) * 100)}%` }} />
//                 <div className="bg-amber-500 transition-all" style={{ width: `${Math.round((stats.attendance.late_today / Math.max(stats.employees.active, 1)) * 100)}%` }} />
//                 <div className="bg-blue-500 transition-all" style={{ width: `${Math.round((stats.attendance.on_leave_today / Math.max(stats.employees.active, 1)) * 100)}%` }} />
//                 <div className="bg-muted flex-1" />
//             </div>
//             <div className="flex gap-4 mt-2">
//                 {[
//                     { label: "Present", val: stats.attendance.present_today, color: "bg-emerald-500" },
//                     { label: "Late", val: stats.attendance.late_today, color: "bg-amber-500" },
//                     { label: "On Leave", val: stats.attendance.on_leave_today, color: "bg-blue-500" },
//                     { label: "Absent", val: stats.attendance.absent_today, color: "bg-muted" },
//                 ].map((s) => (
//                     <div key={s.label} className="flex items-center gap-1.5">
//                         <div className={`w-2 h-2 rounded-full ${s.color}`} />
//                         <span className="text-xs text-muted-foreground">{s.label} ({s.val})</span>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }




import type { Stats } from "@/types/dashboard.types";

interface AttendanceMetrics {
    rate?: number;
    present_today?: number;
    late_today?: number;
    on_leave_today?: number;
    absent_today?: number;
}

type AttendanceStatsInput = Omit<Stats, "employees" | "attendance" | "leaves"> & {
    total_employees?: number;
    active_employees?: number;
    employees?: Partial<Stats["employees"]>;
    attendance?: AttendanceMetrics;
    leaves?: Partial<Stats["leaves"]>;
};

export default function Attendance({ stats }: { stats: AttendanceStatsInput }) {
    const attendance = stats.attendance;

    const activeBase = Math.max(
        stats.employees?.active ?? stats.active_employees ?? stats.total_employees ?? 1,
        1,
    );

    const presentToday = attendance?.present_today ?? stats.active_employees ?? 0;
    const lateToday = attendance?.late_today ?? 0;
    const onLeaveToday = attendance?.on_leave_today ?? 0;
    const absentToday =
        attendance?.absent_today ??
        Math.max((stats.total_employees ?? activeBase) - presentToday - onLeaveToday, 0);

    const rate =
        attendance?.rate ??
        Math.min(100, Math.round((presentToday / activeBase) * 100));

    const presentWidth = Math.round((presentToday / activeBase) * 100);
    const lateWidth = Math.round((lateToday / activeBase) * 100);
    const leaveWidth = Math.round((onLeaveToday / activeBase) * 100);

    const items = [
        { label: "Present", val: presentToday, color: "bg-emerald-500" },
        { label: "Late", val: lateToday, color: "bg-amber-500" },
        { label: "On Leave", val: onLeaveToday, color: "bg-blue-500" },
        { label: "Absent", val: absentToday, color: "bg-muted" },
    ];

    return (
        <div className="rounded-xl border border-border bg-sidebar p-5">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-medium">Today's Attendance</h2>
                <span className="text-xs text-muted-foreground">{rate}%</span>
            </div>
            <div className="flex gap-1 h-3 rounded-full overflow-hidden">
                <div
                    className="bg-emerald-500 transition-all"
                    style={{ width: `${presentWidth}%` }}
                />
                <div
                    className="bg-amber-500 transition-all"
                    style={{ width: `${lateWidth}%` }}
                />
                <div
                    className="bg-blue-500 transition-all"
                    style={{ width: `${leaveWidth}%` }}
                />
                <div className="bg-muted flex-1" />
            </div>
            <div className="flex flex-wrap gap-4 mt-2">
                {items.map((item) => (
                    <div key={item.label} className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${item.color}`} />
                        <span className="text-xs text-muted-foreground">
                            {item.label} ({item.val})
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}