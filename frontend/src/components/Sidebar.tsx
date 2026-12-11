import {
    Layers3,
    LayoutDashboard,
    Package,
    Activity,
    ChartNoAxesCombined,
    ExternalLink,
    X,
} from 'lucide-react';

import { NavLink } from 'react-router-dom';

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const navigation = [
    {
        name: 'Overview',
        path: '/',
        icon: LayoutDashboard,
    },
    {
        name: 'Products',
        path: '/products',
        icon: Package,
    },
];

const monitoringLinks = [
    {
        name: 'Grafana',
        url: 'http://localhost:3000',
        icon: Activity,
    },
    {
        name: 'Prometheus',
        url: 'http://localhost:9090',
        icon: ChartNoAxesCombined,
    },
];

export default function Sidebar({
    open,
    onClose,
}: SidebarProps) {
    return (
        <>
            {open && (
                <button
                    className="fixed inset-0 z-30 bg-black/40 lg:hidden"
                    onClick={onClose}
                    aria-label="Close navigation"
                />
            )}

            <aside
                className={`
                    fixed inset-y-0 left-0 z-40
                    flex w-64 flex-col bg-slate-900
                    text-slate-300 transition-transform
                    lg:translate-x-0
                    ${open ? 'translate-x-0' : '-translate-x-full'}
                `}
            >
                <div className="flex items-center gap-3 px-6 py-7">
                    <div className="rounded-xl bg-blue-600 p-2.5">
                        <Layers3 size={24} className="text-white" />
                    </div>

                    <div>
                        <h1 className="font-bold text-white">
                            Cloud Order
                        </h1>
                        <p className="text-xs text-slate-400">
                            Platform
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="ml-auto lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>

                <nav className="flex-1 space-y-8 px-4 py-4">
                    <div>
                        <p className="mb-3 px-3 text-xs font-semibold
                                      uppercase tracking-widest text-slate-500">
                            Workspace
                        </p>

                        <div className="space-y-1">
                            {navigation.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    end={item.path === '/'}
                                    onClick={onClose}
                                    className={({ isActive }) => `
                                        flex items-center gap-3
                                        rounded-lg px-3 py-3
                                        text-sm font-medium transition-colors
                                        ${isActive
                                            ? 'bg-blue-600 text-white'
                                            : 'hover:bg-slate-800 hover:text-white'}
                                    `}
                                >
                                    <item.icon size={19} />
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="mb-3 px-3 text-xs font-semibold
                                      uppercase tracking-widest text-slate-500">
                            Observability
                        </p>

                        <div className="space-y-1">
                            {monitoringLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-lg
                                               px-3 py-3 text-sm transition-colors
                                               hover:bg-slate-800 hover:text-white"
                                >
                                    <item.icon size={19} />
                                    {item.name}

                                    <ExternalLink
                                        size={13}
                                        className="ml-auto text-slate-500"
                                    />
                                </a>
                            ))}
                        </div>
                    </div>
                </nav>

                <div className="border-t border-slate-800 p-6">
                    <p className="text-sm font-medium text-slate-300">
                        Cloud Order Platform
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                        Local development
                    </p>
                </div>
            </aside>
        </>
    );
}