import { ShoppingCart, Package, UserPlus, TrendingUp, ArrowRight } from "lucide-react";

const activities = [
    {
        id: 1,
        title: "New order #1234 received",
        time: "2 minutes ago",
        icon: ShoppingCart,
        color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    },
    {
        id: 2,
        title: "Product 'Wireless Earbuds' is low on stock",
        time: "15 minutes ago",
        icon: Package,
        color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    },
    {
        id: 3,
        title: "New customer registered",
        time: "1 hour ago",
        icon: UserPlus,
        color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    },
    {
        id: 4,
        title: "Sales target achieved for Q4",
        time: "3 hours ago",
        icon: TrendingUp,
        color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
    },
];

export default function RecentActivity() {
    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 flex flex-col h-full transition-colors">
            <div className="p-6 border-b border-gray-100 dark:border-slate-800">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Activity</h3>
            </div>

            <div className="p-6 flex-1">
                <div className="space-y-6">
                    {activities.map((item) => (
                        <div key={item.id} className="flex gap-4">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${item.color}`}>
                                <item.icon className="w-5 h-5" />
                            </div>

                            <div>
                                <p className="text-sm font-medium text-slate-800 dark:text-white">{item.title}</p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-4 border-t border-gray-100 dark:border-slate-800">
                <button className="flex items-center text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium transition-colors">
                    View all activity <ArrowRight className="w-4 h-4 ml-1" />
                </button>
            </div>
        </div>
    );
}