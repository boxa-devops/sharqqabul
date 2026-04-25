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
import ConfirmDialog from "../../components/ui/ConfirmDialog";

/**
 * Generic single-field reference list page.
 * Used for StudyForm, StudyType, StudyLanguage, EducationType, Role.
 */
export default function SimpleReferenceList({ title, description, queryKey, api, fieldLabel = "Nomi" }) {
    const qc = useQueryClient();
    const [editing, setEditing] = useState(null);
    const [creating, setCreating] = useState(false);
    const [deleting, setDeleting] = useState(null);

    const { data = [], isLoading } = useQuery({ queryKey: [queryKey], queryFn: api.list });

    const createM = useMutation({
        mutationFn: api.create,
        onSuccess: () => { toast.success("Yaratildi"); setCreating(false); qc.invalidateQueries({ queryKey: [queryKey] }); },
        onError: (e) => toast.error(e.message),
    });
    const updateM = useMutation({
        mutationFn: ({ id, payload }) => api.update(id, payload),
        onSuccess: () => { toast.success("Yangilandi"); setEditing(null); qc.invalidateQueries({ queryKey: [queryKey] }); },
        onError: (e) => toast.error(e.message),
    });
    const deleteM = useMutation({
        mutationFn: api.remove,
        onSuccess: () => { toast.success("O'chirildi"); setDeleting(null); qc.invalidateQueries({ queryKey: [queryKey] }); },
        onError: (e) => toast.error(e.message),
    });

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: { name: editing?.name || "" },
        validationSchema: Yup.object({ name: Yup.string().required("Majburiy") }),
        onSubmit: (values) => {
            if (editing) updateM.mutate({ id: editing.id, payload: values });
            else createM.mutate(values);
        },
    });

    const columns = [
        { dataIndex: "id", title: "ID", sortable: true, width: 80 },
        { dataIndex: "name", title: fieldLabel, sortable: true },
        {
            dataIndex: "actions",
            title: "",
            width: 140,
            render: (_, row) => (
                <div className="flex gap-1 justify-end" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" leftIcon={<Edit2 className="h-4 w-4" />} onClick={() => setEditing(row)}>Tahrir</Button>
                    <Button variant="ghost" size="sm" leftIcon={<Trash2 className="h-4 w-4 text-danger-500" />} onClick={() => setDeleting(row)} />
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <PageHeader
                title={title}
                description={description}
                action={
                    <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => { formik.resetForm(); setCreating(true); }}>
                        Qo'shish
                    </Button>
                }
            />
            <DataTable
                columns={columns}
                data={data}
                loading={isLoading}
                searchable
                searchPlaceholder={`${title} qidirish...`}
                rowKey="id"
            />
            <Modal
                open={creating || !!editing}
                onClose={() => { setCreating(false); setEditing(null); }}
                title={editing ? `${title} - tahrirlash` : `${title} - yaratish`}
                footer={
                    <>
                        <Button variant="secondary" onClick={() => { setCreating(false); setEditing(null); }}>Bekor qilish</Button>
                        <Button onClick={formik.submitForm} loading={createM.isPending || updateM.isPending}>Saqlash</Button>
                    </>
                }
            >
                <form onSubmit={formik.handleSubmit}>
                    <FormField label={fieldLabel} required error={formik.touched.name && formik.errors.name}>
                        <Input name="name" {...formik.getFieldProps("name")} autoFocus />
                    </FormField>
                </form>
            </Modal>
            <ConfirmDialog
                open={!!deleting}
                onClose={() => setDeleting(null)}
                onConfirm={() => deleteM.mutate(deleting.id)}
                title="O'chirish"
                description={`"${deleting?.name}" o'chirilsinmi? Bu amalni qaytarib bo'lmaydi.`}
                danger
                loading={deleteM.isPending}
            />
        </div>
    );
}
