"use client";

import { Product } from "@/src/generated/prisma/client";
import { useCartStore } from "@/src/store";

interface Props {
    product: Product
}


export const AddProductButton = ( {product}: Props ) => {
    const addProductToCart = useCartStore(state => state.addProductToCart);

    return (
        <button
            type="button"
            className="bg-indigo-600 hover:bg-indigo-900 text-white w-full mt-5 p-3 cursor-pointer transition-all"
            onClick={() => addProductToCart(product)}
        >
            Agregar
        </button>
    )
}
