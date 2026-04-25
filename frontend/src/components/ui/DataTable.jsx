import { useState, useMemo } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { cx } from "../../lib/cx";
import EmptyState from "./EmptyState";
import Spinner from "./Spinner";
import Input from "./Input";

export default function DataTable({
    columns,
    data = [],
    loading = false,
    empty,
    onRowClick,
    searchable = false,
    searchPlaceholder = "Qidirish...",
    pagination,
    rowKey = "id",
    className,
}) {
    const [search, setSearch] = useState("");
    const [sortKey, setSortKey] = useState(null);
    const [sortDir, setSortDir] = useState("asc");

    const filtered = useMemo(() => {
        let rows = data;
        if (search && searchable) {
            const q = search.toLowerCase();
            rows = rows.filter((r) =>
                Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(q))
            );
        }
        if (sortKey) {
            rows = [...rows].sort((a, b) => {
                const av = a[sortKey];
                const bv = b[sortKey];
                if (av == null) return 1;
                if (bv == null) return -1;
                if (av < bv) return sortDir === "asc" ? -1 : 1;
                if (av > bv) return sortDir === "asc" ? 1 : -1;
                return 0;
            });
        }
        return rows;
    }, [data, search, searchable, sortKey, sortDir]);

    const onSort = (key) => {
        if (sortKey === key) {
            setSortDir((d) => (d === "asc" ? "desc" : "asc"));
        } else {
            setSortKey(key);
            setSortDir("asc");
        }
    };

    return (
        <div className={cx("bg-white rounded-xl shadow-card border border-surface-border overflow-hidden", className)}>
            {searchable && (
                <div className="p-3 border-b border-surface-border">
                    <Input
                        placeholder={searchPlaceholder}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        leftIcon={<Search className="h-4 w-4" />}
                    />
                </div>
            )}
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-surface-border text-left text-xs uppercase tracking-wide text-gray-500">
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={col.key || col.dataIndex}
                                    className={cx(
                                        "px-4 py-3 font-semibold whitespace-nowrap",
                                        col.sortable && "cursor-pointer select-none hover:text-gray-700",
                                        col.headerClassName
                                    )}
                                    onClick={col.sortable ? () => onSort(col.dataIndex) : undefined}
                                    style={col.width ? { width: col.width } : undefined}
                                >
                                    <span className="inline-flex items-center gap-1">
                                        {col.title}
                                        {col.sortable && sortKey === col.dataIndex && (
                                            sortDir === "asc" ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />
                                        )}
                                    </span>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={columns.length} className="p-12 text-center"><Spinner /></td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan={columns.length}>{empty || <EmptyState />}</td></tr>
                        ) : (
                            filtered.map((row) => (
                                <tr
                                    key={row[rowKey]}
                                    onClick={onRowClick ? () => onRowClick(row) : undefined}
                                    className={cx(
                                        "border-b border-surface-border last:border-0 hover:bg-gray-50 transition",
                                        onRowClick && "cursor-pointer"
                                    )}
                                >
                                    {columns.map((col) => (
                                        <td
                                            key={col.key || col.dataIndex}
                                            className={cx("px-4 py-3 text-gray-700 align-middle", col.className)}
                                        >
                                            {col.render ? col.render(row[col.dataIndex], row) : row[col.dataIndex]}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {pagination && (
                <div className="px-4 py-3 border-t border-surface-border flex items-center justify-between bg-gray-50">
                    <div className="text-xs text-gray-500">
                        {pagination.from}–{pagination.to} / {pagination.total}
                    </div>
                    <div className="flex gap-2">
                        <button
                            onClick={pagination.onPrev}
                            disabled={pagination.page === 1}
                            className="text-xs px-3 py-1.5 rounded-md bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                        >
                            ← Oldingi
                        </button>
                        <button
                            onClick={pagination.onNext}
                            disabled={pagination.to >= pagination.total}
                            className="text-xs px-3 py-1.5 rounded-md bg-white border border-gray-300 hover:bg-gray-100 disabled:opacity-50"
                        >
                            Keyingi →
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
