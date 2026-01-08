import DashboardLayout from "../layouts/DashboardLayout";
import StatsGrid from "../components/organisms/StatsGrid";
import SalesChart from "../components/organisms/SalesChart";
import RecentActivity from "../components/organisms/RecentActivity";
import { Button } from "../components/atoms/Button";

export default function Dashboard() {

    const handleDownloadReport = () => {
        const dashboardData = [
            ["DASHBOARD SUMMARY REPORT"],
            ["Generated Date", new Date().toLocaleString()],
            [],
            ["METRICS OVERVIEW"],
            ["Metric", "Value", "Trend"],
            ["Total Revenue", "$45,231", "+20.1%"],
            ["Active Users", "+2350", "+180.1%"],
            ["Sales", "+12,234", "+19%"],
            ["Active Now", "+573", "+201"],
            [],
            ["Note", "This is a snapshot of your current dashboard status."]
        ];

        const csvContent = "data:text/csv;charset=utf-8," + dashboardData.map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "Dashboard_Summary.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Dashboard</h2>
                        <p className="text-slate-500 dark:text-slate-400">Welcome back, here's what's happening today.</p>
                    </div>

                    <Button onClick={handleDownloadReport}>
                        Download Report
                    </Button>
                </div>

                <StatsGrid />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        <SalesChart />
                    </div>
                    <div>
                        <RecentActivity />
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
