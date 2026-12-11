import { useState, useMemo } from 'react';

import {
    Search,
    ArrowUpDown,
    ArrowUp,
    ArrowDown,
    PackageOpen,
    RefreshCw,
    AlertCircle,
    LoaderCircle,
} from 'lucide-react';

import { useProducts } from '../hooks/useProducts';
import type { Product } from '../types/product';

import { formatCurrency } from '../utils/formatters';

type SortField = 'id' | 'name' | 'price' | 'stock';
type SortDirection = 'asc' | 'desc';

const columns: {
    label: string;
    field: SortField;
}[] = [
    { label: 'ID', field: 'id' },
    { label: 'Product name', field: 'name' },
    { label: 'Price', field: 'price' },
    { label: 'Stock', field: 'stock' },
];

function StockBadge({ stock }: { stock: number }) {
    if (stock <= 0) {
        return (
            <span className="rounded-full bg-red-50 px-2.5 py-1
                             text-xs font-medium text-red-700">
                Out of stock
            </span>
        );
    }

    if (stock < 5) {
        return (
            <span className="rounded-full bg-amber-50 px-2.5 py-1
                             text-xs font-medium text-amber-700">
                Low stock
            </span>
        );
    }

    return (
        <span className="rounded-full bg-emerald-50 px-2.5 py-1
                         text-xs font-medium text-emerald-700">
            In stock
        </span>
    );
}

export default function ProductTable() {
    const {
        data: products,
        isLoading,
        isError,
        error,
        isFetching,
        refetch,
    } = useProducts();

    const [search, setSearch] = useState('');
    const [sortField, setSortField] =
        useState<SortField>('id');

    const [sortDirection, setSortDirection] =
        useState<SortDirection>('asc');

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLowerCase();

        const result = (products ?? []).filter((product) =>
            product.name.toLowerCase().includes(query) ||
            String(product.id).includes(query)
        );

        return result.sort((a: Product, b: Product) => {
            const first = a[sortField];
            const second = b[sortField];

            const comparison =
                typeof first === 'string' &&
                typeof second === 'string'
                    ? first.localeCompare(second)
                    : Number(first) - Number(second);

            return sortDirection === 'asc'
                ? comparison
                : -comparison;
        });
    }, [products, search, sortField, sortDirection]);

    function handleSort(field: SortField) {
        if (sortField === field) {
            setSortDirection((previous) =>
                previous === 'asc' ? 'desc' : 'asc'
            );
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    }

    function SortIcon({ field }: { field: SortField }) {
        if (sortField !== field) {
            return <ArrowUpDown size={14} />;
        }

        return sortDirection === 'asc'
            ? <ArrowUp size={14} />
            : <ArrowDown size={14} />;
    }

    return (
        <section className="overflow-hidden rounded-xl border
                            border-slate-200 bg-white shadow-sm">

            <div className="border-b border-slate-100 p-5">
                <h2 className="text-lg font-semibold text-slate-900">
                    Product inventory
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Browse your current product catalog.
                </p>

                <div className="mt-5 flex flex-wrap
                                items-center gap-3">

                    <div className="relative min-w-48 flex-1
                                    sm:max-w-sm">

                        <Search
                            size={18}
                            className="absolute left-3 top-1/2
                                       -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="search"
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            placeholder="Search products..."
                            aria-label="Search products"
                            className="w-full rounded-lg border
                                       border-slate-200 py-2.5
                                       pl-10 pr-4 text-sm outline-none
                                       focus:border-blue-500
                                       focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <button
                        onClick={() => void refetch()}
                        disabled={isFetching}
                        className="ml-auto flex items-center gap-2
                                   rounded-lg border border-slate-200
                                   px-4 py-2.5 text-sm font-medium
                                   text-slate-600 hover:bg-slate-50
                                   disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={isFetching ? 'animate-spin' : ''}
                        />
                        Refresh
                    </button>
                </div>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center
                                justify-center gap-3 p-16">
                    <LoaderCircle
                        size={30}
                        className="animate-spin text-blue-600"
                    />
                    <p className="text-sm text-slate-500">
                        Loading products...
                    </p>
                </div>
            ) : isError ? (
                <div role="alert" className="flex flex-col items-center
                                            gap-3 p-12 text-center">
                    <AlertCircle size={32} className="text-red-500" />

                    <h3 className="font-semibold">
                        Unable to load products
                    </h3>

                    <p className="max-w-md break-all text-sm text-slate-500">
                        {error.message}
                    </p>

                    <button
                        onClick={() => void refetch()}
                        className="rounded-lg bg-blue-600 px-4 py-2
                                   text-sm font-medium text-white
                                   hover:bg-blue-700"
                    >
                        Try again
                    </button>
                </div>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-160 text-left">
                            <thead className="bg-slate-50 text-xs
                                              uppercase text-slate-500">
                                <tr>
                                    {columns.map((column) => (
                                        <th
                                            key={column.field}
                                            scope="col"
                                            className="px-5 py-4 font-semibold"
                                            aria-sort={
                                                sortField === column.field
                                                    ? sortDirection === 'asc'
                                                        ? 'ascending'
                                                        : 'descending'
                                                    : 'none'
                                            }
                                        >
                                            <button
                                                onClick={() =>
                                                    handleSort(column.field)
                                                }
                                                className="flex items-center
                                                           gap-2 hover:text-blue-600"
                                            >
                                                {column.label}
                                                <SortIcon field={column.field} />
                                            </button>
                                        </th>
                                    ))}

                                    <th
                                        scope="col"
                                        className="px-5 py-4 font-semibold"
                                    >
                                        Status
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {filteredProducts.map((product) => (
                                    <tr
                                        key={product.id}
                                        className="transition-colors
                                                   hover:bg-slate-50"
                                    >
                                        <td className="px-5 py-4 text-sm
                                                       text-slate-500">
                                            #{product.id}
                                        </td>

                                        <td className="px-5 py-4">
                                            <p className="font-medium
                                                          text-slate-900">
                                                {product.name}
                                            </p>

                                            {product.description && (
                                                <p className="mt-1 max-w-xs
                                                              truncate text-xs
                                                              text-slate-400">
                                                    {product.description}
                                                </p>
                                            )}
                                        </td>

                                        <td className="whitespace-nowrap
                                                       px-5 py-4 text-sm
                                                       font-medium text-slate-700">
                                            {formatCurrency(product.price)}
                                        </td>

                                        <td className="px-5 py-4 text-sm
                                                       text-slate-700">
                                            {product.stock}
                                        </td>

                                        <td className="whitespace-nowrap
                                                       px-5 py-4">
                                            <StockBadge stock={product.stock} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredProducts.length === 0 && (
                        <div className="flex flex-col items-center
                                        gap-3 p-12 text-center">
                            <PackageOpen
                                size={38}
                                className="text-slate-300"
                            />

                            <h3 className="font-medium text-slate-700">
                                No products found
                            </h3>

                            <p className="text-sm text-slate-500">
                                {search
                                    ? 'Try a different search term.'
                                    : 'Your product catalog is empty.'}
                            </p>
                        </div>
                    )}

                    <div className="border-t border-slate-100
                                    px-5 py-4 text-sm text-slate-500">
                        Showing {filteredProducts.length} of{' '}
                        {products?.length ?? 0} products
                    </div>
                </>
            )}
        </section>
    );
}