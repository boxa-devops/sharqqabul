import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaArrowRightLong } from "react-icons/fa6";

import Logo from "../assets/images/logo.png";
import Sharq from "../assets/images/sharq.jpg";
import { RegisterApi, SendVerificationApi } from "../Api/RegisterApi";

export default function VerifySMSPage() {
    const navigate = useNavigate();
    const phone = sessionStorage.getItem("reg_phone");
    const password = sessionStorage.getItem("reg_password");

    useEffect(() => {
        if (!phone || !password) {
            toast.error("Avval ro'yxatdan o'ting");
            navigate("/register");
        }
    }, [phone, password, navigate]);

    const registerMutation = useMutation({
        mutationKey: ["register"],
        mutationFn: RegisterApi,
        onSuccess: (data) => {
            toast.success(data.message || "Ro'yxatdan o'tildi");
            sessionStorage.removeItem("reg_phone");
            sessionStorage.removeItem("reg_password");
            navigate("/create-application");
        },
        onError: (e) => toast.error(e.message),
    });

    const resendMutation = useMutation({
        mutationFn: SendVerificationApi,
        onSuccess: () => toast.success("Kod qayta yuborildi"),
        onError: (e) => toast.error(e.message),
    });

    const formik = useFormik({
        initialValues: { code: "" },
        validationSchema: Yup.object({
            code: Yup.string().min(4, "Kod qisqa").required("Kod majburiy"),
        }),
        onSubmit: ({ code }) => {
            registerMutation.mutate({
                phone_number: phone,
                password,
                verification_code: code,
            });
        },
    });

    return (
        <div className="bg-gray-100 w-full flex mt-[10%] min-h-[80%] justify-center items-center overflow-hidden">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-6xl flex flex-col md:flex-row overflow-hidden">
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex justify-center mb-6">
                        <img src={Logo} className="w-44" alt="logo" />
                    </div>
                    <h2 className="text-2xl font-bold text-center mb-2">SMS tasdiqlash</h2>
                    <p className="text-gray-500 text-sm text-center mb-6">Kod yuborildi: +{phone}</p>
                    <form onSubmit={formik.handleSubmit}>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Tasdiqlash kodi</label>
                            <input
                                type="text"
                                name="code"
                                {...formik.getFieldProps("code")}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 tracking-widest text-center text-lg"
                                maxLength={6}
                                autoComplete="one-time-code"
                                required
                            />
                            {formik.touched.code && formik.errors.code && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.code}</p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={registerMutation.isPending}
                            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 font-semibold disabled:opacity-60"
                        >
                            {registerMutation.isPending ? "Tekshirilmoqda..." : "Tasdiqlash"}
                        </button>
                    </form>
                    <div className="text-center mt-4">
                        <button
                            type="button"
                            onClick={() => resendMutation.mutate({ phone_number: phone })}
                            disabled={resendMutation.isPending}
                            className="text-sm text-gray-500 hover:underline"
                        >
                            Kodni qayta yuborish
                        </button>
                    </div>
                    <div className="text-center mt-2">
                        <Link to="/register" className="flex justify-center items-center font-semibold text-gray-500 hover:underline">
                            Orqaga <FaArrowRightLong className="ml-2 text-blue-500" />
                        </Link>
                    </div>
                </div>
                <div className="relative md:w-1/2 flex justify-center items-center bg-[#1c4c84] rounded-lg">
                    <img src={Sharq} className="w-full h-full object-cover rounded-tl-lg rounded-bl-lg" alt="" />
                    <div className="absolute opacity-100 flex bottom-0 left-0 w-full bg-white/15 backdrop-blur-md px-4 py-6 justify-center border-t-2 rounded-bl-lg">
                        <h2 className="text-white text-4xl font-bold">Sharq universiteti</h2>
                    </div>
                </div>
            </div>
        </div>
    );
}
