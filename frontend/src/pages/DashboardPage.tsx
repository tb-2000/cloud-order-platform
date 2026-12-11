import {
    Package,
    Boxes,
    Wallet,
    TriangleAlert,
} from 'lucide-react';

import { useProducts } from '../hooks/useProducts';

import StatCard from '../components/StatCard';
import ProductTable from '../components/ProductTable';

import {
    formatCurrency,
    formatNumber,
} from '../utils/formatters';

export default function DashboardPage() {
    const {
        data: products,
        isError,
    } = useProducts();

    const items = products ?? [];

    const totalProducts = items.length;

    const totalStock = items.reduce(
        (sum, product) => sum + product.stock,
        0
    );

    const inventoryValue = items.reduce(
        (sum, product) =>
            sum + product.price * product.stock,
        0
    );

    const lowStockProducts = items.filter(
        (product) => product.stock < 5
    ).length;

    const hasData = products !== undefined;

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold
                               tracking-tight text-slate-900">
                    Dashboard
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Monitor and manage your product inventory.
                </p>
            </div>

            {isError && (
                <div role="alert" className="rounded-lg border
                                             border-amber-200 bg-amber-50
                                             p-4 text-sm text-amber-800">
                    Unable to refresh inventory metrics.
                    {hasData && ' Showing previously loaded data.'}
                </div>
            )}

            <div className="grid grid-cols-1 gap-4
                            sm:grid-cols-2 xl:grid-cols-4">

                <StatCard
                    title="Total products"
                    value={hasData ? formatNumber(totalProducts) : '—'}
                    description="Products in catalog"
                    icon={Package}
                    color="blue"
                />

                <StatCard
                    title="Units in stock"
                    value={hasData ? formatNumber(totalStock) : '—'}
                    description="Available inventory units"
                    icon={Boxes}
                    color="green"
                />

                <StatCard
                    title="Inventory value"
                    value={hasData ? formatCurrency(inventoryValue) : '—'}
                    description="Total value of current stock"
                    icon={Wallet}
                    color="purple"
                />

                <StatCard
                    title="Low stock"
                    value={hasData ? lowStockProducts : '—'}
                    description="Products with fewer than 5 units"
                    icon={TriangleAlert}
                    color="amber"
                />
            </div>

            <ProductTable />
        </div>
    );
}