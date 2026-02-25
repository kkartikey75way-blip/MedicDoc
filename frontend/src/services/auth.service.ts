import api from "./api";
import { type LoginSchema } from "../schemas/auth.schema";

let accessToken: string | null = localStorage.getItem("accessToken");

export const setAccessToken = (token: string) => {
    accessToken = token;
    localStorage.setItem("accessToken", token);
};

export const getAccessToken = () => accessToken;

export interface AuthResponse {
    accessToken: string;
}

export const loginUser = async (data: LoginSchema) => {
    const res = await api.post<AuthResponse>("/auth/login", data);

    setAccessToken(res.data.accessToken);

    return res.data;
};