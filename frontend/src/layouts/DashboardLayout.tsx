import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="lg:ml-64">
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="mx-auto max-w-400 p-4 sm:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}