import {
    useQuery,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query';

import { productApi } from '../api/productApi';
import type {
    ProductRequest,
    StockUpdateRequest,
} from '../types/product';

export function useProducts() {
    return useQuery({
        queryKey: ['products'],
        queryFn: productApi.getAll,
    });
}

export function useProduct(id: number) {
    return useQuery({
        queryKey: ['products', id],
        queryFn: () => productApi.getById(id),
        enabled: id > 0,
    });
}

export function useCreateProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: productApi.create,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['products'],
            });
        },
    });
}

export function useUpdateProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            product,
        }: {
            id: number;
            product: ProductRequest;
        }) => productApi.update(id, product),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['products'],
            });
        },
    });
}

export function useUpdateStock() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            stock,
        }: {
            id: number;
            stock: StockUpdateRequest;
        }) => productApi.updateStock(id, stock),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['products'],
            });
        },
    });
}

export function useDeleteProduct() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: productApi.delete,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['products'],
            });
        },
    });
}