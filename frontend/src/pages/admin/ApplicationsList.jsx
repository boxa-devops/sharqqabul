import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Search, Download, Check, FileText } from "lucide-react";

import axiosInstance from "../../Api/axiosinstance";
import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import DataTable from "../../components/ui/DataTable";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import StatusBadge from "../../components/ui/StatusBadge";
import FormField from "../../components/ui/FormField";
import { ContractAdminApi, StudyFormApi } from "../../Api/ReferenceApi";

const API_URL = import.meta.env.VITE_API_URL;

const fetchApplications = async (params) => {
    const res = await axiosInstance.get(`${API_URL}/api/study_info/applications`, { params });
    return res.data;
};

const downloadExcel = () => {
    const token = JSON.parse(localStorage.getItem("token") || "{}").access_token;
    fetch(`${API_URL}/api/study_info/study-info/excel`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.blob())
        .then((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "applications.xlsx";
            a.click();
            URL.revokeObjectURL(url);
        });
};

export default function ApplicationsList() {
    const qc = useQueryClient();
    const [page, setPage] = useState(1);
    const [limit] = useState(20);
    const [filters, setFilters] = useState({});
    const [contracting, setContracting] = useState(null);
    const [eduCourseLevel, setEduCourseLevel] = useState("1");

    const params = { ...filters, limit, offset: (page - 1) * limit };
    const { data, isLoading } = useQuery({
        queryKey: ["admin-applications", params],
        queryFn: () => fetchApplications(params),
    });

    const { data: forms = [] } = useQuery({ queryKey: ["ref-study-forms"], queryFn: StudyFormApi.list });

    const generateM = useMutation({
        mutationFn: ContractAdminApi.generate,
        onSuccess: () => {
            toast.success("Shartnoma yaratildi");
            setContracting(null);
            qc.invalidateQueries({ queryKey: ["admin-applications"] });
        },
        onError: (e) => toast.error(e.message),
    });

    const rows = data?.data || data || [];
    const total = data?.total ?? rows.length;

    const columns = [
        { dataIndex: "id", title: "#", sortable: true, width: 60 },
        {
            dataIndex: "passport_data",
            title: "Abituriyent",
            render: (p) => p ? (
                <div>
                    <div className="font-medium text-gray-900">{p.first_name} {p.last_name}</div>
                    <div className="text-xs text-gray-500">{p.jshshir}</div>
                </div>
            ) : "—",
        },
        {
            dataIndex: "study_direction",
            title: "Yo'nalish",
            render: (d) => d?.name || "—",
        },
        {
            dataIndex: "study_form",
            title: "Shakl",
            render: (f) => f?.name || "—",
        },
        {
            dataIndex: "study_language",
            title: "Tili",
            render: (l) => l?.name || "—",
        },
        { dataIndex: "graduate_year", title: "Bitirgan", width: 90 },
        {
            dataIndex: "is_approved",
            title: "Holat",
            render: (v) => <StatusBadge status={v ? "approved" : "submitted"} />,
        },
        {
            dataIndex: "actions",
            title: "",
            width: 140,
            render: (_, row) => (
                row.is_approved ? (
                    <Button variant="ghost" size="sm" leftIcon={<Download className="h-4 w-4" />}>
                        Shartnoma
                    </Button>
                ) : (
                    <Button variant="primary" size="sm" leftIcon={<Check className="h-4 w-4" />} onClick={(e) => { e.stopPropagation(); setContracting(row); }}>
                        Tasdiqlash
                    </Button>
                )
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <PageHeader
                title="Arizalar"
                description="Abituriyent arizalari ro'yxati"
                action={
                    <Button variant="secondary" leftIcon={<Download className="h-4 w-4" />} onClick={downloadExcel}>
                        Excel yuklab olish
                    </Button>
                }
            />

            <Card padding={false} className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    <Input placeholder="Ism" leftIcon={<Search className="h-4 w-4" />} onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, first_name: e.target.value || undefined })); }} />
                    <Input placeholder="Familiya" onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, last_name: e.target.value || undefined })); }} />
                    <Input placeholder="JSHSHIR" onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, jshshir: e.target.value || undefined })); }} />
                    <Input placeholder="Hudud" onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, region: e.target.value || undefined })); }} />
                    <Select onChange={(e) => { setPage(1); setFilters((f) => ({ ...f, study_form: e.target.value || undefined })); }}>
                        <option value="">Hamma shakllar</option>
                        {forms.map((f) => <option key={f.id} value={f.name}>{f.name}</option>)}
                    </Select>
                </div>
            </Card>

            <DataTable
                columns={columns}
                data={rows}
                loading={isLoading}
                pagination={{
                    page,
                    from: (page - 1) * limit + 1,
                    to: Math.min(page * limit, total),
                    total,
                    onPrev: () => setPage((p) => Math.max(1, p - 1)),
                    onNext: () => setPage((p) => p + 1),
                }}
            />

            <Modal
                open={!!contracting}
                onClose={() => setContracting(null)}
                title="Shartnoma yaratish"
                description={contracting?.passport_data ? `${contracting.passport_data.first_name} ${contracting.passport_data.last_name}` : ""}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setContracting(null)}>Bekor qilish</Button>
                        <Button
                            onClick={() => generateM.mutate({ user_id: contracting.user_id, edu_course_level: Number(eduCourseLevel) })}
                            loading={generateM.isPending}
                            leftIcon={<FileText className="h-4 w-4" />}
                        >Yaratish</Button>
                    </>
                }
            >
                <FormField label="Kurs darajasi" hint="1-kursga qabul standart">
                    <Select value={eduCourseLevel} onChange={(e) => setEduCourseLevel(e.target.value)}>
                        <option value="1">1-kurs</option>
                        <option value="2">2-kurs</option>
                        <option value="3">3-kurs</option>
                        <option value="4">4-kurs</option>
                    </Select>
                </FormField>
                <p className="text-sm text-gray-500 mt-3">
                    Tasdiqlash ikki tomonlama va uch tomonlama shartnomalarni avtomatik yaratadi va AMO CRM da liderni yangilaydi.
                </p>
            </Modal>
        </div>
    );
}
