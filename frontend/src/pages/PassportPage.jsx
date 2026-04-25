import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { IMaskInput } from "react-imask";
import { FaArrowRightLong } from "react-icons/fa6";

import Logo from "../assets/images/logo.png";
import { PassportCreateApi, PassportGetApi } from "../Api/RegisterApi";

export default function PassportPage() {
    const navigate = useNavigate();

    const { data: existing, isLoading } = useQuery({
        queryKey: ["my-passport"],
        queryFn: PassportGetApi,
        retry: false,
    });

    const passportMutation = useMutation({
        mutationKey: ["passport-create"],
        mutationFn: PassportCreateApi,
        onSuccess: () => {
            toast.success("Pasport ma'lumotlari saqlandi");
            navigate("/create-application");
        },
        onError: (e) => toast.error(e.message),
    });

    const formik = useFormik({
        initialValues: {
            passport_series_number: "",
            jshshir: "",
            first_name: "",
            last_name: "",
            third_name: "",
            date_of_birth: "",
            issue_date: "",
            passport_expire_date: "",
            gender: "male",
            citizenship: "Uzbekistan",
            nationality: "",
            country: "Uzbekistan",
            region: "",
            district: "",
            address: "",
        },
        validationSchema: Yup.object({
            passport_series_number: Yup.string().matches(/^[A-Z]{2}\d{7}$/, "Format: AA1234567").required("Majburiy"),
            jshshir: Yup.string().length(14, "JSHSHIR 14 ta raqam").required("Majburiy"),
            first_name: Yup.string().required("Majburiy"),
            last_name: Yup.string().required("Majburiy"),
            date_of_birth: Yup.date().required("Majburiy"),
            issue_date: Yup.date().required("Majburiy"),
            passport_expire_date: Yup.date().required("Majburiy"),
            gender: Yup.string().oneOf(["male", "female"]).required(),
        }),
        onSubmit: (values) => passportMutation.mutate(values),
    });

    useEffect(() => {
        if (existing) {
            toast("Pasport ma'lumotlari avval kiritilgan", { icon: "ℹ️" });
        }
    }, [existing]);

    if (isLoading) {
        return <div className="text-center mt-20">Yuklanmoqda...</div>;
    }

    if (existing) {
        return (
            <div className="bg-gray-100 min-h-[80%] flex justify-center items-center mt-[6%]">
                <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-8">
                    <div className="flex justify-center mb-6"><img src={Logo} className="w-32" alt="logo" /></div>
                    <h2 className="text-2xl font-bold text-center mb-6">Pasport ma'lumotlari</h2>
                    <dl className="grid grid-cols-2 gap-4 text-sm">
                        <div><dt className="text-gray-500">Ism</dt><dd className="font-semibold">{existing.first_name}</dd></div>
                        <div><dt className="text-gray-500">Familiya</dt><dd className="font-semibold">{existing.last_name}</dd></div>
                        <div><dt className="text-gray-500">Otasining ismi</dt><dd className="font-semibold">{existing.third_name}</dd></div>
                        <div><dt className="text-gray-500">JSHSHIR</dt><dd className="font-semibold">{existing.jshshir}</dd></div>
                        <div><dt className="text-gray-500">Pasport</dt><dd className="font-semibold">{existing.passport_series_number}</dd></div>
                        <div><dt className="text-gray-500">Tug'ilgan sana</dt><dd className="font-semibold">{existing.date_of_birth}</dd></div>
                        <div><dt className="text-gray-500">Berilgan sana</dt><dd className="font-semibold">{existing.issue_date}</dd></div>
                        <div><dt className="text-gray-500">Amal qilish</dt><dd className="font-semibold">{existing.passport_expire_date}</dd></div>
                        <div><dt className="text-gray-500">Jinsi</dt><dd className="font-semibold">{existing.gender}</dd></div>
                        <div><dt className="text-gray-500">Manzil</dt><dd className="font-semibold">{existing.address}</dd></div>
                    </dl>
                    <div className="text-center mt-6">
                        <Link to="/create-application" className="inline-flex items-center font-semibold text-blue-500 hover:underline">
                            Arizaga o'tish <FaArrowRightLong className="ml-2" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const Field = ({ label, name, type = "text", as, children }) => (
        <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">{label}</label>
            {children || (
                <input
                    type={type}
                    name={name}
                    {...formik.getFieldProps(name)}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
            )}
            {formik.touched[name] && formik.errors[name] && (
                <p className="text-red-500 text-xs mt-1">{formik.errors[name]}</p>
            )}
        </div>
    );

    return (
        <div className="bg-gray-100 w-full flex mt-[4%] min-h-[80%] justify-center items-center">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl p-8">
                <div className="flex justify-center mb-4"><img src={Logo} className="w-32" alt="logo" /></div>
                <h2 className="text-2xl font-bold text-center mb-2">Pasport ma'lumotlari</h2>
                <p className="text-gray-500 text-sm text-center mb-6">Quyidagi maydonlarni to'ldiring</p>
                <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Field label="Pasport seriyasi va raqami (AA1234567)" name="passport_series_number">
                        <input
                            type="text"
                            name="passport_series_number"
                            value={formik.values.passport_series_number}
                            onChange={(e) => formik.setFieldValue("passport_series_number", e.target.value.toUpperCase())}
                            onBlur={formik.handleBlur}
                            maxLength={9}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500 uppercase"
                        />
                    </Field>
                    <Field label="JSHSHIR (14 raqam)" name="jshshir">
                        <IMaskInput
                            mask="00000000000000"
                            name="jshshir"
                            value={formik.values.jshshir}
                            onAccept={(v) => formik.setFieldValue("jshshir", v)}
                            onBlur={formik.handleBlur}
                            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                        />
                    </Field>
                    <Field label="Ism" name="first_name" />
                    <Field label="Familiya" name="last_name" />
                    <Field label="Otasining ismi" name="third_name" />
                    <Field label="Jinsi" name="gender">
                        <select name="gender" {...formik.getFieldProps("gender")} className="w-full px-3 py-2 border border-gray-300 rounded">
                            <option value="male">Erkak</option>
                            <option value="female">Ayol</option>
                        </select>
                    </Field>
                    <Field label="Tug'ilgan sana" name="date_of_birth" type="date" />
                    <Field label="Pasport berilgan sana" name="issue_date" type="date" />
                    <Field label="Pasport amal qilish muddati" name="passport_expire_date" type="date" />
                    <Field label="Millati" name="nationality" />
                    <Field label="Fuqaroligi" name="citizenship" />
                    <Field label="Davlat" name="country" />
                    <Field label="Viloyat" name="region" />
                    <Field label="Tuman" name="district" />
                    <div className="md:col-span-2">
                        <Field label="Manzil" name="address" />
                    </div>
                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            disabled={passportMutation.isPending}
                            className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-200 font-semibold disabled:opacity-60"
                        >
                            {passportMutation.isPending ? "Saqlanmoqda..." : "Saqlash"}
                        </button>
                    </div>
                </form>
                <div className="text-center mt-4">
                    <Link to="/create-application" className="text-sm text-gray-500 hover:underline">
                        Keyinroq to'ldiraman
                    </Link>
                </div>
            </div>
        </div>
    );
}
