import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { LogOut, User as UserIcon } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import Spinner from "../../components/ui/Spinner";
import { PassportGetApi } from "../../Api/RegisterApi";
import { logout, getDecoded } from "../../lib/auth";

const Row = ({ label, value }) => (
    <div className="flex justify-between py-2 border-b border-surface-border last:border-0">
        <span className="text-sm text-gray-500">{label}</span>
        <span className="text-sm font-medium text-gray-900">{value || "—"}</span>
    </div>
);

export default function ProfilePage() {
    const navigate = useNavigate();
    const decoded = getDecoded();
    const { data: passport, isLoading } = useQuery({
        queryKey: ["my-passport"], queryFn: PassportGetApi, retry: false,
    });

    return (
        <div className="space-y-6">
            <PageHeader title="Profil" description="Hisobingiz ma'lumotlari" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 text-center">
                    <div className="h-20 w-20 mx-auto rounded-full bg-brand-100 text-brand-800 flex items-center justify-center">
                        <UserIcon className="h-10 w-10" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold">+{decoded?.sub}</h3>
                    <p className="text-sm text-gray-500">{decoded?.role || (decoded?.role_id === 2 ? "admin" : "user")}</p>
                    <Button variant="danger" className="mt-6 w-full" onClick={logout} leftIcon={<LogOut className="h-4 w-4" />}>
                        Hisobdan chiqish
                    </Button>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader
                        title="Pasport ma'lumotlari"
                        action={
                            <Button variant="secondary" size="sm" onClick={() => navigate("/cabinet/passport")}>
                                {passport ? "Tahrirlash" : "Kiritish"}
                            </Button>
                        }
                    />
                    {isLoading ? (
                        <div className="flex justify-center py-8"><Spinner /></div>
                    ) : passport ? (
                        <div className="space-y-1">
                            <Row label="Ism" value={passport.first_name} />
                            <Row label="Familiya" value={passport.last_name} />
                            <Row label="Otasining ismi" value={passport.third_name} />
                            <Row label="JSHSHIR" value={passport.jshshir} />
                            <Row label="Pasport" value={passport.passport_series_number} />
                            <Row label="Tug'ilgan sana" value={passport.date_of_birth} />
                            <Row label="Jinsi" value={passport.gender} />
                            <Row label="Manzil" value={passport.address} />
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500">Pasport ma'lumotlari hali kiritilmagan</p>
                    )}
                </Card>
            </div>
        </div>
    );
}
