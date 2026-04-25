import { cx } from "../../lib/cx";

const tones = {
    neutral: "bg-gray-100 text-gray-700 ring-1 ring-gray-200/50",
    brand: "bg-brand-50 text-brand-700 ring-1 ring-brand-200/50",
    success: "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200/50",
    warning: "bg-amber-50 text-amber-700 ring-1 ring-amber-200/50",
    danger: "bg-red-50 text-red-700 ring-1 ring-red-200/50",
    accent: "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200/50",
};

export default function Badge({ tone = "neutral", className, children, dot = false }) {
    return (
        <span
            className={cx(
                "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium",
                tones[tone],
                className
            )}
        >
            {dot && <span className={cx("h-1.5 w-1.5 rounded-full", {
                "bg-gray-500": tone === "neutral",
                "bg-brand-500": tone === "brand",
                "bg-emerald-500": tone === "success",
                "bg-amber-500": tone === "warning",
                "bg-red-500": tone === "danger",
                "bg-cyan-500": tone === "accent",
            })} />}
            {children}
        </span>
    );
}
