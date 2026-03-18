import { useState } from 'react';
import Sidebar from './Sidebar';

export default function DashboardLayout({ children }) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            <Sidebar collapsed={sidebarCollapsed} onCollapse={setSidebarCollapsed} />
            <main
                className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-20' : 'ml-64'
                    }`}
            >
                <div className="min-h-screen p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
