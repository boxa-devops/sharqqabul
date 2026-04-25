import { NavLink, useLocation } from "react-router-dom";
import { ChevronsLeft } from "lucide-react";
import { cx } from "../lib/cx";
import LogoTop from "../assets/images/logo_top.png";

export default function Sidebar({ nav, collapsed, onToggle }) {
    const location = useLocation();

    const isItemActive = (item) => {
        if (item.exact) return location.pathname === item.path;
        return location.pathname === item.path || location.pathname.startsWith(item.path + "/");
    };

    return (
        <aside
            className={cx(
                "fixed left-0 top-0 bottom-0 z-30 bg-white border-r border-slate-200 transition-all duration-300 flex flex-col",
                collapsed ? "w-20" : "w-64"
            )}
        >
            <div
                className="h-16 flex items-center justify-between px-4 border-b border-slate-200 flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #1e3a8a 0%, #0f2d5a 100%)" }}
            >
                <div className="flex items-center gap-2.5 overflow-hidden text-white">
                    <img
                        src={LogoTop}
                        alt="Sharq"
                        className="h-9 w-9 rounded-md object-cover ring-1 ring-white/20 flex-shrink-0"
                    />
                    {!collapsed && (
                        <div className="text-sm font-semibold leading-tight">
                            <div className="text-white">Sharq</div>
                            <div className="text-[11px] font-normal text-blue-200">Qabul portali</div>
                        </div>
                    )}
                </div>
                <button
                    onClick={onToggle}
                    className="text-white/80 hover:text-white hidden sm:block"
                    aria-label="Toggle sidebar"
                >
                    <ChevronsLeft className={cx("h-5 w-5 transition-transform duration-300", collapsed && "rotate-180")} />
                </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
                {nav.map((group, gi) => (
                    <div key={gi}>
                        {!collapsed && group.section && (
                            <div className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                                {group.section}
                            </div>
                        )}
                        <ul className="space-y-1">
                            {group.items.map((item) => {
                                const Icon = item.icon;
                                const active = isItemActive(item);
                                return (
                                    <li key={item.path}>
                                        <NavLink
                                            to={item.path}
                                            end={item.exact}
                                            title={collapsed ? item.label : undefined}
                                            className={cx(
                                                "group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                                                active
                                                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                                                    : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                                            )}
                                        >
                                            <Icon
                                                className={cx(
                                                    "h-5 w-5 flex-shrink-0 transition-transform",
                                                    active ? "text-white" : "text-slate-400 group-hover:text-blue-600 group-hover:scale-110"
                                                )}
                                            />
                                            {!collapsed && <span className="truncate">{item.label}</span>}
                                            {active && !collapsed && (
                                                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" />
                                            )}
                                        </NavLink>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </aside>
    );
}
