import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { FileText, Users, FileSignature, Contact, ArrowRight, GraduationCap, TrendingUp, Activity } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader } from "../../components/ui/Card";
import Spinner from "../../components/ui/Spinner";
import Button from "../../components/ui/Button";
import { UserDataApi, ContractAdminApi, StudyDirectionApi } from "../../Api/ReferenceApi";

import axiosInstance from "../../Api/axiosinstance";
const API_URL = import.meta.env.VITE_API_URL;

const fetchRecent = async () => {
    const res = await axiosInstance.get(`${API_URL}/api/study_info/applications`, { params: { limit: 5, offset: 0 } });
    return res.data?.data || [];
};

const KpiCard = ({ icon: Icon, label, value, gradient, to, accent }) => {
    const card = (
        <div className="group relative overflow-hidden rounded-2xl bg-white border border-surface-border shadow-card transition-all duration-300 hover:shadow-glow-lg hover:-translate-y-1 cursor-pointer p-6">
            <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-30 blur-2xl group-hover:opacity-60 transition ${gradient}`} />
            <div className="relative flex items-start justify-between">
                <div>
                    <div className="text-sm text-gray-500">{label}</div>
                    <div className="text-3xl font-bold mt-2 text-gray-900">{value ?? "—"}</div>
                    <div className={`inline-flex items-center gap-1 mt-2 text-xs font-semibold ${accent}`}>
                        <TrendingUp className="h-3 w-3" /> Faol
                    </div>
                </div>
                <div className={`p-3 rounded-xl text-white shadow-glow ${gradient}`}>
                    <Icon className="h-5 w-5" />
                </div>
            </div>
        </div>
    );
    return to ? <Link to={to}>{card}</Link> : card;
};

export default function AdminDashboard() {
    const { data: counts, isLoading: l1 } = useQuery({ queryKey: ["users-counts"], queryFn: UserDataApi.counts });
    const { data: recent = [], isLoading: l2 } = useQuery({ queryKey: ["dashboard-recent"], queryFn: fetchRecent });
    const { data: directions = [] } = useQuery({ queryKey: ["ref-study-directions-admin"], queryFn: StudyDirectionApi.list });

    if (l1) return <div className="flex justify-center py-12"><Spinner size="lg" /></div>;

    return (
        <div className="space-y-6">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white p-8 shadow-glow-lg">
                <div className="absolute inset-0 bg-mesh opacity-40 pointer-events-none" />
                <div className="absolute -top-16 -right-16 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl" />
                <div className="relative flex items-end justify-between gap-4 flex-wrap">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Activity className="h-5 w-5 text-brand-200" />
                            <span className="text-xs font-semibold uppercase tracking-widest text-brand-100">Sharhi</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold">Boshqaruv paneli</h1>
                        <p className="text-brand-100 mt-2 max-w-xl">Qabul portali holati va so'nggi faollik</p>
                    </div>
                    <Link to="/admin/applications">
                        <button className="bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white border border-white/30 rounded-xl px-4 py-2 font-medium text-sm transition-all hover:scale-105 active:scale-100">
                            Arizalarga o'tish
                        </button>
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    icon={Contact}
                    label="Pasport bilan"
                    value={counts?.users_with_passport_data ?? 0}
                    gradient="bg-gradient-to-br from-brand-500 to-brand-700"
                    accent="text-brand-700"
                    to="/admin/users"
                />
                <KpiCard
                    icon={FileText}
                    label="Arizalar"
                    value={counts?.users_with_study_info ?? 0}
                    gradient="bg-gradient-to-br from-cyan-500 to-cyan-600"
                    accent="text-cyan-700"
                    to="/admin/applications"
                />
                <KpiCard
                    icon={FileSignature}
                    label="Shartnomalar"
                    value={counts?.users_with_contract ?? 0}
                    gradient="bg-gradient-to-br from-emerald-500 to-emerald-600"
                    accent="text-emerald-700"
                    to="/admin/contracts"
                />
                <KpiCard
                    icon={GraduationCap}
                    label="Yo'nalishlar"
                    value={directions.length}
                    gradient="bg-gradient-to-br from-amber-500 to-orange-600"
                    accent="text-amber-700"
                    to="/admin/reference/study-direction"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2" hover>
                    <CardHeader
                        title="So'nggi arizalar"
                        description="Eng yangi yuborilgan arizalar"
                        action={<Link to="/admin/applications"><Button variant="soft" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>Hammasi</Button></Link>}
                    />
                    {l2 ? (
                        <div className="flex justify-center py-8"><Spinner /></div>
                    ) : recent.length === 0 ? (
                        <div className="text-center text-gray-500 py-8">Hali arizalar yo'q</div>
                    ) : (
                        <ul className="divide-y divide-surface-border">
                            {recent.map((r) => (
                                <li key={r.id} className="py-3 flex items-center justify-between gap-4 hover:bg-brand-50/50 -mx-2 px-2 rounded-lg transition">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 flex items-center justify-center font-semibold text-sm">
                                            {r.passport_data?.first_name?.[0] || "?"}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="font-medium text-gray-900 truncate">
                                                {r.passport_data?.first_name} {r.passport_data?.last_name}
                                            </div>
                                            <div className="text-xs text-gray-500 truncate">
                                                {r.study_direction?.name} · {r.study_form?.name}
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${r.is_approved ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>
                                        {r.is_approved ? "Tasdiqlangan" : "Yangi"}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>

                <Card hover>
                    <CardHeader title="Tezkor amallar" />
                    <div className="space-y-2">
                        {[
                            { to: "/admin/applications", label: "Arizalarni ko'rish", icon: FileText },
                            { to: "/admin/users", label: "Foydalanuvchilar", icon: Users },
                            { to: "/admin/reference/study-direction", label: "Yo'nalishlar", icon: GraduationCap },
                            { to: "/admin/contracts", label: "Shartnomalar", icon: FileSignature },
                        ].map((it) => (
                            <Link
                                key={it.to}
                                to={it.to}
                                className="group flex items-center justify-between p-3 rounded-xl border border-surface-border hover:bg-brand-50 hover:border-brand-200 transition-all"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center group-hover:bg-brand-100 group-hover:scale-110 transition">
                                        <it.icon className="h-4 w-4" />
                                    </div>
                                    <span className="text-sm font-medium text-gray-700 group-hover:text-brand-800">{it.label}</span>
                                </div>
                                <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-brand-700 group-hover:translate-x-1 transition" />
                            </Link>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    );
}
