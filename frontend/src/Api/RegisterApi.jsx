import axios from "axios";
import axiosInstance from "./axiosinstance";
import { saveTokens } from "./LoginApi";

const API_URL = import.meta.env.VITE_API_URL;

const handle = (error) => {
    const data = error?.response?.data;
    if (data?.message) throw new Error(data.message);
    if (data?.detail) {
        if (typeof data.detail === "string") throw new Error(data.detail);
        if (Array.isArray(data.detail)) throw new Error(data.detail.map(d => d.msg).join("; "));
    }
    throw new Error(error.message || "Network error");
};

export const SendVerificationApi = async ({ phone_number }) => {
    try {
        const res = await axios.post(
            `${API_URL}/api/user/sms/send-verification`,
            { phone_number },
            { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
    } catch (e) { handle(e); }
};

export const RegisterApi = async ({ phone_number, password, verification_code }) => {
    try {
        const res = await axios.post(
            `${API_URL}/api/user/sms/register`,
            { phone_number, password, verification_code },
            { headers: { "Content-Type": "application/json" } }
        );
        if (res.data.access_token) saveTokens(res.data.access_token);
        return res.data;
    } catch (e) { handle(e); }
};

export const UserLoginApi = async ({ username, password }) => {
    try {
        const res = await axios.post(
            `${API_URL}/api/user/auth/login`,
            new URLSearchParams({ username, password }),
            { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
        );
        if (res.data.access_token) saveTokens(res.data.access_token);
        return res.data;
    } catch (e) { handle(e); }
};

export const PassportCreateApi = async (passportData) => {
    try {
        const res = await axiosInstance.post(
            `${API_URL}/api/user/passport_data/create`,
            passportData,
            { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
    } catch (e) { handle(e); }
};

export const PassportGetApi = async () => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/passport_data`);
        return res.data;
    } catch (e) {
        if (e?.response?.status === 404) return null;
        handle(e);
    }
};

export const ApplicationCreateApi = async () => {
    try {
        const res = await axiosInstance.post(
            `${API_URL}/api/user/application/create`,
            {},
            { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
    } catch (e) { handle(e); }
};

export const ForgotPasswordSendApi = async ({ phone_number }) => {
    try {
        const res = await axios.post(
            `${API_URL}/api/user/sms/send_forgot_password_code`,
            { phone_number },
            { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
    } catch (e) { handle(e); }
};

export const ResetPasswordApi = async ({ verification_code, new_password }) => {
    try {
        const res = await axios.post(
            `${API_URL}/api/user/sms/reset_password`,
            { verification_code, new_password },
            { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
    } catch (e) { handle(e); }
};
