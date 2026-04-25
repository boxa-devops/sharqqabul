import { Link, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import StatusBadge from "../../components/ui/StatusBadge";
import Spinner from "../../components/ui/Spinner";

import { PassportGetApi } from "../../Api/RegisterApi";
import { StudyInfoGetMine } from "../../Api/StudyInfoApi";
import { ApplicationGet, ApplicationCreate } from "../../Api/ApplicationApi";

const InfoRow = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-surface-border last:border-0">
        <span className="text-sm text-gray-500">{label}</span>
        <span className="text-sm font-medium text-gray-900 text-right">{value || "—"}</span>
    </div>
);

export default function ApplicationReviewPage() {
    const navigate = useNavigate();
    const qc = useQueryClient();

    const { data: passport, isLoading: l1 } = useQuery({ queryKey: ["my-passport"], queryFn: PassportGetApi, retry: false });
    const { data: studyInfo, isLoading: l2 } = useQuery({ queryKey: ["my-study-info"], queryFn: StudyInfoGetMine, retry: false });
    const { data: application, isLoading: l3 } = useQuery({ queryKey: ["my-application"], queryFn: ApplicationGet, retry: false });

    const submitMutation = useMutation({
        mutationFn: ApplicationCreate,
        onSuccess: () => {
            toast.success("Ariza yuborildi");
            qc.invalidateQueries({ queryKey: ["my-application"] });
        },
        onError: (e) => toast.error(e.message),
    });

    if (l1 || l2 || l3) return <div className="flex justify-center py-12"><Spinner size="lg" /></div>;

    if (!passport) {
        return (
            <Card className="border-warning-500 border">
                <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-warning-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-gray-900">Pasport ma'lumotlari to'ldirilmagan</h3>
                        <p className="text-sm text-gray-600 mt-1">Avval pasport ma'lumotlarini kiriting.</p>
                        <Button className="mt-4" onClick={() => navigate("/cabinet/passport")} rightIcon={<ArrowRight className="h-4 w-4" />}>
                            Pasportga o'tish
                        </Button>
                    </div>
                </div>
            </Card>
        );
    }

    if (!studyInfo) {
        return (
            <Card className="border-warning-500 border">
                <div className="flex items-start gap-3">
                    <AlertCircle className="h-6 w-6 text-warning-500 flex-shrink-0 mt-0.5" />
                    <div>
                        <h3 className="font-semibold text-gray-900">Ta'lim ma'lumotlari to'ldirilmagan</h3>
                        <p className="text-sm text-gray-600 mt-1">Ariza yuborish uchun avval ta'lim ma'lumotlarini kiriting.</p>
                        <Button className="mt-4" onClick={() => navigate("/cabinet/study-info")} rightIcon={<ArrowRight className="h-4 w-4" />}>
                            Ta'lim ma'lumotlariga o'tish
                        </Button>
                    </div>
                </div>
            </Card>
        );
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Ariza"
                description={application ? "Sizning yuborilgan arizangiz" : "Ma'lumotlarni tekshiring va arizani yuboring"}
            />

            {application ? (
                <Card className="border-success-500 border">
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="h-8 w-8 text-success-500" />
                        <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">Ariza muvaffaqiyatli yuborildi</h3>
                            <p className="text-sm text-gray-600 mt-0.5">Holat: <StatusBadge status={studyInfo.is_approved ? "approved" : "submitted"} /></p>
                        </div>
                    </div>
                </Card>
            ) : null}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader
                        title="Pasport ma'lumotlari"
                        action={<Link to="/cabinet/passport" className="text-xs text-brand-700 hover:underline">Tahrirlash</Link>}
                    />
                    <InfoRow label="Ism" value={passport.first_name} />
                    <InfoRow label="Familiya" value={passport.last_name} />
                    <InfoRow label="Otasining ismi" value={passport.third_name} />
                    <InfoRow label="JSHSHIR" value={passport.jshshir} />
                    <InfoRow label="Pasport" value={passport.passport_series_number} />
                    <InfoRow label="Tug'ilgan sana" value={passport.date_of_birth} />
                    <InfoRow label="Jinsi" value={passport.gender} />
                </Card>

                <Card>
                    <CardHeader
                        title="Ta'lim ma'lumotlari"
                        action={<Link to="/cabinet/study-info" className="text-xs text-brand-700 hover:underline">Tahrirlash</Link>}
                    />
                    <InfoRow label="Ta'lim shakli" value={studyInfo.study_form?.name} />
                    <InfoRow label="Yo'nalish" value={studyInfo.study_direction?.name} />
                    <InfoRow label="Ta'lim turi" value={studyInfo.study_type?.name} />
                    <InfoRow label="Ta'lim tili" value={studyInfo.study_language?.name} />
                    <InfoRow label="Bitirgan ta'lim" value={studyInfo.education_type?.name} />
                    <InfoRow label="Bitirgan yili" value={studyInfo.graduate_year} />
                </Card>
            </div>

            {!application && (
                <Card className="bg-brand-50 border-brand-200 border">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                        <div>
                            <h3 className="font-semibold text-gray-900">Tekshirib chiqdim, hammasi to'g'ri</h3>
                            <p className="text-sm text-gray-600 mt-1">
                                Arizani yuborganingizdan keyin admin uni ko'rib chiqadi
                            </p>
                        </div>
                        <Button
                            size="lg"
                            onClick={() => submitMutation.mutate()}
                            loading={submitMutation.isPending}
                            rightIcon={<ArrowRight className="h-4 w-4" />}
                        >
                            Arizani yuborish
                        </Button>
                    </div>
                </Card>
            )}
        </div>
    );
}
