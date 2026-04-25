import { cx } from "../../lib/cx";

export default function PageHeader({ title, description, breadcrumb, action, className }) {
    return (
        <div className={cx("flex items-end justify-between gap-4 mb-6", className)}>
            <div>
                {breadcrumb && <div className="text-xs text-gray-500 mb-1">{breadcrumb}</div>}
                <h1 className="text-2xl font-semibold tracking-tight text-gray-900">{title}</h1>
                {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
            </div>
            {action && <div className="flex-shrink-0">{action}</div>}
        </div>
    );
}
