import { Outlet } from "react-router-dom";

export default function AuthShell() {
    return (
        <div className="min-h-screen relative bg-gradient-to-br from-brand-50 via-white to-brand-100 overflow-hidden">
            <div className="absolute inset-0 bg-mesh opacity-70 pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-300/30 rounded-full blur-3xl animate-pulse-soft" />
            <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-300/30 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
            <div className="relative min-h-screen flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-5xl animate-scale-in">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
