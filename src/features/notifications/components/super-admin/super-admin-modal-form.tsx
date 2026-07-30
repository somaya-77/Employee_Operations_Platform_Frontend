"use client";

import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { startTransition, useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Bell, CheckCircle, Send } from "lucide-react";
import { sendNotificationAction } from "../../actions/super-admin-actions/post-notification.action";
import { NotificationDefaultValue, NotificationSchema, NotificationSchemaType } from "../../schemas/notification.schema";
import Form from "@/components/shared/forms/form";
import { notificationsInputs } from "@/lib/constance/forms";
import { Button } from "@/components/ui/button";
import SelectType from "@/components/shared/forms/select-type";

export default function ModalFormNotifications() {
    const [showForm, setShowForm] = useState(false);
    const [isPending, startTransition] = useTransition();

    // form
    const form = useForm<NotificationSchemaType>({
        resolver: zodResolver(NotificationSchema),
        defaultValues: NotificationDefaultValue,
        mode: "onChange",
    });

    // handle submit to add notifications
    const handleSubmit = async (formDataPayload: any) => {
        startTransition(async () => {
            const res = await sendNotificationAction(formDataPayload);

            if (res.success) {
                toast.success(res.message);
                form.reset(NotificationDefaultValue);
                setShowForm(false);
            } else {
                toast.error(res.error);
            }
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold">Notifications</h1>
                    <p className="text-sm text-muted-foreground mt-1">Send and manage platform notifications</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 transition"
                >
                    <Send className="w-4 h-4" /> New Notification
                </button>
            </div>
            {showForm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center  p-4">
                    <div className="bg-sidebar border border-border rounded-xl p-6 w-full md:w-2/3 lg:w-1/2">
                        <h2 className="font-semibold mb-5 flex items-center gap-2">
                            <Bell className="w-4 h-4" /> Send New Notification
                        </h2>

                        {/* inputs */}
                        <Form<NotificationSchemaType> data={notificationsInputs} titleBtn="Send" handleSubmit={form.handleSubmit(handleSubmit)} form={form} >
                            <Button variant="outline" className="w-full" type="button" onClick={() => setShowForm(false)}>
                                Cancel
                            </Button>
                        </Form>
                    </div>
                </div>
            )}
        </div>
    )
}