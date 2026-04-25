import { jwtDecode } from "jwt-decode";

export const getToken = () => {
    try {
        const raw = localStorage.getItem("token");
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed?.access_token || null;
    } catch {
        return null;
    }
};

export const getDecoded = () => {
    const t = getToken();
    if (!t) return null;
    try {
        return jwtDecode(t);
    } catch {
        return null;
    }
};

export const isTokenExpired = (token) => {
    if (!token) return true;
    try {
        const d = jwtDecode(token);
        return d.exp < Date.now() / 1000;
    } catch {
        return true;
    }
};

export const getRole = () => {
    const d = getDecoded();
    if (!d) return null;
    if (d.role) return d.role;
    if (d.role_id === 2) return "admin";
    if (d.role_id === 1) return "user";
    return null;
};

export const homeForRole = (role) => {
    if (role === "admin") return "/admin";
    if (role === "user") return "/cabinet";
    return "/login";
};

export const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
};
