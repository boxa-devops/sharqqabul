import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowRight, AlertCircle } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import FormField from "../../components/ui/FormField";
import Input from "../../components/ui/Input";
import Select from "../../components/ui/Select";
import Spinner from "../../components/ui/Spinner";

import { PassportGetApi } from "../../Api/RegisterApi";
import {
    StudyInfoGetMine,
    StudyInfoCreate,
    StudyInfoUpdate,
    ListStudyForms,
    ListStudyDirections,
    ListStudyTypes,
    ListStudyLanguages,
    ListEducationTypesPublic,
} from "../../Api/StudyInfoApi";

export default function StudyInfoPage() {
    const navigate = useNavigate();
    const qc = useQueryClient();

    const { data: passport, isLoading: passportLoading } = useQuery({
        queryKey: ["my-passport"], queryFn: PassportGetApi, retry: false,
    });
    const { data: existing, isLoading: studyLoading } = useQuery({
        queryKey: ["my-study-info"], queryFn: StudyInfoGetMine, retry: false,
    });

    const { data: forms = [] } = useQuery({ queryKey: ["ref-study-forms"], queryFn: ListStudyForms });
    const { data: types = [] } = useQuery({ queryKey: ["ref-study-types"], queryFn: ListStudyTypes });
    const { data: languages = [] } = useQuery({ queryKey: ["ref-study-langs"], queryFn: ListStudyLanguages });
    const { data: edu = [] } = useQuery({ queryKey: ["ref-edu-types"], queryFn: ListEducationTypesPublic });

    const isEdit = !!existing;

    const mutation = useMutation({
        mutationKey: ["save-study-info"],
        mutationFn: (payload) => (isEdit ? StudyInfoUpdate(payload) : StudyInfoCreate(payload)),
        onSuccess: () => {
            toast.success(isEdit ? "Yangilandi" : "Saqlandi");
            qc.invalidateQueries({ queryKey: ["my-study-info"] });
            navigate("/cabinet/application");
        },
        onError: (e) => toast.error(e.message),
    });

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            study_form_id: existing?.study_form?.id || "",
            study_direction_id: existing?.study_direction?.id || "",
            study_type_id: existing?.study_type?.id || "",
            study_language_id: existing?.study_language?.id || "",
            education_type_id: existing?.education_type?.id || "",
            graduate_year: existing?.graduate_year || "",
            certificate_path: existing?.certificate_path || "",
            dtm_sheet: existing?.dtm_sheet || "",
        },
        validationSchema: Yup.object({
            study_form_id: Yup.number().required("Majburiy"),
            study_direction_id: Yup.number().required("Majburiy"),
            study_type_id: Yup.number().required("Majburiy"),
            study_language_id: Yup.number().required("Majburiy"),
            education_type_id: Yup.number().required("Majburiy"),
            graduate_year: Yup.string().matches(/^\d{4}$/, "Yil 4 raqamdan iborat bo'lishi kerak").required("Majburiy"),
        }),
        onSubmit: (values) => {
            const payload = {
                ...values,
                study_form_id: Number(values.study_form_id),
                study_direction_id: Number(values.study_direction_id),
                study_type_id: Number(values.study_type_id),
                study_language_id: Number(values.study_language_id),
                education_type_id: Number(values.education_type_id),
                certificate_path: values.certificate_path || null,
                dtm_sheet: values.dtm_sheet || null,
            };
            mutation.mutate(payload);
        },
    });

    const { data: directions = [] } = useQuery({
        queryKey: ["ref-study-directions", formik.values.study_form_id],
        queryFn: () => ListStudyDirections(Number(formik.values.study_form_id)),
        enabled: !!formik.values.study_form_id,
    });

    useEffect(() => {
        if (formik.values.study_form_id && existing && existing.study_form?.id !== Number(formik.values.study_form_id)) {
            formik.setFieldValue("study_direction_id", "");
        }
        // eslint-disable-next-line
    }, [formik.values.study_form_id]);

    if (passportLoading || studyLoading) {
        return <div className="flex justify-center py-12"><Spinner size="lg" /></div>;
    }

    if (!passport) {
        return (
            <Card className="border-warning-500 border">
                <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-warning-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-gray-900">Avval pasport ma'lumotlarini to'ldiring</h3>
                        <p className="text-sm text-gray-600 mt-1">
                            Ta'lim ma'lumotlarini kiritishdan oldin pasport ma'lumotlari kerak bo'ladi.
                        </p>
                        <Button className="mt-4" onClick={() => navigate("/cabinet/passport")} rightIcon={<ArrowRight className="h-4 w-4" />}>
                            Pasportga o'tish
                        </Button>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Ta'lim ma'lumotlari"
                description="O'qish shakli, yo'nalishi va boshqa ma'lumotlarni tanlang"
            />
            <Card>
                <CardHeader title={isEdit ? "Tahrirlash" : "Yangi ma'lumot"} />
                <form onSubmit={formik.handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField label="Bitirgan ta'lim turi" required error={formik.touched.education_type_id && formik.errors.education_type_id}>
                        <Select name="education_type_id" {...formik.getFieldProps("education_type_id")}>
                            <option value="">— tanlang —</option>
                            {edu.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </Select>
                    </FormField>
                    <FormField label="Bitirgan yili" required error={formik.touched.graduate_year && formik.errors.graduate_year}>
                        <Input name="graduate_year" placeholder="2024" maxLength={4} {...formik.getFieldProps("graduate_year")} />
                    </FormField>
                    <FormField label="Ta'lim shakli" required error={formik.touched.study_form_id && formik.errors.study_form_id}>
                        <Select name="study_form_id" {...formik.getFieldProps("study_form_id")}>
                            <option value="">— tanlang —</option>
                            {forms.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </Select>
                    </FormField>
                    <FormField label="Ta'lim yo'nalishi" required error={formik.touched.study_direction_id && formik.errors.study_direction_id}>
                        <Select name="study_direction_id" disabled={!formik.values.study_form_id} {...formik.getFieldProps("study_direction_id")}>
                            <option value="">{formik.values.study_form_id ? "— tanlang —" : "Avval ta'lim shaklini tanlang"}</option>
                            {directions.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </Select>
                    </FormField>
                    <FormField label="Ta'lim turi (Bakalavr/Magistr)" required error={formik.touched.study_type_id && formik.errors.study_type_id}>
                        <Select name="study_type_id" {...formik.getFieldProps("study_type_id")}>
                            <option value="">— tanlang —</option>
                            {types.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </Select>
                    </FormField>
                    <FormField label="Ta'lim tili" required error={formik.touched.study_language_id && formik.errors.study_language_id}>
                        <Select name="study_language_id" {...formik.getFieldProps("study_language_id")}>
                            <option value="">— tanlang —</option>
                            {languages.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                        </Select>
                    </FormField>
                    <FormField label="Sertifikat havolasi (ixtiyoriy)" hint="Hozircha matnli URL. Keyinchalik fayl yuklash qo'shiladi">
                        <Input name="certificate_path" {...formik.getFieldProps("certificate_path")} />
                    </FormField>
                    <FormField label="DTM ariza varaqasi (ixtiyoriy)">
                        <Input name="dtm_sheet" {...formik.getFieldProps("dtm_sheet")} />
                    </FormField>
                    <div className="md:col-span-2 flex justify-end gap-2 pt-4 border-t border-surface-border">
                        <Button variant="secondary" type="button" onClick={() => navigate("/cabinet")}>Bekor qilish</Button>
                        <Button type="submit" loading={mutation.isPending}>
                            {isEdit ? "Yangilash" : "Saqlash"}
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
}
