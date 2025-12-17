"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiGrid, FiUsers, FiUser, FiLayers, FiBox, FiPackage, FiAlertTriangle, FiFileText, FiBarChart2, } from "react-icons/fi";

export default function Sidebar() {
    const pathname = usePathname();

    const item = (href, icon, label) => (
        <Link
            href={href}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-lg transition 
        ${pathname === href
                    ? "bg-blue-500 text-white"
                    : "text-gray-600 hover:text-blue-500"
                }`}
        >
            {icon}
            {label}
        </Link>
    );

    return (
        <aside className="w-64 bg-white border-r border-black/10">
            {/* LOGO */}
            <div className="h-18 w-auto px-6 flex items-center border-b border-black/10">
                <Image
                    src="/images/logo.png"
                    alt="Dobson Homeo Pharmacy"
                    width={540}
                    height={540}
                    priority
                />
            </div>

            {/* MENU */}
            <nav className="p-4 space-y-6 text-[14px]">
                <div>
                    {item("/dashboard", <FiGrid />, "Dashboard")}
                </div>

                <div>
                    <p className="text-lg font-medium text-gray-600 mb-2">User Management</p>
                    <div className="space-y-1">
                        {item("/employees", <FiUsers />, "Employees")}
                        {item("/customers", <FiUser />, "Customers")}
                    </div>
                </div>

                <div>
                    <p className="text-lg font-medium text-gray-600 mb-2">Product Management</p>
                    <div className="space-y-1">
                        {item("/categories", <FiLayers />, "Medicine Category")}
                        {item("/units", <FiBox />, "Medicine Unit")}
                        {item("/medicines", <FiPackage />, "Medicines")}
                        {item("/stocks", <FiPackage />, "Medicine Stocks")}
                        {item("/breakage", <FiAlertTriangle />, "Bottle Breakage")}
                        {item("/low-stocks", <FiAlertTriangle />, "Low Stocks")}
                    </div>
                </div>

                <div>
                    <p className="text-lg font-medium text-gray-600 mb-2">Billing Management</p>
                    <div className="space-y-1">
                        {item("/billing", <FiFileText />, "Billing")}
                        {item("/invoice", <FiFileText />, "Invoice")}
                        {item("/due-clearance", <FiFileText />, "Due Clearance")}
                    </div>
                </div>

                <div>
                    <p className="text-lg font-medium text-gray-600 mb-2">Report Management</p>
                    <div className="space-y-1 ">
                        {item("/reports", <FiBarChart2 />, "Overall Billing Report")}
                        {item("/inventory-report", <FiBarChart2 />, "Inventory Report")}
                        {item("/wastage-report", <FiBarChart2 />, "Wastage Report")}
                    </div>
                </div>
            </nav>
        </aside>
    );
}
