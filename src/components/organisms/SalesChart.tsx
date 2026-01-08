import { useState } from "react";

export default function SalesChart() {
    const [filter, setFilter] = useState("This Year");

    const yearData = [
        { p: 45, s: 55 }, { p: 40, s: 65 }, { p: 50, s: 55 }, { p: 45, s: 60 },
        { p: 65, s: 75 }, { p: 60, s: 70 }, { p: 70, s: 85 }, { p: 65, s: 80 },
        { p: 75, s: 90 }, { p: 80, s: 85 }, { p: 85, s: 95 }, { p: 90, s: 100 }
    ];

    const monthData = [
        { p: 60, s: 80 }, { p: 70, s: 85 }, { p: 65, s: 90 }, { p: 80, s: 95 }
    ];

    const weekData = [
        { p: 30, s: 50 }, { p: 40, s: 60 }, { p: 35, s: 55 },
        { p: 50, s: 70 }, { p: 45, s: 65 }, { p: 60, s: 80 }, { p: 75, s: 90 }
    ];

    const data = filter === "This Year" ? yearData : filter === "This Month" ? monthData : weekData;

    return (
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-gray-100 dark:border-slate-800 shadow-sm h-full transition-colors">
            <div className="flex justify-between items-center mb-10">
                <h3 className="font-bold text-slate-800 dark:text-white">Sales Overview</h3>

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 dark:text-slate-300 cursor-pointer font-medium"
                >
                    <option value="This Year">This Year</option>
                    <option value="This Month">This Month</option>
                    <option value="This Week">This Week</option>
                </select>
            </div>

            <div className="h-64 flex items-end gap-3 px-2 mb-8">
                {data.map((item, i) => (
                    <div key={i} className="flex-1 flex items-end gap-1 h-full">
                        <div className="flex-1 bg-teal-400 rounded-t-sm transition-all duration-500" style={{ height: `${item.p}%` }}></div>
                        <div className="flex-1 bg-indigo-500 rounded-t-sm transition-all duration-500" style={{ height: `${item.s}%` }}></div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-6">
                <div className="flex justify-between text-[11px] text-gray-400 font-medium px-2">
                    {filter === "This Year" && (
                        <><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></>
                    )}
                    {filter === "This Month" && (
                        <><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></>
                    )}
                    {filter === "This Week" && (
                        <><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></>
                    )}
                </div>

                <div className="flex justify-center items-center gap-4 text-[11px] font-medium text-gray-500">
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-teal-400"></span> Purchase
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Sales
                    </div>
                </div>
            </div>
        </div>
    );
}