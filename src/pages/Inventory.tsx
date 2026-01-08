import DashboardLayout from "../layouts/DashboardLayout";
import InventoryTable from "../components/organisms/InventoryTable";

export default function Inventory() {
    return (
        <DashboardLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Inventory Management</h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">Manage your products, track stock, and update prices.</p>
            </div>
            <InventoryTable />
        </DashboardLayout>
    );
}
