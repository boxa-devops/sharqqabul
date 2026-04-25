import { cx } from "../../lib/cx";

export default function Card({ className, children, padding = true, hover = false, as: As = "div", ...rest }) {
    return (
        <As
            className={cx(
                "bg-white rounded-2xl shadow-card border border-surface-border transition-all duration-300 ease-smooth",
                padding && "p-6",
                hover && "hover:shadow-pop hover:-translate-y-0.5",
                className
            )}
            {...rest}
        >
            {children}
        </As>
    );
}

export function CardHeader({ title, description, action, className }) {
    return (
        <div className={cx("flex items-start justify-between gap-4 mb-4", className)}>
            <div>
                {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
                {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
            </div>
            {action && <div className="flex-shrink-0">{action}</div>}
        </div>
    );
}
