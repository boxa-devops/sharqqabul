import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Search, UserPlus } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Card, { CardHeader } from "../../components/ui/Card";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import FormField from "../../components/ui/FormField";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import StatusBadge from "../../components/ui/StatusBadge";
import { UserDataApi, RoleApi } from "../../Api/ReferenceApi";

const InfoRow = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-surface-border last:border-0">
        <span className="text-sm text-gray-500">{label}</span>
        <span className="text-sm font-medium text-gray-900">{value || "—"}</span>
    </div>
);

export default function UsersList() {
    const qc = useQueryClient();
    const [filters, setFilters] = useState({});
    const [selected, setSelected] = useState(null);
    const [assignRole, setAssignRole] = useState(false);
    const [newRoleId, setNewRoleId] = useState("");

    const { data = [], isLoading } = useQuery({
        queryKey: ["users-list", filters],
        queryFn: () => UserDataApi.listByPassport(filters),
    });
    const { data: counts } = useQuery({ queryKey: ["users-counts"], queryFn: UserDataApi.counts });
    const { data: roles = [] } = useQuery({ queryKey: ["ref-roles"], queryFn: RoleApi.list });

    const assignM = useMutation({
        mutationFn: ({ user_id, role_id }) => RoleApi.assign(user_id, role_id),
        onSuccess: () => {
            toast.success("Rol o'zgartirildi");
            setAssignRole(false);
            qc.invalidateQueries({ queryKey: ["users-list"] });
        },
        onError: (e) => toast.error(e.message),
    });

    const columns = [
        { dataIndex: "user_id", title: "ID", sortable: true, width: 70 },
        { dataIndex: "first_name", title: "Ism", sortable: true },
        { dataIndex: "last_name", title: "Familiya", sortable: true },
        { dataIndex: "phone_number", title: "Telefon", render: (v) => v ? `+${v}` : "—" },
        { dataIndex: "jshshir", title: "JSHSHIR" },
        { dataIndex: "region", title: "Hudud" },
        { dataIndex: "is_approved", title: "Holat", render: (v) => <StatusBadge status={v ? "approved" : "submitted"} /> },
    ];

    return (
        <div className="space-y-6">
            <PageHeader
                title="Foydalanuvchilar"
                description="Ro'yxatdan o'tgan abituriyentlar"
            />

            {counts && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card><div className="text-sm text-gray-500">Pasport bilan</div><div className="text-2xl font-semibold mt-1">{counts.users_with_passport_data ?? "—"}</div></Card>
                    <Card><div className="text-sm text-gray-500">Ariza yuborganlar</div><div className="text-2xl font-semibold mt-1">{counts.users_with_study_info ?? "—"}</div></Card>
                    <Card><div className="text-sm text-gray-500">Shartnomasi borlar</div><div className="text-2xl font-semibold mt-1">{counts.users_with_contract ?? "—"}</div></Card>
                </div>
            )}

            <Card padding={false} className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <Input placeholder="Ism" leftIcon={<Search className="h-4 w-4" />} onChange={(e) => setFilters((f) => ({ ...f, first_name: e.target.value || undefined }))} />
                    <Input placeholder="Familiya" onChange={(e) => setFilters((f) => ({ ...f, last_name: e.target.value || undefined }))} />
                    <Input placeholder="JSHSHIR" onChange={(e) => setFilters((f) => ({ ...f, jshshir: e.target.value || undefined }))} />
                    <Input placeholder="Hudud" onChange={(e) => setFilters((f) => ({ ...f, region: e.target.value || undefined }))} />
                </div>
            </Card>

            <DataTable
                columns={columns}
                data={data}
                loading={isLoading}
                onRowClick={(row) => setSelected(row)}
                rowKey="user_id"
            />

            <Modal
                open={!!selected}
                onClose={() => setSelected(null)}
                title="Foydalanuvchi tafsilotlari"
                size="lg"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setSelected(null)}>Yopish</Button>
                        <Button onClick={() => { setNewRoleId(""); setAssignRole(true); }}>Rol berish</Button>
                    </>
                }
            >
                {selected && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <CardHeader title="Pasport" />
                            <InfoRow label="Ism" value={selected.first_name} />
                            <InfoRow label="Familiya" value={selected.last_name} />
                            <InfoRow label="Otasining ismi" value={selected.third_name} />
                            <InfoRow label="JSHSHIR" value={selected.jshshir} />
                            <InfoRow label="Pasport" value={selected.passport_series_number} />
                            <InfoRow label="Hudud" value={selected.region} />
                            <InfoRow label="Telefon" value={selected.phone_number} />
                        </div>
                        <div>
                            <CardHeader title="Ariza" />
                            <InfoRow label="Yo'nalish" value={selected.study_direction_name} />
                            <InfoRow label="Shakli" value={selected.study_form} />
                            <InfoRow label="Tili" value={selected.study_language} />
                            <InfoRow label="Turi" value={selected.study_type} />
                            <InfoRow label="Bitirgan ta'lim" value={selected.education_type} />
                            <InfoRow label="Tasdiqlangan" value={selected.is_approved ? "Ha" : "Yo'q"} />
                        </div>
                    </div>
                )}
            </Modal>

            <Modal
                open={assignRole}
                onClose={() => setAssignRole(false)}
                title="Yangi rol berish"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => setAssignRole(false)}>Bekor qilish</Button>
                        <Button
                            onClick={() => assignM.mutate({ user_id: selected.user_id, role_id: Number(newRoleId) })}
                            disabled={!newRoleId}
                            loading={assignM.isPending}
                        >Tasdiqlash</Button>
                    </>
                }
            >
                <FormField label="Rol">
                    <Select value={newRoleId} onChange={(e) => setNewRoleId(e.target.value)}>
                        <option value="">— tanlang —</option>
                        {roles.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                    </Select>
                </FormField>
            </Modal>
        </div>
    );
}
