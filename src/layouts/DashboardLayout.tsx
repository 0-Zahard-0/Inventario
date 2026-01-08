import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Sidebar from "../components/organisms/Sidebar";
import { Bell, AlertTriangle, Menu } from "lucide-react";
import { ThemeToggle } from "../components/atoms/ThemeToggle";
import { ProductService, type Product } from "../services/productService";
import { AuthService } from "../services/authService";
import { useNavigate } from "react-router-dom";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
    const navigate = useNavigate();
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [products, setProducts] = useState<Product[]>([]);
    const bellRef = useRef<HTMLDivElement | null>(null);

    const handleLogout = () => {
        AuthService.logout();
        setIsLogoutModalOpen(false);
        navigate("/");
    };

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
            if (e.key === "Escape") {
                setIsNotificationsOpen(false);
                setIsLogoutModalOpen(false);
                setIsSidebarOpen(false);
            }
        };
        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("mousedown", onMouseDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [isNotificationsOpen]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsSidebarOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="relative min-h-screen bg-slate-50 dark:bg-slate-950 flex">
            <Sidebar
                onLogoutClick={() => setIsLogoutModalOpen(true)}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 lg:pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-4 sm:px-6 backdrop-blur-sm dark:border-slate-700 dark:bg-slate-900/80">
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setIsSidebarOpen(true)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>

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
                                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                                        {outOfStock.length}
                                    </span>
                                )}
                            </button>

                            {isNotificationsOpen && (
                                <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-slate-900">
                                    <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-700">
                                        <div className="text-sm font-semibold text-red-600 dark:text-red-400">Out of stock</div>
                                        <div className="text-xs text-slate-500 dark:text-slate-400">{outOfStock.length} item(s)</div>
                                    </div>
                                    <ul className="max-h-72 overflow-auto py-1">
                                        {outOfStock.map((p) => (
                                            <li key={p.id ?? p.sku}>
                                                <div className="px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/60">
                                                    <div className="text-sm font-medium text-slate-800 dark:text-white">{p.name}</div>
                                                    <div className="text-xs text-slate-500 dark:text-slate-400">SKU: {p.sku}</div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="ml-2 flex items-center gap-3">
                            <button
                                onClick={() => setIsLogoutModalOpen(true)}
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white ring-2 ring-indigo-600/20"
                            >
                                JD
                            </button>
                        </div>
                    </div>
                </header>
                <main className="p-4 sm:p-6">{children}</main>
            </div>

            {isLogoutModalOpen && (
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                    <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400">
                                <AlertTriangle className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Sign Out</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Are you sure you want to log out?</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => setIsLogoutModalOpen(false)} className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800">Cancel</button>
                            <button onClick={handleLogout} className="flex-1 px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-700 shadow-lg shadow-red-500/20">Sign Out</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
