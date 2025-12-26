export const formatCurrency = ( amount : number)  => {
    // formatear a la moneda de Peru en soles
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
    }).format(amount);
}