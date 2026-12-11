import ProductTable from '../components/ProductTable';

export default function ProductsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold
                               tracking-tight text-slate-900">
                    Products
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                    Manage your product catalog and stock levels.
                </p>
            </div>

            <ProductTable />
        </div>
    );
}