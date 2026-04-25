import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import axiosInstance from "../Api/axiosinstance";
import { ApplicationCreateApi } from "../Api/RegisterApi";

import Logo from "../assets/images/logo.png";

const API_URL = import.meta.env.VITE_API_URL;

const fetchExisting = async () => {
    try {
        const res = await axiosInstance.get(`${API_URL}/api/user/application`);
        return res.data;
    } catch (e) {
        if (e?.response?.status === 404) return null;
        throw e;
    }
};

export default function CreateApplicationPage() {
    const navigate = useNavigate();

    const { data: existing, refetch, isLoading } = useQuery({
        queryKey: ["my-application"],
        queryFn: fetchExisting,
        retry: false,
    });

    const createMutation = useMutation({
        mutationKey: ["create-application"],
        mutationFn: ApplicationCreateApi,
        onSuccess: () => {
            toast.success("Ariza yaratildi");
            refetch();
        },
        onError: (e) => toast.error(e.message),
    });

    return (
        <div className="bg-gray-100 w-full flex mt-[8%] min-h-[80%] justify-center items-center overflow-hidden">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-10 text-center">
                <div className="flex justify-center mb-6">
                    <img src={Logo} className="w-44" alt="logo" />
                </div>
                <h2 className="text-2xl font-bold mb-4">Arizani yaratish</h2>

                {isLoading ? (
                    <p className="text-gray-500">Yuklanmoqda...</p>
                ) : existing ? (
                    <div className="bg-green-50 border border-green-200 rounded p-4">
                        <p className="font-semibold text-green-700">Sizning arizangiz mavjud</p>
                        <pre className="text-left text-xs mt-2 bg-white p-2 rounded overflow-auto">
                            {JSON.stringify(existing, null, 2)}
                        </pre>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-600 mb-6">Arizani yaratish uchun tugmani bosing.</p>
                        <button
                            onClick={() => createMutation.mutate()}
                            disabled={createMutation.isPending}
                            className="bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600 transition duration-200 font-semibold disabled:opacity-60"
                        >
                            {createMutation.isPending ? "Yaratilmoqda..." : "Ariza yaratish"}
                        </button>
                    </>
                )}

                <div className="mt-6 flex justify-center gap-4 text-sm">
                    <Link to="/passport" className="text-blue-500 hover:underline">Pasport ma'lumotlari</Link>
                    <span className="text-gray-300">|</span>
                    <Link to="/login" className="text-gray-500 hover:underline">Kirish sahifasi</Link>
                </div>
            </div>
        </div>
    );
}
