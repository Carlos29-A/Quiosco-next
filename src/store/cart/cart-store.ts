import { Product } from "@/src/generated/prisma/client";
import { OrderItem } from "@/src/interfaces/OrderItem-interface";
import { create } from "zustand";


interface State {
    cart : OrderItem[],
    addProductToCart : (product : Product) => void,
    increaseQuantity : (id : number) => void
    decreseQuantity : (id : number) => void
    removeProduct : (id : number) => void
    clearCart : () => void
}

export const useCartStore = create<State>((set, get) => ({
    cart: [],
    addProductToCart: ( product ) => {
        const { cart } = get();

        const { categoryId, image, ...rest } = product;

        // 1.- revisar si el producto existe
        const productExist = cart.some(item => item.id === product.id);
        if(productExist){
            // 2.-Si existe, aumentar la cantidad actualizar
            const updateCart = cart.map(item => {
                if( item.id === product.id){
                    return {
                        ...item,
                        quantity: item.quantity + 1,
                        subtotal: item.subtotal + product.price
                    }
                }else{
                    return item
                }
            })
            set({cart: updateCart});

            return
        }
        // 3.-Si no existe, agregarlo al carrito
        const updateCart = [...cart, 
            {...rest,
                quantity: 1,
                subtotal : product.price * 1
            }
        ]
        set({cart: updateCart});

    },
    increaseQuantity : ( id ) => {
        const { cart } = get();
        set(
            {
                cart : cart.map(item => item.id === id ? {...item, quantity : item.quantity + 1, subtotal : item.subtotal + item.price} : item)
            }
        )
    },
    decreseQuantity : ( id) => {
        const { cart } = get();
        set(
            {
                cart : cart.map(item => {
                    if (item.id === id && item.quantity > 1) {
                        return {...item, quantity : item.quantity - 1, subtotal : item.subtotal - item.price}
                    }
                    return item
                })
            }
        )
    },
    removeProduct : ( id ) => {
        const { cart } = get();
        set(
            {
                cart : cart.filter(item => item.id !== id)
            }
        )
    },
    clearCart : () => {
        set(
            {
                cart : []
            }
        )
    }
}))