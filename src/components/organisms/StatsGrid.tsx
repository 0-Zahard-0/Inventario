import { DollarSign, ShoppingCart, TrendingDown, Users, TrendingUp } from "lucide-react"

const stats = [
    {
        title: "Total Sales",
        value: "$45,231",
        change: "+12%",
        trend: "up",
        icon: DollarSign,
        iconBg: "bg-emerald-100 dark:bg-emerald-500/20",
        iconColor: "text-emerald-600 dark:text-emerald-400",
    },
    {
        title: "Total Purchase",
        value: "$23,456",
        change: "+8%",
        trend: "up",
        icon: ShoppingCart,
        iconBg: "bg-blue-100 dark:bg-blue-500/20",
        iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
        title: "Total Expenses",
        value: "$12,789",
        change: "-3%",
        trend: "down",
        icon: TrendingDown,
        iconBg: "bg-amber-100 dark:bg-amber-500/20",
        iconColor: "text-amber-600 dark:text-amber-400",
    },
    {
        title: "Total Users",
        value: "1,234",
        change: "+18%",
        trend: "up",
        icon: Users,
        iconBg: "bg-indigo-100 dark:bg-indigo-500/20",
        iconColor: "text-indigo-600 dark:text-indigo-400",
    },
]

export default function StatsGrid() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
                <div
                    key={stat.title}
                    className="overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
                >
                    <div className="flex items-start justify-between">
                        <div className="space-y-2">
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
                            <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stat.value}</p>
                            <div className="flex items-center gap-1">
                                {stat.trend === "up" ? (
                                    <TrendingUp className="h-4 w-4 text-emerald-500" />
                                ) : (
                                    <TrendingDown className="h-4 w-4 text-red-500" />
                                )}
                                <span className={`text-sm font-medium ${stat.trend === "up" ? "text-emerald-500" : "text-red-500"}`}>
                  {stat.change}
                </span>
                                <span className="text-sm text-slate-400 dark:text-slate-500">vs last month</span>
                            </div>
                        </div>
                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.iconBg}`}>
                            <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
