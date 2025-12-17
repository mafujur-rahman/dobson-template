import StatCard from "@/components/statecard/StateCard";

export default function DashboardPage() {
  return (
    <div className="bg-gray-100 min-h-screen p-4 lg:p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Welcome to the Dashboard</h1>

      {/* TOP STATS + DAILY CASH REPORT */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* TOP STATS */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard title="Total Types of Medicine" value="26826" />
            <StatCard title="Total Medicine Pack" value="25123" />
            <StatCard title="Total Units of Medicine" value="369454" />
            <StatCard title="Total Billings" value="0" />
            <StatCard title="Total Purchase Amount" value="₹ 0" />
            <StatCard title="Total Sale Amount" value="₹ 0" />
            <StatCard title="Total Employees" value="1" />
            <StatCard title="Total Customers" value="0" />
            <StatCard title="Wastage Medicine (units)" value="0" />
          </div>
        </div>

        {/* DAILY CASH REPORT */}
        <div className="flex-1 bg-white rounded-lg border border-black/10 shadow-sm p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-lg">
              Daily Cash Report - Dec. 17, 2025
            </h2>
            <span className="text-blue-500 text-sm cursor-pointer">
              View All
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <StatCard title="Total Sale Amount" value="₹0" />
            <StatCard title="Paid Amount" value="₹0" />
            <StatCard title="Due Billing Amount" value="₹0" />
            <StatCard title="Total Billings" value="0" />
            <StatCard title="Due Clearance Amount" value="₹0" />
            <StatCard title="Total Clearance" value="0" />
          </div>
        </div>
      </div>

      {/* CHART */}
      <div className="bg-white rounded-lg border border-black/10 shadow-sm p-6">
        <h2 className="font-semibold mb-4 text-lg">
          Last 30 Days Billing Totals
        </h2>

        <div className="relative h-56 border border-black/10 rounded">
          <div className="absolute inset-0 flex flex-col justify-between p-4">
            {[5, 4, 3, 2, 1, 0].map((v) => (
              <div
                key={v}
                className="flex items-center gap-2 text-xs text-gray-400"
              >
                <span>₹{v}</span>
                <div className="flex-1 border-t border-dashed border-gray-200" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* OVERALL REPORT */}
        <div className="bg-white rounded-lg border border-black/10 shadow-sm p-6">
          <h2 className="font-semibold mb-4">Overall Report</h2>

          <div className="h-40 flex items-center justify-center text-gray-400 text-sm">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-orange-400 rounded-full" />
                Purchase: ₹0
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Sales: ₹0
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-4 text-xs mt-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-blue-500 rounded-full" />
              Sales
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-orange-400 rounded-full" />
              Purchase
            </span>
          </div>
        </div>

        {/* MEDICINE LIST */}
        <div className="xl:col-span-2 bg-white rounded-lg border border-black/10 shadow-sm">
          <div className="flex justify-between items-center p-6 border-b border-black/10">
            <h2 className="font-semibold">Medicine List</h2>
            <span className="text-blue-500 text-sm cursor-pointer">
              View All
            </span>
          </div>

          <div className="px-6 py-6">
            <table className="w-full text-sm border border-black/10 border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left border-r border-black/10">Medicine Name</th>
                  <th className="p-3 text-left border-r border-black/10">Pack Size</th>
                  <th className="p-3 text-left border-r border-black/10">Unit Sale Price</th>
                  <th className="p-3 text-left border-r border-black/10">Total Medicine</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["C R ALBA-200 1 TAB", "1 TAB", "₹6.000", "17430"],
                  ["ACID CHRYSO OINTMENT 25 GM", "25 GM", "₹70.000", "600"],
                  ["VITAMIN B12 PLUS TABLETS 1 STRIP", "1 STRIP", "₹150.000", "360"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-black/10">
                    <td className="p-3 border-r border-black/10">{row[0]}</td>
                    <td className="p-3 border-r border-black/10">{row[1]}</td>
                    <td className="p-3 border-r border-black/10">{row[2]}</td>
                    <td className="p-3 border-r border-black/10">{row[3]}</td>
                    <td className="p-3">
                      <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
                        Available
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* LAST ROW */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LATEST ADD MEDICINE STOCK */}
        <div className="xl:col-span-2 bg-white rounded-lg border border-black/10 shadow-sm">
          <div className="flex justify-between items-center p-6 border-b border-black/10">
            <h2 className="font-semibold">Latest Add Medicine Stock</h2>
            <span className="text-blue-500 text-sm cursor-pointer">View All</span>
          </div>

          <div className="px-6 py-6">
            <table className="w-full text-sm border border-black/10 border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left border-r border-black/10">Medicine Name</th>
                  <th className="p-3 text-center border-r border-black/10">Total Pack Case</th>
                  <th className="p-3 text-center border-r border-black/10">Purchase Price</th>
                  <th className="p-3 text-center">Amount</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["MAGNESIUM PHOS - 6X 25 GM", "144"],
                  ["MAGNESIUM PHOS - 200X 25 GM", "96"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-black/10">
                    <td className="p-3 border-r border-black/10">{row[0]}</td>
                    <td className="p-3 text-center border-r border-black/10">{row[1]}</td>
                    <td className="p-3 text-center border-r border-black/10">₹0.00</td>
                    <td className="p-3 text-center">₹0.00</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* LATEST BILLING */}
        <div className="bg-white rounded-lg border border-black/10 shadow-sm">
          <div className="flex justify-between items-center p-6 border-b border-black/10">
            <h2 className="font-semibold">Latest Billing</h2>
            <span className="text-blue-500 text-sm cursor-pointer">View All</span>
          </div>

          <div className="px-6 py-6">
            <table className="w-full text-sm border border-black/10 border-collapse">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-left border-r border-black/10">Billing No</th>
                  <th className="p-3 text-center border-r border-black/10">Amount</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={3} className="p-6 text-center text-gray-400 border-t border-black/10">
                    No Data Found
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
