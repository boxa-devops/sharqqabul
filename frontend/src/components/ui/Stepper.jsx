import { Check } from "lucide-react";
import { cx } from "../../lib/cx";

export default function Stepper({ steps, currentIndex }) {
    return (
        <ol className="flex flex-col sm:flex-row gap-3 sm:gap-0 sm:items-center w-full">
            {steps.map((step, idx) => {
                const completed = idx < currentIndex;
                const active = idx === currentIndex;
                return (
                    <li key={step.key || idx} className="flex sm:flex-1 items-center gap-3">
                        <div className="flex items-center gap-3 flex-shrink-0">
                            <div
                                className={cx(
                                    "h-10 w-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ease-smooth",
                                    completed && "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-glow",
                                    active && "bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow-lg ring-4 ring-brand-100 scale-110",
                                    !completed && !active && "border-2 border-gray-200 text-gray-400 bg-white"
                                )}
                            >
                                {completed ? <Check className="h-5 w-5" /> : idx + 1}
                            </div>
                            <div className="min-w-0">
                                <div className={cx("text-sm font-semibold", active ? "text-brand-800" : completed ? "text-gray-900" : "text-gray-500")}>
                                    {step.title}
                                </div>
                                {step.description && (
                                    <div className="text-xs text-gray-500 truncate">{step.description}</div>
                                )}
                            </div>
                        </div>
                        {idx !== steps.length - 1 && (
                            <div className="hidden sm:block flex-1 mx-3 h-0.5 relative bg-gray-200 overflow-hidden">
                                <div
                                    className={cx(
                                        "absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-500 ease-smooth",
                                        completed ? "w-full" : "w-0"
                                    )}
                                />
                            </div>
                        )}
                    </li>
                );
            })}
        </ol>
    );
}
