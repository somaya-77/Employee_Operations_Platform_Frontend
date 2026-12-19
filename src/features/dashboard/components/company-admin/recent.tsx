"use client";

import Link from "next/link";
import type { RecentData } from "@/types/dashboard.types";

interface RecentUserItem {
    id: string;
    first_name?: string | null;
    last_name?: string | null;
    email?: string | null;
    role?: string | null;
    is_active?: boolean;
    created_at?: string;
    department?: { name?: string | null } | null;
}

interface LeaveRequestItem {
    id: string;
    status?: string;
    leave_type?: string;
    days_count?: number;
    employee?: {
        first_name?: string | null;
        last_name?: string | null;
    } | null;
}

type RecentInput =
    | RecentUserItem[]
    | (Partial<RecentData> & {
          employees?: RecentUserItem[];
          leaves?: LeaveRequestItem[];
      })
    | null
    | undefined;

const LEAVE_STATUS = {
    pending: {
        label: "Pending",
        cls: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    approved: {
        label: "Approved",
        cls: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    rejected: {
        label: "Rejected",
        cls: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
    cancelled: {
        label: "Cancelled",
        cls: "bg-muted text-muted-foreground",
    },
} as const;

function getInitials(first?: string | null, last?: string | null) {
    const f = first?.trim()?.[0] ?? "";
    const l = last?.trim()?.[0] ?? "";
    return (f + l).toUpperCase() || "—";
}

function formatShortDate(dateValue?: string) {
    if (!dateValue) return "—";
    const parsed = new Date(dateValue);
    if (Number.isNaN(parsed.getTime())) return "—";
    return parsed.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
    });
}

export default function Recent({ recent }: { recent: RecentInput }) {
    const employees: RecentUserItem[] = Array.isArray(recent)
        ? recent
        : Array.isArray(recent?.employees)
          ? recent.employees
          : [];

    const leaves: LeaveRequestItem[] = Array.isArray(recent)
        ? []
        : Array.isArray(recent?.leaves)
          ? recent.leaves
          : [];

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent employees */}
            <div className="rounded-xl border border-border bg-sidebar p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-medium">Recently Added Employees</h2>
                    <Link
                        href="/employees"
                        className="text-xs text-muted-foreground hover:text-primary transition"
                    >
                        View all →
                    </Link>
                </div>

                {employees.length === 0 ? (
                    <p className="text-xs text-muted-foreground py-4">
                        No recent employees to display.
                    </p>
                ) : (
                    <div className="divide-y divide-border">
                        {employees.map((emp) => {
                            const fullName =
                                [emp.first_name, emp.last_name].filter(Boolean).join(" ") ||
                                emp.email ||
                                "Unknown user";

                            return (
                                <div
                                    key={emp.id}
                                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                                >
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-medium text-primary shrink-0">
                                        {getInitials(emp.first_name, emp.last_name)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{fullName}</p>
                                        <p className="text-xs text-muted-foreground truncate">
                                            {emp.department?.name ?? emp.role ?? "—"}
                                        </p>
                                    </div>
                                    <span className="text-xs text-muted-foreground shrink-0">
                                        {formatShortDate(emp.created_at)}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Pending leaves */}
            <div className="rounded-xl border border-border bg-sidebar p-5">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-medium">Recent Leave Requests</h2>
                    <Link
                        href="/dashboard/leaves"
                        className="text-xs text-muted-foreground hover:text-primary transition"
                    >
                        View all →
                    </Link>
                </div>

                {leaves.length === 0 ? (
                    <p className="text-xs text-muted-foreground py-4">
                        No recent leave requests available yet.
                    </p>
                ) : (
                    <div className="divide-y divide-border">
                        {leaves.map((req) => {
                            const statusKey = (req.status ?? "pending") as keyof typeof LEAVE_STATUS;
                            const st = LEAVE_STATUS[statusKey] ?? LEAVE_STATUS.pending;
                            const empName = req.employee
                                ? [req.employee.first_name, req.employee.last_name]
                                      .filter(Boolean)
                                      .join(" ") || "Employee"
                                : "Employee";

                            return (
                                <div
                                    key={req.id}
                                    className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                                >
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium truncate">{empName}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {req.leave_type ?? "Leave"} · {req.days_count ?? 0} days
                                        </p>
                                    </div>
                                    <span
                                        className={`text-xs px-2 py-0.5 rounded-full font-medium ${st.cls}`}
                                    >
                                        {st.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}