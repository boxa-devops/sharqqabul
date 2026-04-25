import {
    LayoutDashboard,
    FileText,
    Users,
    FileSignature,
    GraduationCap,
    Layers,
    Languages,
    BookOpen,
    Shield,
    Settings,
    UserCircle,
    Contact,
    ClipboardList,
    BellRing,
} from "lucide-react";

export const adminNav = [
    {
        section: "Asosiy",
        items: [
            { label: "Boshqaruv paneli", path: "/admin", icon: LayoutDashboard, exact: true },
            { label: "Arizalar", path: "/admin/applications", icon: FileText },
            { label: "Foydalanuvchilar", path: "/admin/users", icon: Users },
            { label: "Shartnomalar", path: "/admin/contracts", icon: FileSignature },
        ],
    },
    {
        section: "Ma'lumot bazasi",
        items: [
            { label: "Ta'lim yo'nalishlari", path: "/admin/reference/study-direction", icon: GraduationCap },
            { label: "Ta'lim shakli", path: "/admin/reference/study-form", icon: Layers },
            { label: "Ta'lim turi", path: "/admin/reference/study-type", icon: BookOpen },
            { label: "Ta'lim tili", path: "/admin/reference/study-language", icon: Languages },
            { label: "Bitirgan ta'lim turi", path: "/admin/reference/education-type", icon: ClipboardList },
            { label: "Rollar", path: "/admin/reference/role", icon: Shield },
        ],
    },
    {
        section: "Tizim",
        items: [
            { label: "Sozlamalar", path: "/admin/settings", icon: Settings },
        ],
    },
];

export const cabinetNav = [
    {
        section: null,
        items: [
            { label: "Bosh sahifa", path: "/cabinet", icon: LayoutDashboard, exact: true },
            { label: "Pasport ma'lumotlari", path: "/cabinet/passport", icon: Contact },
            { label: "Ta'lim ma'lumotlari", path: "/cabinet/study-info", icon: GraduationCap },
            { label: "Ariza", path: "/cabinet/application", icon: FileText },
            { label: "Shartnoma", path: "/cabinet/contract", icon: FileSignature },
            { label: "Bildirishnomalar", path: "/cabinet/notifications", icon: BellRing },
            { label: "Profil", path: "/cabinet/profile", icon: UserCircle },
        ],
    },
];
