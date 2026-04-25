import { useEffect, useState } from "react";
import { IMaskInput } from "react-imask";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, ArrowRight, LogIn, Sparkles } from "lucide-react";

import Button from "../components/ui/Button";
import FormField from "../components/ui/FormField";
import Input from "../components/ui/Input";
import Sharq from "../assets/images/sharq.jpg";
import Logo from "../assets/images/logo.png";
import LogoTop from "../assets/images/logo_top.png";
import { LoginApi } from "../Api/LoginApi";
import { UserLoginApi } from "../Api/RegisterApi";
import { homeForRole, getRole } from "../lib/auth";

export default function LoginPage() {
    const navigate = useNavigate();
    const qc = useQueryClient();
    const [showPassword, setShowPassword] = useState(false);

    const tryAdminThenUser = async (creds) => {
        try { return await LoginApi(creds); }
        catch { return await UserLoginApi(creds); }
    };

    const loginMutation = useMutation({
        mutationKey: ["login-user"],
        mutationFn: tryAdminThenUser,
        onSuccess: () => { qc.clear(); toast.success("Xush kelibsiz"); },
        onError: (e) => toast.error(e.message),
    });

    useEffect(() => {
        if (loginMutation.isSuccess) {
            navigate(homeForRole(getRole()), { replace: true });
        }
    }, [loginMutation.isSuccess, navigate]);

    const formik = useFormik({
        initialValues: { username: "", password: "" },
        validationSchema: Yup.object({
            username: Yup.string().required("Telefon raqami majburiy"),
            password: Yup.string().required("Parol majburiy"),
        }),
        onSubmit: (values) => loginMutation.mutate(values),
    });

    return (
        <div className="bg-white rounded-2xl shadow-pop overflow-hidden grid grid-cols-1 md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="mb-10">
                    <img src={Logo} alt="Sharq University" className="h-14 w-auto" />
                    <div className="text-xs text-blue-700 font-semibold mt-1.5 ml-1 tracking-wide uppercase">Qabul portali</div>
                </div>
                <div className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 text-xs font-semibold px-3 py-1 rounded-full self-start mb-3">
                    <Sparkles className="h-3 w-3" /> 2026 yil qabul
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Kabinetga kirish</h1>
                <p className="text-sm text-gray-500 mt-1 mb-8">Telefon raqamingiz va parolingiz bilan kiring</p>

                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <FormField label="Telefon raqam" required error={formik.touched.username && formik.errors.username}>
                        <IMaskInput
                            mask="+{998}-00-000-00-00"
                            name="username"
                            value={formik.values.username}
                            onAccept={(v) => formik.setFieldValue("username", v.replace(/\D/g, ""))}
                            onBlur={formik.handleBlur}
                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-500 transition"
                            placeholder="+998 (__) ___-__-__"
                        />
                    </FormField>
                    <FormField label="Parol" required error={formik.touched.password && formik.errors.password}>
                        <Input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="•••••••"
                            {...formik.getFieldProps("password")}
                            className="py-2.5"
                            rightIcon={
                                <button type="button" onClick={() => setShowPassword((v) => !v)} className="pointer-events-auto">
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            }
                        />
                    </FormField>
                    <Button type="submit" loading={loginMutation.isPending} className="w-full" size="lg" leftIcon={<LogIn className="h-4 w-4" />}>
                        Kirish
                    </Button>
                </form>

                <div className="mt-6 flex flex-col gap-2 text-center">
                    <Link to="/register" className="inline-flex justify-center items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-900 transition">
                        Ro'yxatdan o'tish <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link to="/forget-password" className="text-sm text-gray-500 hover:text-brand-700 transition">
                        Parolni unutdingizmi?
                    </Link>
                </div>
            </div>

            <div className="hidden md:block relative bg-gradient-to-br from-brand-700 to-brand-950 overflow-hidden">
                <div className="absolute inset-0 bg-mesh opacity-50 pointer-events-none" />
                <img src={Sharq} className="w-full h-full object-cover opacity-60" alt="" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-950/90 via-brand-900/40 to-transparent" />
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-cyan-400/30 rounded-full blur-3xl animate-pulse-soft" />
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-3 py-1 text-xs font-medium mb-4">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Qabul ochiq
                    </div>
                    <h2 className="text-4xl font-bold leading-tight">Kelajagingizni quring</h2>
                    <p className="text-brand-100 mt-3 max-w-sm">
                        Sharq universitetida zamonaviy ta'lim. 12 dan ortiq yo'nalish, sifatli amaliyot.
                    </p>
                </div>
            </div>
        </div>
    );
}
