"use client"

import useSWR from 'swr'
import { Heading } from "@/src/components/ui/Heading"
import { OrderCard } from "./ui/OrderCard";
import { OrderWithProducts } from "@/src/interfaces/OrderItem-interface";


export default function OrderAdminPage() {
  
  const url = '/admin/orders/api';
  const fetcher = (url: string) => fetch(url).then(res => res.json()).then(data => data);
  const { data, error, isLoading} = useSWR<OrderWithProducts[]>(url, fetcher , {
    refreshInterval: 60000,
    revalidateOnFocus: false
  })
  if(isLoading) return <p>Cargando...</p>
  if(data) return (
    <>

        <Heading>Administrar Ordenes</Heading>
        {
          data.length ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
              {
                data.map(order => (
                  <OrderCard key={order.id}
                    order={order}/>
                ))
              }
            </div>
          ) : <p className="text-center">No hay ordenes pendientes</p>
        }
    
    </>

  )
}
