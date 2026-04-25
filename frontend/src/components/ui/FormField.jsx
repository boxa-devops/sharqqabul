import { cx } from "../../lib/cx";

export default function FormField({ label, error, hint, required, className, children }) {
    return (
        <div className={cx("space-y-1", className)}>
            {label && (
                <label className="block text-sm font-medium text-gray-700">
                    {label}
                    {required && <span className="text-danger-500 ml-0.5">*</span>}
                </label>
            )}
            {children}
            {error ? (
                <p className="text-xs text-danger-700">{error}</p>
            ) : hint ? (
                <p className="text-xs text-gray-500">{hint}</p>
            ) : null}
        </div>
    );
}
