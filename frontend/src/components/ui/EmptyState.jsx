import { Inbox } from "lucide-react";
import { cx } from "../../lib/cx";

export default function EmptyState({
    icon,
    title = "Ma'lumot yo'q",
    description,
    action,
    className,
}) {
    return (
        <div className={cx("flex flex-col items-center justify-center py-12 text-center", className)}>
            <div className="bg-surface-muted rounded-full p-4 text-brand-700">
                {icon || <Inbox className="h-8 w-8" />}
            </div>
            <h3 className="mt-4 text-base font-semibold text-gray-900">{title}</h3>
            {description && <p className="mt-1 text-sm text-gray-500 max-w-md">{description}</p>}
            {action && <div className="mt-6">{action}</div>}
        </div>
    );
}
