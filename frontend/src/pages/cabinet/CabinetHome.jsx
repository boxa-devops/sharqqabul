import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Contact, GraduationCap, FileText, FileSignature, CheckCircle2, Sparkles, Headphones } from "lucide-react";
import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Stepper from "../../components/ui/Stepper";
import { PassportGetApi } from "../../Api/RegisterApi";
import { StudyInfoGetMine } from "../../Api/StudyInfoApi";
import { ApplicationGet, ContractStatus } from "../../Api/ApplicationApi";
import { getDecoded } from "../../lib/auth";

const STEPS = [
    { key: "passport", title: "Pasport", description: "Shaxsiy ma'lumotlar", icon: Contact, link: "/cabinet/passport" },
    { key: "study", title: "Ta'lim", description: "Yo'nalish tanlash", icon: GraduationCap, link: "/cabinet/study-info" },
    { key: "application", title: "Ariza", description: "Yuborish", icon: FileText, link: "/cabinet/application" },
    { key: "contract", title: "Shartnoma", description: "Yuklab olish", icon: FileSignature, link: "/cabinet/contract" },
];

export default function CabinetHome() {
    const decoded = getDecoded();
    const { data: passport } = useQuery({ queryKey: ["my-passport"], queryFn: PassportGetApi, retry: false });
    const { data: studyInfo } = useQuery({ queryKey: ["my-study-info"], queryFn: StudyInfoGetMine, retry: false });
    const { data: application } = useQuery({ queryKey: ["my-application"], queryFn: ApplicationGet, retry: false });
    const { data: contract } = useQuery({ queryKey: ["my-contract-status"], queryFn: ContractStatus, retry: false });

    const completed = {
        passport: !!passport,
        study: !!studyInfo,
        application: !!application,
        contract: !!contract,
    };

    const stepperSteps = [
        { key: "register", title: "Ro'yxatdan o'tish", description: "Tugallandi" },
        { key: "passport", title: "Pasport", description: completed.passport ? "Tugallandi" : "Kutilmoqda" },
        { key: "study", title: "Ta'lim", description: completed.study ? "Tugallandi" : "Kutilmoqda" },
        { key: "application", title: "Ariza", description: completed.application ? "Yuborilgan" : "Kutilmoqda" },
        { key: "contract", title: "Shartnoma", description: completed.contract ? "Tayyor" : "Kutilmoqda" },
    ];

    let currentIndex = 1;
    if (completed.passport) currentIndex = 2;
    if (completed.study) currentIndex = 3;
    if (completed.application) currentIndex = 4;
    if (completed.contract) currentIndex = 5;

    const nextStep = STEPS.find((s) => !completed[s.key]) || STEPS[STEPS.length - 1];
    const totalSteps = STEPS.length;
    const doneSteps = Object.values(completed).filter(Boolean).length;
    const progress = Math.round((doneSteps / totalSteps) * 100);

    return (
        <div className="space-y-6">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white p-8 shadow-glow-lg">
                <div className="absolute inset-0 bg-mesh opacity-40 pointer-events-none" />
                <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-brand-400/20 rounded-full blur-3xl" />
                <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="h-5 w-5 text-brand-200" />
                        <span className="text-xs font-semibold uppercase tracking-widest text-brand-100">Xush kelibsiz</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold leading-tight">+{decoded?.sub || "Abituriyent"}</h1>
                    <p className="text-brand-100 mt-2 max-w-2xl">
                        Sharq universitetiga qabul portali. Pastdagi qadamlarni bajaring va arizangiz ko'rib chiqilsin.
                    </p>
                    <div className="mt-6 flex items-center gap-4">
                        <div className="flex-1 max-w-md">
                            <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-brand-100">Progres</span>
                                <span className="font-semibold">{progress}%</span>
                            </div>
                            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-cyan-300 to-white transition-all duration-700 ease-smooth"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                        <Link
                            to={nextStep.link}
                            className="inline-flex items-center gap-2 bg-white text-brand-800 hover:bg-brand-50 transition-all hover:scale-105 active:scale-100 px-5 py-2.5 rounded-xl font-semibold text-sm shadow-pop"
                        >
                            {nextStep.title} <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>

            <Card className="bg-white/80 backdrop-blur-sm">
                <Stepper steps={stepperSteps} currentIndex={currentIndex} />
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card hover>
                    <CardHeader title="Sizning holatingiz" description="Qisqa hisobot" />
                    <ul className="space-y-2">
                        {STEPS.map((s) => (
                            <li key={s.key}>
                                <Link
                                    to={s.link}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-brand-50 transition group"
                                >
                                    <div
                                        className={`h-10 w-10 rounded-xl flex items-center justify-center transition-all ${
                                            completed[s.key]
                                                ? "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow"
                                                : "bg-brand-50 text-brand-700 group-hover:scale-110"
                                        }`}
                                    >
                                        {completed[s.key] ? <CheckCircle2 className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm font-medium text-gray-900">{s.title}</div>
                                        <div className="text-xs text-gray-500">{s.description}</div>
                                    </div>
                                    <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-brand-700 group-hover:translate-x-1 transition" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </Card>

                <Card hover className="bg-gradient-to-br from-cyan-50 to-brand-50 border-brand-100">
                    <div className="flex items-start gap-4">
                        <div className="h-12 w-12 rounded-xl bg-white shadow flex items-center justify-center text-brand-700">
                            <Headphones className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">Yordam kerakmi?</h3>
                            <p className="text-sm text-gray-600 mt-1">
                                Qabul kabinetida muammoga duch kelsangiz, bizning qo'llab-quvvatlash xizmati siz bilan bog'lanadi.
                            </p>
                            <Button variant="primary" size="sm" className="mt-4" rightIcon={<ArrowRight className="h-4 w-4" />}>
                                Bog'lanish
                            </Button>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
