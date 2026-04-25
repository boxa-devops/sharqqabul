import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { Bell, LogOut, User as UserIcon, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { logout, getDecoded } from "../lib/auth";
import { cx } from "../lib/cx";

export default function TopBar({ sidebarCollapsed }) {
    const navigate = useNavigate();
    const decoded = getDecoded();
    const sub = decoded?.sub || "";
    const role = decoded?.role || (decoded?.role_id === 2 ? "admin" : "user");

    return (
        <header
            className={cx(
                "fixed top-0 right-0 z-20 h-16 bg-white/80 backdrop-blur-md border-b border-surface-border transition-all duration-300 ease-smooth",
                sidebarCollapsed ? "left-20" : "left-64"
            )}
        >
            <div className="h-full px-6 flex items-center justify-end gap-3">
                <button
                    className="relative h-9 w-9 rounded-full text-gray-500 hover:text-brand-700 hover:bg-brand-50 grid place-items-center transition"
                    aria-label="Notifications"
                >
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse-soft" />
                </button>
                <Menu as="div" className="relative">
                    <MenuButton className="flex items-center gap-2 hover:bg-brand-50 rounded-xl px-2 py-1.5 transition">
                        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center font-semibold text-sm shadow-glow">
                            {(sub[0] || "U").toUpperCase()}
                        </div>
                        <div className="hidden sm:block text-left">
                            <div className="text-sm font-medium text-gray-900 leading-tight">+{sub}</div>
                            <div className="text-xs text-brand-700 leading-tight font-medium uppercase tracking-wide">{role}</div>
                        </div>
                        <ChevronDown className="h-4 w-4 text-gray-400" />
                    </MenuButton>
                    <MenuItems
                        anchor="bottom end"
                        transition
                        className="w-48 mt-2 origin-top-right bg-white border border-surface-border rounded-xl shadow-pop overflow-hidden focus:outline-none transition data-[closed]:opacity-0 data-[closed]:scale-95 duration-150"
                    >
                        <MenuItem>
                            {({ focus }) => (
                                <button
                                    onClick={() => navigate("/cabinet/profile")}
                                    className={cx(
                                        "w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700",
                                        focus && "bg-brand-50 text-brand-700"
                                    )}
                                >
                                    <UserIcon className="h-4 w-4" /> Profil
                                </button>
                            )}
                        </MenuItem>
                        <MenuItem>
                            {({ focus }) => (
                                <button
                                    onClick={logout}
                                    className={cx(
                                        "w-full flex items-center gap-2 px-4 py-2.5 text-sm text-danger-700 border-t border-surface-border",
                                        focus && "bg-danger-50"
                                    )}
                                >
                                    <LogOut className="h-4 w-4" /> Chiqish
                                </button>
                            )}
                        </MenuItem>
                    </MenuItems>
                </Menu>
            </div>
        </header>
    );
}
