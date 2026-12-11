import type {
    Product,
    ProductRequest,
    StockUpdateRequest,
} from '../types/product';

const BASE_URL = '/api/products';

async function request<T>(
    url: string,
    options?: RequestInit
): Promise<T> {
    const response = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options?.headers,
        },
    });

    if (!response.ok) {
        const message = await response.text();

        throw new Error(
            message || `HTTP error: ${response.status}`
        );
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
}

export const productApi = {
    getAll(): Promise<Product[]> {
        return request<Product[]>(BASE_URL);
    },

    getById(id: number): Promise<Product> {
        return request<Product>(`${BASE_URL}/${id}`);
    },

    create(product: ProductRequest): Promise<Product> {
        return request<Product>(BASE_URL, {
            method: 'POST',
            body: JSON.stringify(product),
        });
    },

    update(
        id: number,
        product: ProductRequest
    ): Promise<Product> {
        return request<Product>(`${BASE_URL}/${id}`, {
            method: 'PUT',
            body: JSON.stringify(product),
        });
    },

    updateStock(
        id: number,
        stock: StockUpdateRequest
    ): Promise<Product> {
        return request<Product>(`${BASE_URL}/${id}`, {
            method: 'PATCH',
            body: JSON.stringify(stock),
        });
    },

    delete(id: number): Promise<void> {
        return request<void>(`${BASE_URL}/${id}`, {
            method: 'DELETE',
        });
    },
};
