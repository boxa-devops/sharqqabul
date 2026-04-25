import { useQuery } from "@tanstack/react-query";
import { Download, FileSignature } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Button from "../../components/ui/Button";
import StatusBadge from "../../components/ui/StatusBadge";
import { ContractAdminApi } from "../../Api/ReferenceApi";

const API_URL = import.meta.env.VITE_API_URL;

const downloadContract = (kind, user_id) => {
    const token = JSON.parse(localStorage.getItem("token") || "{}").access_token;
    const path = kind === "two_side" ? "ikki" : "uch";
    fetch(`${API_URL}/api/contract/download/${path}/${user_id}`, {
        headers: { Authorization: `Bearer ${token}` },
    })
        .then((res) => { if (!res.ok) throw new Error("Yuklab olishda xatolik"); return res.blob(); })
        .then((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `contract_${kind}_${user_id}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
        })
        .catch((e) => alert(e.message));
};

export default function ContractsList() {
    const { data = [], isLoading } = useQuery({ queryKey: ["admin-contracts"], queryFn: ContractAdminApi.list });

    const columns = [
        { dataIndex: "id", title: "ID", sortable: true, width: 70 },
        { dataIndex: "user_id", title: "User ID", sortable: true, width: 90 },
        { dataIndex: "contract_type", title: "Turi", render: (v) => v === "two_side" ? "Ikki tomon" : "Uch tomon" },
        { dataIndex: "status", title: "Holat", render: (v) => <StatusBadge status={v ? "contract_signed" : "contract_pending"} /> },
        { dataIndex: "created_at", title: "Yaratilgan", render: (v) => v ? new Date(v).toLocaleDateString("uz-UZ") : "—" },
        {
            dataIndex: "actions", title: "", width: 120,
            render: (_, row) => (
                <Button variant="ghost" size="sm" leftIcon={<Download className="h-4 w-4" />} onClick={() => downloadContract(row.contract_type, row.user_id)}>
                    Yuklash
                </Button>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <PageHeader title="Shartnomalar" description="Yaratilgan shartnomalar ro'yxati" />
            <DataTable
                columns={columns}
                data={data}
                loading={isLoading}
                searchable
                searchPlaceholder="Foydalanuvchi ID bo'yicha qidirish..."
                empty={
                    <div className="py-12 text-center text-gray-500">
                        <FileSignature className="h-10 w-10 mx-auto mb-2 text-gray-300" />
                        Hali shartnomalar yaratilmagan
                    </div>
                }
            />
        </div>
    );
}
