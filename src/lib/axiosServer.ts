import axios from "axios";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export const axiosServer = async () => {
    const session = await getServerSession(authOptions);
    const accessToken = session?.accessToken;

    if (!accessToken) {
        throw new Error("No active session");
    }

    const baseURL = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL;
    if (!baseURL) {
        throw new Error("API base URL is not configured");
    }

    return axios.create({
        baseURL,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
        },
    });
};