"use client";

import { toast } from "sonner";
import { timeAgo } from "@/lib/utils";
import { useState, useTransition } from "react";
import { Bell, Trash2, Loader2 } from "lucide-react";
import { NotificationData } from "@/types/notification.type";
import { CHANNEL_LABELS, ROLE_LABELS, TYPE_CONFIG } from "@/lib/constance/dashboard";
import { deleteNotificationAction } from "../../actions/super-admin-actions/delete-notification.action";

export default function NotificationList({ notifications }: { notifications: NotificationData[] }) {
    const [isPending, startTransition] = useTransition();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    // handle delete
    const handleDelete = (id: string) => {
        setDeletingId(id);
        startTransition(async () => {
            const res = await deleteNotificationAction(id);
            if (res?.success) {
                toast.success(res.message || "Notification deleted");
            } else {
                toast.error("Failed to delete notification");
            }
            setDeletingId(null);
        });
    };

    if (!notifications || notifications.length === 0) {
        return (
            <div className="rounded-xl border border-border bg-sidebar overflow-hidden p-16 text-center text-muted-foreground">
                <Bell className="w-8 h-8 mx-auto mb-3 opacity-30" />
                <p className="text-sm">No notifications found</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-border bg-sidebar overflow-hidden">
            <div className="divide-y divide-border">
                {notifications.map((n: NotificationData) => {
                    const cfg = TYPE_CONFIG[n.type];
                    const Icon = cfg.icon;
                    const isDeletingThis = isPending && deletingId === n.id;

                    return (
                        <div 
                            key={n.id} 
                            className={`flex items-start gap-4 p-4 hover:bg-muted/20 transition-colors ${
                                isDeletingThis ? "opacity-50 pointer-events-none" : ""
                            }`}
                        >
                            <div className={`w-9 h-9 rounded-lg ${cfg.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                                <Icon className={`w-4 h-4 ${cfg.cls}`} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-1">
                                    <span className="text-sm font-medium">{n.title}</span>
                                    <span className={`text-xs px-2 py-0.5 rounded-full ${cfg.bg} ${cfg.cls} font-medium`}>
                                        {cfg.label}
                                    </span>
                                    <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                        {CHANNEL_LABELS[n.channel]}
                                    </span>
                                    {n.target_role && (
                                        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                            {ROLE_LABELS[n.target_role] ?? n.target_role}
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-muted-foreground">{n.message}</p>
                                <p className="text-xs text-muted-foreground/60 mt-1.5">{timeAgo(n.created_at)}</p>
                            </div>

                            <button 
                                onClick={() => handleDelete(n.id)}
                                disabled={isPending}
                                className="text-muted-foreground hover:text-rose-500 transition p-1 rounded shrink-0 disabled:opacity-50"
                            >
                                {isDeletingThis ? (
                                    <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
                                ) : (
                                    <Trash2 className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}