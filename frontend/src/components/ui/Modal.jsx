import { Dialog, DialogPanel, DialogTitle, DialogBackdrop } from "@headlessui/react";
import { X } from "lucide-react";
import { cx } from "../../lib/cx";

const sizes = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
};

export default function Modal({
    open,
    onClose,
    title,
    description,
    size = "md",
    children,
    footer,
    closable = true,
}) {
    return (
        <Dialog open={open} onClose={closable ? onClose : () => {}} className="relative z-50">
            <DialogBackdrop
                transition
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm transition data-[closed]:opacity-0 duration-200 ease-out"
            />
            <div className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto">
                <DialogPanel
                    transition
                    className={cx(
                        "w-full bg-white rounded-xl shadow-pop overflow-hidden transition data-[closed]:opacity-0 data-[closed]:scale-95 duration-200 ease-out",
                        sizes[size]
                    )}
                >
                    {(title || closable) && (
                        <div className="flex items-start justify-between gap-4 p-5 border-b border-surface-border">
                            <div>
                                {title && (
                                    <DialogTitle className="text-lg font-semibold text-gray-900">
                                        {title}
                                    </DialogTitle>
                                )}
                                {description && (
                                    <p className="text-sm text-gray-500 mt-0.5">{description}</p>
                                )}
                            </div>
                            {closable && (
                                <button
                                    onClick={onClose}
                                    className="text-gray-400 hover:text-gray-600 transition"
                                    aria-label="Close"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            )}
                        </div>
                    )}
                    <div className="p-5">{children}</div>
                    {footer && (
                        <div className="px-5 py-4 bg-gray-50 border-t border-surface-border flex justify-end gap-2">
                            {footer}
                        </div>
                    )}
                </DialogPanel>
            </div>
        </Dialog>
    );
}
