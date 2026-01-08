import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "../components/organisms/Sidebar";
import { Bell } from "lucide-react";
import { ThemeToggle } from "../components/atoms/ThemeToggle";
import { ProductService, type Product } from "../services/productService";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const bellRef = useRef<HTMLDivElement | null>(null);

    const refreshProducts = useCallback(async () => {
        const data = await ProductService.getAll();
        setProducts(data);
    }, []);

    useEffect(() => {
        const t = window.setTimeout(() => { void refreshProducts(); }, 0);

        const onProductsChanged = () => { void refreshProducts(); };
        window.addEventListener("products:changed", onProductsChanged as EventListener);

        const id = window.setInterval(() => { void refreshProducts(); }, 2000);

        return () => {
            window.clearTimeout(t);
            window.clearInterval(id);
            window.removeEventListener("products:changed", onProductsChanged as EventListener);
        };
    }, [refreshProducts]);

    const outOfStock = useMemo(() => products.filter((p) => p.stock === 0), [products]);

    useEffect(() => {
        const onMouseDown = (e: MouseEvent) => {
            if (!isNotificationsOpen) return;
            const target = e.target as Node | null;
            if (bellRef.current && target && !bellRef.current.contains(target)) setIsNotificationsOpen(false);
        };
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setIsNotificationsOpen(false);
        };
        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [isNotificationsOpen]);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <Sidebar />
            <div className="pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80">
                    <div className="flex-1" />
                    <div className="flex items-center gap-2">
                        <ThemeToggle />

                        <div ref={bellRef} className="relative">
                            <button
                                type="button"
                                onClick={() => setIsNotificationsOpen((v) => !v)}
                                className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                            >
                                <Bell className="h-5 w-5" />
                                {outOfStock.length > 0 && (
                                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold leading-none text-white">
                                        {outOfStock.length}
                                    </span>
                                )}
                                <span className="sr-only">Notifications</span>
                            </button>

                            {isNotificationsOpen && (
                                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
                                    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700">
                                        <div className="text-sm font-semibold text-red-600 dark:text-red-400">
                                            Out of stock
                                        </div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">
                                            {outOfStock.length} item(s)
                                        </div>
                                    </div>

                                    {outOfStock.length === 0 ? (
                                        <div className="px-4 py-4 text-sm text-slate-500 dark:text-slate-400">
                                            No out-of-stock products.
                                        </div>
                                    ) : (
                                        <ul className="max-h-72 overflow-auto py-1">
                                            {outOfStock.map((p) => (
                                                <li key={p.id ?? `${p.sku}-${p.name}`}>
                                                    <div className="px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60">
                                                        <div className="text-sm font-medium text-slate-800 dark:text-white">
                                                            {p.name}
                                                        </div>
                                                        <div className="text-xs text-slate-500 dark:text-slate-400">
                                                            SKU: {p.sku}
                                                        </div>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="ml-2 flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white ring-2 ring-indigo-600/20">
                                JD
                            </div>
                        </div>
                    </div>
                </header>
                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
