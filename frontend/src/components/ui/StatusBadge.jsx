import Badge from "./Badge";

const STATUS_MAP = {
    submitted: { tone: "brand", label: "Yuborilgan" },
    under_review: { tone: "warning", label: "Ko'rib chiqilmoqda" },
    approved: { tone: "success", label: "Tasdiqlangan" },
    rejected: { tone: "danger", label: "Rad etilgan" },
    contract_pending: { tone: "accent", label: "Shartnoma kutilmoqda" },
    contract_signed: { tone: "success", label: "Shartnoma imzolangan" },
    pending: { tone: "warning", label: "Kutilmoqda" },
    active: { tone: "success", label: "Faol" },
    inactive: { tone: "neutral", label: "Faol emas" },
    true: { tone: "success", label: "Tasdiqlangan" },
    false: { tone: "warning", label: "Tasdiqlanmagan" },
};

export default function StatusBadge({ status }) {
    const key = String(status ?? "").toLowerCase();
    const cfg = STATUS_MAP[key] || { tone: "neutral", label: String(status ?? "—") };
    return <Badge tone={cfg.tone}>{cfg.label}</Badge>;
}
