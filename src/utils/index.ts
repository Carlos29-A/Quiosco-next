export const formatCurrency = ( amount : number)  => {
    // formatear a la moneda de Peru en soles
    return new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
    }).format(amount);
}

export function getImagePath(imagePath : string) {
    const cloudinaryBaseUrl = "https://res.cloudinary.com" ;
    if(imagePath.startsWith(cloudinaryBaseUrl)){
        return imagePath;
    } else{
        return `/products/${imagePath}.jpg`;
    }
}