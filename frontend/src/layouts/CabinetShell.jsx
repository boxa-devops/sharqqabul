import { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import { cabinetNav } from "../lib/nav";
import { getToken } from "../lib/auth";
import { cx } from "../lib/cx";

export default function CabinetShell() {
    const [collapsed, setCollapsed] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (!getToken()) {
            navigate("/login", { replace: true });
        }
    }, [navigate]);

    return (
        <div className="min-h-screen bg-surface">
            <Sidebar nav={cabinetNav} collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
            <TopBar sidebarCollapsed={collapsed} />
            <main className={cx("pt-16 transition-all duration-300 ease-smooth", collapsed ? "pl-20" : "pl-64")}>
                <div key={location.pathname} className="p-6 max-w-screen-xl mx-auto animate-fade-up">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
