import { forwardRef } from "react";
import { cx } from "../../lib/cx";

const Input = forwardRef(function Input(
    { className, error, leftIcon, rightIcon, type = "text", ...rest },
    ref
) {
    return (
        <div className="relative">
            {leftIcon && (
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    {leftIcon}
                </span>
            )}
            <input
                ref={ref}
                type={type}
                className={cx(
                    "w-full rounded-lg border bg-white px-3 py-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-300 transition",
                    error ? "border-danger-500" : "border-gray-300 focus:border-brand-500",
                    leftIcon && "pl-9",
                    rightIcon && "pr-9",
                    className
                )}
                {...rest}
            />
            {rightIcon && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    {rightIcon}
                </span>
            )}
        </div>
    );
});

export default Input;
