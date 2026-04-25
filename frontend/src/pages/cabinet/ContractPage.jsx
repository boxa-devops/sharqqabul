import { useQuery } from "@tanstack/react-query";
import { Download, FileSignature, Info } from "lucide-react";

import PageHeader from "../../components/ui/PageHeader";
import Card, { CardHeader } from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import Spinner from "../../components/ui/Spinner";
import { ContractStatus } from "../../Api/ApplicationApi";

const API_URL = import.meta.env.VITE_API_URL;

const downloadContract = (kind) => {
    const token = JSON.parse(localStorage.getItem("token") || "{}").access_token;
    fetch(`${API_URL}/api/user/contract/download/${kind}`, {
        headers: { Authorization: `Bearer ${token}` },
    })
        .then((res) => {
            if (!res.ok) throw new Error("Yuklab olishda xatolik");
            return res.blob();
        })
        .then((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `contract_${kind}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
        })
        .catch((e) => alert(e.message));
};

export default function ContractPage() {
    const { data: status, isLoading } = useQuery({
        queryKey: ["my-contract-status"],
        queryFn: ContractStatus,
        retry: false,
    });

    if (isLoading) return <div className="flex justify-center py-12"><Spinner size="lg" /></div>;

    return (
        <div className="space-y-6">
            <PageHeader
                title="Shartnoma"
                description="Tasdiqlanganidan so'ng shartnomalarni yuklab olish mumkin"
            />

            {!status ? (
                <Card>
                    <EmptyState
                        icon={<FileSignature className="h-8 w-8" />}
                        title="Shartnoma hali tayyor emas"
                        description="Arizangiz tasdiqlangandan so'ng shartnoma shu yerda ko'rinadi"
                    />
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader title="Ikki tomonlama shartnoma" description="Universitet va talaba o'rtasida" />
                        <Button
                            leftIcon={<Download className="h-4 w-4" />}
                            onClick={() => downloadContract("two_side")}
                            className="w-full"
                        >
                            PDF yuklab olish
                        </Button>
                    </Card>
                    <Card>
                        <CardHeader title="Uch tomonlama shartnoma" description="Universitet, talaba va vasiy" />
                        <Button
                            leftIcon={<Download className="h-4 w-4" />}
                            onClick={() => downloadContract("three_side")}
                            className="w-full"
                        >
                            PDF yuklab olish
                        </Button>
                    </Card>
                </div>
            )}

            <Card className="bg-brand-50 border-brand-200">
                <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-brand-700 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-gray-700">
                        Shartnomani chop etib, imzolab universitetga olib keling. Savollar bo'lsa qabul komissiyasiga murojaat qiling.
                    </div>
                </div>
            </Card>
        </div>
    );
}
