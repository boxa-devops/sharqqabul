import axiosInstance from "./axiosinstance";

const API_URL = import.meta.env.VITE_API_URL;

const handle = (e) => {
    const data = e?.response?.data;
    if (data?.message) throw new Error(data.message);
    if (typeof data?.detail === "string") throw new Error(data.detail);
    if (Array.isArray(data?.detail)) throw new Error(data.detail.map((d) => d.msg).join("; "));
    throw new Error(e.message || "Network error");
};

export const StudyInfoGetMine = async () => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/study_info`);
        return res.data;
    } catch (e) {
        if (e?.response?.status === 404) return null;
        handle(e);
    }
};

export const StudyInfoCreate = async (payload) => {
    try {
        const res = await axiosInstance.post(`${API_URL}/api/user/study_info/create`, payload, {
            headers: { "Content-Type": "application/json" },
        });
        return res.data;
    } catch (e) { handle(e); }
};

export const StudyInfoUpdate = async (payload) => {
    try {
        const res = await axiosInstance.put(`${API_URL}/api/user/study_info/update`, payload, {
            headers: { "Content-Type": "application/json" },
        });
        return res.data;
    } catch (e) { handle(e); }
};

export const StudyInfoStatus = async () => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/study_info/application_status`);
        return res.data;
    } catch (e) { handle(e); }
};

const refList = (path) => async (params = {}) => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/study_info/${path}`, { params });
        return res.data || [];
    } catch (e) { handle(e); }
};

export const ListStudyForms = refList("study_form");
export const ListStudyDirections = (study_form_id) => refList("study_direction")({ study_form_id });
export const ListStudyTypes = refList("study_type");
export const ListStudyLanguages = refList("study_language");
export const ListEducationTypesPublic = refList("education_type");
