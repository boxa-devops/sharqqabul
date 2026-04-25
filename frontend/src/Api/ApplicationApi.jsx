import axiosInstance from "./axiosinstance";

const API_URL = import.meta.env.VITE_API_URL;

const handle = (e) => {
    const data = e?.response?.data;
    if (data?.message) throw new Error(data.message);
    if (typeof data?.detail === "string") throw new Error(data.detail);
    if (Array.isArray(data?.detail)) throw new Error(data.detail.map((d) => d.msg).join("; "));
    throw new Error(e.message || "Network error");
};

export const ApplicationGet = async () => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/application`);
        return res.data;
    } catch (e) {
        if (e?.response?.status === 404) return null;
        handle(e);
    }
};

export const ApplicationCreate = async () => {
    try {
        const res = await axiosInstance.post(
            `${API_URL}/api/user/application/create`,
            {},
            { headers: { "Content-Type": "application/json" } }
        );
        return res.data;
    } catch (e) { handle(e); }
};

export const ContractStatus = async () => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/contract/get_status`);
        return res.data;
    } catch (e) {
        if (e?.response?.status === 404) return null;
        handle(e);
    }
};
