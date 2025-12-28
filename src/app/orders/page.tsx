"use client"

import { LastestOrderItem } from "@/src/components/order/LastestOrderItem";
import Logo from "@/src/components/ui/Logo";
import { OrderWithProducts } from "@/src/interfaces/OrderItem-interface";
import useSWR from "swr";

export default function Orderspage() {
    const url = '/orders/api';
    const fetcher = (url: string) => fetch(url).then(res => res.json()).then(data => data);
    const { data, error, isLoading} = useSWR<OrderWithProducts[]>(url, fetcher , {
        refreshInterval: 60000,
        revalidateOnFocus: false
    })

    if(isLoading) return <p>Cargando...</p>

    if(data) return (
    <>
        <h1 className="text-center mt-20 text-6xl font-black">Ordenes Listas</h1>
        <Logo/>

        {data.length ? (
            <div className="grid grid-cols-2 gap-5 mx-auto max-w-5xl mt-10">
                {
                    data.map(order => (
                        <LastestOrderItem 
                            key={order.id}
                            order={order}
                        />
                    ))
                }
            </div>
        ) : ( 
            <p className="text-center">No hay ordenes pendientes</p>
        )}
    </>
  )
}
