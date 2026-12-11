
import { useProducts } from './hooks/useProducts';

function App() {
    const { data: products, isLoading, error } = useProducts();

    if (isLoading) {
        return <p className="p-8">Loading products...</p>;
    }

    if (error) {
        return (
            <p className="p-8 text-red-600">
                {error.message}
            </p>
        );
    }

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <h1 className="mb-6 text-3xl font-bold text-slate-900">
                Cloud Order Platform
            </h1>

            <div className="overflow-x-auto rounded-xl bg-white shadow">
                <table className="w-full text-left">
                    <thead className="bg-slate-200">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Stock</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products?.map((product) => (
                            <tr
                                key={product.id}
                                className="border-b border-slate-200"
                            >
                                <td className="p-4">{product.id}</td>
                                <td className="p-4">{product.name}</td>
                                <td className="p-4">
                                    {product.price.toFixed(2)} €
                                </td>
                                <td className="p-4">{product.stock}</td>
                            </tr>
                        ))}

                        {products?.length === 0 && (
                            <tr>
                                <td colSpan={4} className="p-4">
                                    No products found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
}

export default App;
