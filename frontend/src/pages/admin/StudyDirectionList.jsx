import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { Plus, Edit2, Trash2 } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import DataTable from "../../components/ui/DataTable";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import FormField from "../../components/ui/FormField";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import ConfirmDialog from "../../components/ui/ConfirmDialog";

import { StudyDirectionApi, StudyFormApi } from "../../Api/ReferenceApi";

const fmt = (n) => new Intl.NumberFormat("uz-UZ").format(n || 0);

export default function StudyDirectionList() {
    const qc = useQueryClient();
    const [editing, setEditing] = useState(null);
    const [creating, setCreating] = useState(false);
    const [deleting, setDeleting] = useState(null);

    const { data: directions = [], isLoading } = useQuery({
        queryKey: ["ref-study-directions-admin"],
        queryFn: StudyDirectionApi.list,
    });
    const { data: forms = [] } = useQuery({ queryKey: ["ref-study-forms"], queryFn: StudyFormApi.list });

    const createM = useMutation({
        mutationFn: StudyDirectionApi.create,
        onSuccess: () => { toast.success("Yaratildi"); setCreating(false); qc.invalidateQueries({ queryKey: ["ref-study-directions-admin"] }); },
        onError: (e) => toast.error(e.message),
    });
    const updateM = useMutation({
        mutationFn: ({ id, payload }) => StudyDirectionApi.update(id, payload),
        onSuccess: () => { toast.success("Yangilandi"); setEditing(null); qc.invalidateQueries({ queryKey: ["ref-study-directions-admin"] }); },
        onError: (e) => toast.error(e.message),
    });
    const deleteM = useMutation({
        mutationFn: StudyDirectionApi.remove,
        onSuccess: () => { toast.success("O'chirildi"); setDeleting(null); qc.invalidateQueries({ queryKey: ["ref-study-directions-admin"] }); },
        onError: (e) => toast.error(e.message),
    });

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: editing?.name || "",
            exam_title: editing?.exam_title || "",
            education_years: editing?.education_years || 4,
            contract_sum: editing?.contract_sum || 0,
            study_code: editing?.study_code || "",
            study_form_id: editing?.study_form_id || "",
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Majburiy"),
            exam_title: Yup.string().required("Majburiy"),
            education_years: Yup.number().min(1).max(7).required("Majburiy"),
            contract_sum: Yup.number().min(0).required("Majburiy"),
            study_code: Yup.string().required("Majburiy"),
            study_form_id: Yup.number().required("Majburiy"),
        }),
        onSubmit: (values) => {
            const payload = { ...values, education_years: Number(values.education_years), contract_sum: Number(values.contract_sum), study_form_id: Number(values.study_form_id) };
            if (editing) updateM.mutate({ id: editing.id, payload });
            else createM.mutate(payload);
        },
    });

    const formName = (id) => forms.find((f) => f.id === id)?.name || "—";

    const columns = [
        { dataIndex: "id", title: "ID", sortable: true, width: 60 },
        { dataIndex: "study_code", title: "Kod", sortable: true, width: 100 },
        { dataIndex: "name", title: "Yo'nalish", sortable: true },
        { dataIndex: "study_form_id", title: "Shakli", render: (v) => formName(v) },
        { dataIndex: "exam_title", title: "Imtihon" },
        { dataIndex: "education_years", title: "Yil", width: 80, render: (v) => `${v} yil` },
        { dataIndex: "contract_sum", title: "Kontrakt", sortable: true, width: 140, render: (v) => fmt(v) + " UZS" },
        {
            dataIndex: "actions", title: "", width: 120,
            render: (_, row) => (
                <div className="flex gap-1 justify-end">
                    <Button variant="ghost" size="sm" leftIcon={<Edit2 className="h-4 w-4" />} onClick={() => setEditing(row)} />
                    <Button variant="ghost" size="sm" leftIcon={<Trash2 className="h-4 w-4 text-danger-500" />} onClick={() => setDeleting(row)} />
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <PageHeader
                title="Ta'lim yo'nalishlari"
                description="Universitet yo'nalishlari va kontrakt narxlari"
                action={<Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => { formik.resetForm(); setCreating(true); }}>Qo'shish</Button>}
            />
            <DataTable columns={columns} data={directions} loading={isLoading} searchable searchPlaceholder="Yo'nalish qidirish..." />
            <Modal
                open={creating || !!editing}
                onClose={() => { setCreating(false); setEditing(null); }}
                title={editing ? "Tahrirlash" : "Yangi yo'nalish"}
                size="lg"
                footer={
                    <>
                        <Button variant="secondary" onClick={() => { setCreating(false); setEditing(null); }}>Bekor qilish</Button>
                        <Button onClick={formik.submitForm} loading={createM.isPending || updateM.isPending}>Saqlash</Button>
                    </>
                }
            >
                <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField label="Nomi" required error={formik.touched.name && formik.errors.name}>
                        <Input name="name" {...formik.getFieldProps("name")} />
                    </FormField>
                    <FormField label="Kod" required error={formik.touched.study_code && formik.errors.study_code}>
                        <Input name="study_code" {...formik.getFieldProps("study_code")} />
                    </FormField>
                    <FormField label="Imtihon nomi" required error={formik.touched.exam_title && formik.errors.exam_title}>
                        <Input name="exam_title" {...formik.getFieldProps("exam_title")} />
                    </FormField>
                    <FormField label="Ta'lim shakli" required error={formik.touched.study_form_id && formik.errors.study_form_id}>
                        <Select name="study_form_id" {...formik.getFieldProps("study_form_id")}>
                            <option value="">— tanlang —</option>
                            {forms.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                        </Select>
                    </FormField>
                    <FormField label="O'qish yillari" required error={formik.touched.education_years && formik.errors.education_years}>
                        <Input type="number" name="education_years" min={1} max={7} {...formik.getFieldProps("education_years")} />
                    </FormField>
                    <FormField label="Kontrakt summasi (UZS)" required error={formik.touched.contract_sum && formik.errors.contract_sum}>
                        <Input type="number" name="contract_sum" min={0} {...formik.getFieldProps("contract_sum")} />
                    </FormField>
                </form>
            </Modal>
            <ConfirmDialog
                open={!!deleting}
                onClose={() => setDeleting(null)}
                onConfirm={() => deleteM.mutate(deleting.id)}
                title="Yo'nalishni o'chirish"
                description={`"${deleting?.name}" o'chirilsinmi?`}
                danger
                loading={deleteM.isPending}
            />
        </div>
    );
}
