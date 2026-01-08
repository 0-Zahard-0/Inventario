import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { TrendingUp, Users, Package, AlertTriangle, Download } from "lucide-react";
import SalesChart from "../components/organisms/SalesChart";
import { Button } from "../components/atoms/Button";

export default function Reports() {
    const [reportFilter, setReportFilter] = useState("This Year");

    const topProducts = [
        { name: "MacBook Pro 16", sales: "156 units sold", amount: "$2,499", icon: "💻" },
        { name: "AirPods Pro", sales: "134 units sold", amount: "$249", icon: "🎧" },
        { name: "Smartwatch", sales: "98 units sold", amount: "$199", icon: "⌚" },
    ];

    const handleDownload = () => {
        alert("Downloading report...");
    };

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-10">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Reports</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">View your inventory analytics and reports</p>
                    </div>
                    <div className="flex gap-3">
                        <select
                            value={reportFilter}
                            onChange={(e) => setReportFilter(e.target.value)}
                            className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-slate-700 dark:text-white px-4 py-2 rounded-lg text-sm font-medium outline-none focus:ring-0"
                        >
                            <option value="This Year">This Year</option>
                            <option value="This Month">This Month</option>
                            <option value="This Week">This Week</option>
                        </select>
                        <Button onClick={handleDownload} icon={Download}>
                            Download Report
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Total Revenue" value="$45,231" change="+ 12%" icon={<TrendingUp className="text-green-600" />} />
                    <StatCard title="Products Sold" value="1,234" change="+ 8%" icon={<Users className="text-indigo-600" />} />
                    <StatCard title="Low Stock Items" value="23" change="- 3%" icon={<Package className="text-indigo-600" />} />
                    <StatCard title="Out of Stock" value="5" change="- 2%" icon={<AlertTriangle className="text-red-600" />} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2"><SalesChart /></div>
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
                        <h3 className="font-bold text-slate-800 dark:text-white mb-6">Top Products</h3>
                        <div className="space-y-6">
                            {topProducts.map((p, i) => (
                                <div key={i} className="flex items-center justify-between border-b border-gray-50 dark:border-slate-800 pb-4 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center text-xl">{p.icon}</div>
                                        <div><p className="text-sm font-semibold text-slate-800 dark:text-white">{p.name}</p><p className="text-xs text-gray-500">{p.sales}</p></div>
                                    </div>
                                    <p className="font-bold text-indigo-600 dark:text-indigo-400">{p.amount}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}

function StatCard({ title, value, change, icon }: { title: string, value: string, change: string, icon: React.ReactNode }) {
    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-4">
                <p className="text-xs text-gray-400 font-bold uppercase">{title}</p>
                <div className="p-2 bg-gray-50 dark:bg-slate-800 rounded-lg">{icon}</div>
            </div>
            <h4 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h4>
            <p className={`text-xs mt-1 ${change.includes('+') ? 'text-green-600' : 'text-red-600'}`}>{change} <span className="text-gray-400">vs last month</span></p>
        </div>
    );
}

