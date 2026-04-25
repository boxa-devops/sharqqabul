import { forwardRef } from "react";
import { cx } from "../../lib/cx";

const Select = forwardRef(function Select(
    { className, error, children, ...rest },
    ref
) {
    return (
        <select
            ref={ref}
            className={cx(
                "w-full rounded-lg border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300 transition",
                error ? "border-danger-500" : "border-gray-300 focus:border-brand-500",
                className
            )}
            {...rest}
        >
            {children}
        </select>
    );
});

export default Select;
