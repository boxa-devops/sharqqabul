import { cx } from "../../lib/cx";

const variants = {
    primary: "bg-gradient-to-br from-brand-500 to-brand-700 text-white hover:from-brand-600 hover:to-brand-800 shadow-sm hover:shadow-glow-lg focus:ring-brand-300",
    secondary: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 focus:ring-brand-300",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-brand-300",
    soft: "bg-brand-50 text-brand-700 hover:bg-brand-100 focus:ring-brand-300",
    danger: "bg-gradient-to-br from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 shadow-sm focus:ring-red-300",
    success: "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700 shadow-sm focus:ring-emerald-300",
    accent: "bg-gradient-to-br from-cyan-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-cyan-700 shadow-sm focus:ring-cyan-300",
    link: "bg-transparent text-brand-700 hover:text-brand-900 hover:underline px-0 py-0 focus:ring-0",
};

const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-2.5 text-base",
    xl: "px-6 py-3 text-base",
};

export default function Button({
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    leftIcon,
    rightIcon,
    className,
    children,
    type = "button",
    ...rest
}) {
    return (
        <button
            type={type}
            disabled={disabled || loading}
            className={cx(
                "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 ease-smooth focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[.98]",
                variants[variant],
                sizes[size],
                variant === "link" && "shadow-none active:scale-100",
                className
            )}
            {...rest}
        >
            {loading && (
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                </svg>
            )}
            {!loading && leftIcon}
            {children}
            {!loading && rightIcon}
        </button>
    );
}
