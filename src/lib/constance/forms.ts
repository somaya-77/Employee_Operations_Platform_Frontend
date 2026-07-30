import { TypeForm } from "@/types";

export const loginInputs = [
    { id: 1, label: "Email", type: "text", name: "email" },
    { id: 2, label: "Password", type: "password", name: "password" },
];


export const accountsBtn = [
    { label: "Login as Super Admin", email: "super@empops.io", password: "SuperAdmin@2026!" },
    { label: "Login as Company Admin", email: "admin@acme.com", password: "Admin@2026!" },
    // { label: "Login as Super Manager", email: "manager@empops.io", password: "Manager@2026!" },
    // { label: "Login as Super Employee", email: "employee@empops.io", password: "Employee@2026!" },
];




export const companyInputs: TypeForm[] = [
    { id: 1, label: "Company name", type: "text", name: "company_name", placeholder: "ex- Vive" },
    { id: 2, label: "Company domain", type: "text", name: "company_domain", placeholder: "ex- https://vive.com" },
    { id: 3, label: "Admin first name", type: "text", name: "admin_first_name", placeholder: "ex- Somaya" },
    { id: 4, label: "Admin last name", type: "text", name: "admin_last_name", placeholder: "ex- Elkhateeb" },
    { id: 5, label: "Admin email", type: "text", name: "admin_email", placeholder: "ex- admin@vive.com" },
    { id: 6, label: "Admin password", type: "password", name: "admin_password", placeholder: "ex- Admin@2026!" },
];


const type_options = [
    { value: "info", option: "Info" },
    { value: "warning", option: "Warning" },
    { value: "error", option: "Error" },
    { value: "success", option: "Success" },
];

const channel_options = [
    { value: "in_app", option: "In-App" },
    { value: "email", option: "Email" },
    { value: "both", option: "Both" },
];

const target_options = [
    { value: "all", option: "All" },
    { value: "company_admin", option: "Company Admins" },
    { value: "manager", option: "Managers" },
    { value: "employee", option: "Employee" },
];


// Notifications
export const notificationsInputs = [
    { id: 1, label: "Title", type: "text", name: "title", placeholder: "Notification title" },
    { id: 2, label: "Message", type: "textarea", name: "message", placeholder: "Notification message..." },

    { id: 3, label: "Type", type: "select", name: "type", options: type_options },
    { id: 4, label: "Channel", type: "select", name: "channel", options: channel_options },
    { id: 5, label: "Target", type: "select", name: "target_role", options: target_options },
];