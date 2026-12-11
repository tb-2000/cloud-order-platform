import {
    Menu,
    ChevronRight,
    RefreshCw,
} from 'lucide-react';

import { useLocation } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';

interface HeaderProps {
    onMenuClick: () => void;
}

export default function Header({
    onMenuClick,
}: HeaderProps) {
    const location = useLocation();

    const {
        isSuccess,
        isError,
        isFetching,
        refetch,
    } = useProducts();

    const pageName =
        location.pathname === '/products'
            ? 'Products'
            : 'Overview';

    const status = isError
        ? {
            label: 'API unavailable',
            color: 'bg-red-500',
        }
        : isSuccess
            ? {
                label: 'API connected',
                color: 'bg-emerald-500',
            }
            : {
                label: 'Connecting',
                color: 'bg-amber-500',
            };

    return (
        <header className="sticky top-0 z-20 flex h-16
                           items-center justify-between border-b
                           border-slate-200 bg-white px-4 sm:px-8">

            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
                    aria-label="Open navigation"
                >
                    <Menu size={22} />
                </button>

                <div className="flex items-center gap-2 text-sm">
                    <span className="hidden text-slate-400 sm:inline">
                        Workspace
                    </span>

                    <ChevronRight
                        size={15}
                        className="hidden text-slate-400 sm:block"
                    />

                    <span className="font-medium text-slate-700">
                        {pageName}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-xs
                                font-medium text-slate-600">
                    <span
                        className={`h-2 w-2 rounded-full ${status.color}`}
                    />
                    {status.label}
                </div>

                <button
                    onClick={() => void refetch()}
                    disabled={isFetching}
                    title="Refresh product data"
                    aria-label="Refresh product data"
                    className="rounded-lg border border-slate-200
                               p-2 hover:bg-slate-100
                               disabled:opacity-50"
                >
                    <RefreshCw
                        size={17}
                        className={isFetching ? 'animate-spin' : ''}
                    />
                </button>
            </div>
        </header>
    );
}