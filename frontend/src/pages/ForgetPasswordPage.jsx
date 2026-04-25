import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { IMaskInput } from "react-imask";
import { FaArrowRightLong } from "react-icons/fa6";

import Logo from "../assets/images/logo.png";
import Sharq from "../assets/images/sharq.jpg";
import { ForgotPasswordSendApi } from "../Api/RegisterApi";

export default function ForgetPasswordPage() {
    const navigate = useNavigate();

    const sendMutation = useMutation({
        mutationKey: ["forgot-send"],
        mutationFn: ForgotPasswordSendApi,
        onSuccess: (data) => {
            toast.success(data.message || "Kod yuborildi");
            navigate("/reset-password");
        },
        onError: (e) => toast.error(e.message),
    });

    const formik = useFormik({
        initialValues: { phone_number: "" },
        validationSchema: Yup.object({
            phone_number: Yup.string().min(12, "Telefon to'liq emas").required("Telefon raqami majburiy"),
        }),
        onSubmit: ({ phone_number }) => {
            sessionStorage.setItem("forgot_phone", phone_number);
            sendMutation.mutate({ phone_number });
        },
    });

    return (
        <div className="bg-gray-100 w-full flex mt-[10%] min-h-[80%] justify-center items-center overflow-hidden">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-6xl flex flex-col md:flex-row overflow-hidden">
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="flex justify-center mb-6">
                        <img src={Logo} className="w-44" alt="logo" />
                    </div>
                    <h2 className="text-2xl font-bold text-center mb-6">Parolni tiklash</h2>
                    <form onSubmit={formik.handleSubmit}>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-semibold mb-2">Telefon raqam</label>
                            <IMaskInput
                                mask="+{998}-00-000-00-00"
                                name="phone_number"
                                value={formik.values.phone_number}
                                onAccept={(value) => formik.setFieldValue("phone_number", value.replace(/\D/g, ""))}
                                onBlur={formik.handleBlur}
                                className="border rounded px-3 py-2 w-full"
                                placeholder="+998 (__) ___-__-__"
                                required
                            />
                            {formik.touched.phone_number && formik.errors.phone_number && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.phone_number}</p>
                            )}
                        </div>
                        <button
                            type="submit"
                            disabled={sendMutation.isPending}
                            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 font-semibold disabled:opacity-60"
                        >
                            {sendMutation.isPending ? "Yuborilmoqda..." : "SMS kod yuborish"}
                        </button>
                    </form>
                    <div className="text-center mt-4">
                        <Link to="/login" className="flex justify-center items-center font-semibold text-gray-500 hover:underline">
                            Kabinetga kirish <FaArrowRightLong className="ml-2 text-blue-500" />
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
