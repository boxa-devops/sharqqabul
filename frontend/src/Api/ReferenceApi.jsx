import axiosInstance from "./axiosinstance";

const API_URL = import.meta.env.VITE_API_URL;

const handle = (e) => {
    const data = e?.response?.data;
    if (data?.message) throw new Error(data.message);
    if (typeof data?.detail === "string") throw new Error(data.detail);
    if (Array.isArray(data?.detail)) throw new Error(data.detail.map((d) => d.msg).join("; "));
    throw new Error(e.message || "Network error");
};

export const makeReferenceApi = (entity) => ({
    list: async (params = {}) => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/${entity}/get_all`, { params });
            return res.data || [];
        } catch (e) { handle(e); }
    },
    getById: async (id) => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/${entity}/get_by_id/${id}`);
            return res.data;
        } catch (e) { handle(e); }
    },
    create: async (payload) => {
        try {
            const res = await axiosInstance.post(`${API_URL}/api/${entity}/create`, payload);
            return res.data;
        } catch (e) { handle(e); }
    },
    update: async (id, payload) => {
        try {
            const res = await axiosInstance.put(`${API_URL}/api/${entity}/update/${id}`, payload);
            return res.data;
        } catch (e) { handle(e); }
    },
    remove: async (id) => {
        try {
            const res = await axiosInstance.delete(`${API_URL}/api/${entity}/delete/${id}`);
            return res.data;
        } catch (e) { handle(e); }
    },
});

export const StudyFormApi = makeReferenceApi("study_form");
export const StudyTypeApi = makeReferenceApi("study_type");
export const StudyLanguageApi = makeReferenceApi("study_language");
export const StudyDirectionApi = makeReferenceApi("study_direction");
export const EducationTypeApi = makeReferenceApi("education_type");

export const RoleApi = {
    list: async () => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/role/`);
            return res.data || [];
        } catch (e) { handle(e); }
    },
    getById: async (id) => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/role/${id}`);
            return res.data;
        } catch (e) { handle(e); }
    },
    create: async (payload) => {
        try {
            const res = await axiosInstance.post(`${API_URL}/api/role/create`, payload);
            return res.data;
        } catch (e) { handle(e); }
    },
    update: async (id, payload) => {
        try {
            const res = await axiosInstance.put(`${API_URL}/api/role/${id}`, payload);
            return res.data;
        } catch (e) { handle(e); }
    },
    remove: async (id) => {
        try {
            const res = await axiosInstance.delete(`${API_URL}/api/role/${id}`);
            return res.data;
        } catch (e) { handle(e); }
    },
    assign: async (user_id, role_id) => {
        try {
            const res = await axiosInstance.put(`${API_URL}/api/role/user/${user_id}/role`, { role_id });
            return res.data;
        } catch (e) { handle(e); }
    },
};

export const UserDataApi = {
    listByPassport: async (params = {}) => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/user_data/get_user_data_by_passport_data_filter`, { params });
            return res.data || [];
        } catch (e) { handle(e); }
    },
    getById: async (user_id) => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/user_data/get_user_data_by_id/${user_id}`);
            return res.data;
        } catch (e) {
            if (e?.response?.status === 404) return null;
            handle(e);
        }
    },
    counts: async () => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/user_data/users_with_study_info`);
            return res.data;
        } catch (e) { handle(e); }
    },
};

export const ContractAdminApi = {
    list: async () => {
        try {
            const res = await axiosInstance.get(`${API_URL}/api/contract/get_all`);
            return res.data || [];
        } catch (e) { handle(e); }
    },
    generate: async (payload) => {
        try {
            const res = await axiosInstance.post(`${API_URL}/api/contract`, payload);
            return res.data;
        } catch (e) { handle(e); }
    },
};
