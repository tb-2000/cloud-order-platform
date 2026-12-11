export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-IE', {
        style: 'currency',
        currency: 'EUR',
    }).format(value);
}

export function formatNumber(value: number): string {
    return new Intl.NumberFormat('en-GB').format(value);
}

export function formatDate(value: string): string {
    return new Intl.DateTimeFormat('en-GB', {
        dateStyle: 'medium',
    }).format(new Date(value));
}