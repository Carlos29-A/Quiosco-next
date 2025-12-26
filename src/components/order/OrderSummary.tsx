//Resumen de la Orden
"use client";

import { useCartStore } from "@/src/store"
import { ProductDetail } from "./ProductDetail";
import { useMemo } from "react";
import { formatCurrency } from "@/src/utils";
import { createOrder } from "@/src/actions";
import { OrderSchema } from "@/src/schema";
import { toast } from "react-toastify";

export const OrderSummary = () => {
  
  const cart = useCartStore(state => state.cart);
  const clearCart = useCartStore(state => state.clearCart);
  const total = useMemo(() => cart.reduce((acc, item) => acc + item.subtotal, 0), [cart]);


  const handleCreateOrder = async (formdata: FormData) => {
    const data = {
      name: formdata.get('name'),
      total,
      order: cart
    }
    const result = OrderSchema.safeParse(data);
    
    if(!result.success) {
      result.error.issues.forEach(error => {
        toast.error(error.message);
      });
      return;
    }
    const response =  await createOrder(data);
    if(response?.errors){
      response.errors.forEach(error => {
        toast.error(error.message);
      });
    }

    //Area segura 
    toast.success('Pedido creado correctamente');
    clearCart();
  }
  
  return (
    <aside className="md:h-screen md:overflow-y-scroll md:w-64 lg:w-96 p-5">
        <h1 className="text-3xl font-bold">Mi Pedido</h1>
        {cart.length === 0 
            ? <p className="text-center py-10">No hay productos</p> 
            : <div className="mt-5">
              {
                cart.map(item => (
                  <ProductDetail 
                    key={item.id} 
                    item={item} 
                  />
                ))
              }
              <p className="text-2xl mt-20 text-center">
                Total a pagar: {''}
                <span className="font-bold">{formatCurrency(total)}</span>
              </p>

              <form
                className="w-full mt-10 space-y-5"
                action={handleCreateOrder}
              > 
                <input
                  type="text"
                  placeholder="Tu Nombre"
                  className="bg-white border border-gray-200 w-full p-4 placeholder:text-gray-300 text-gray-500"
                  name="name"         
                />
                <input 
                  type="submit"
                  className="py-2 uppercase rounded-lg text-white bg-gray-500 w-full text-center cursor-pointer hover:bg-black transition-colors"
                  value='Confirmar Pedido'
                />

              </form>
            </div>
        }

    </aside>
  )
}
