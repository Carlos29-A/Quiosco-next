import { completeOrder } from "@/src/actions/order/complete-order-actions";
import { OrderWithProducts } from "@/src/interfaces/OrderItem-interface";
import { formatCurrency } from "@/src/utils";
import Image from "next/image"



interface Props {
    order : OrderWithProducts
}

export const OrderCard = ({order} : Props) => {

    

    return (
        <div className="flex min-h-screen">
            <div className="max-w-180 mx-auto">
                <div className="relative flex w-96 flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md">
                    <div className="p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <h5 className="block font-sans text-xl font-semibold leading-snug tracking-normal text-blue-gray-900 antialiased">
                                Cliente
                            </h5>
                            <span>
                                {order.name}
                            </span>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {
                                order.orderProducts.map(item => (
                                    <div className="flex items-center justify-between pb-3 pt-3 last:pb-0" key={item.id}>
                                        <div className="flex items-center gap-x-3">
                                            <Image
                                                src={`/products/${item.product.image}.jpg`}
                                                width={20}
                                                height={20}
                                                alt=""
                                                className="relative inline-block h-9 w-9 rounded-full object-cover object-center"
                                            />
                                            <div>
                                                <h6 className="block font-sans text-base font-semibold leading-relaxed tracking-normal text-blue-gray-900 antialiased">
                                                    {item.product.name}
                                                </h6>
                                                <p className="block font-sans text-sm font-light leading-normal text-gray-700 antialiased">
                                                    Cantidad: { item.quantity}
                                                </p>
                                            </div>
                                        </div>
                                        <h6 className="block font-sans text-base font-semibold leading-relaxed tracking-normal text-blue-gray-900 antialiased">
                                            {formatCurrency(item.product.price * item.quantity)}
                                        </h6>
                                    </div>
                                ))
                            }
                        </div>
                        {/* divider */}
                        <div className="h-0.5 bg-gray-200 mt-4"/>
                        {/* Total a pagar */}
                        <div className="flex">
                            <h6 className="block font-sans text-base font-semibold leading-relaxed tracking-normal text-blue-gray-900 antialiased">
                                Total a pagar
                            </h6>
                            <h6 className="block font-sans text-base font-semibold leading-relaxed tracking-normal text-blue-gray-900 antialiased ml-auto">
                                {formatCurrency(order.total)}
                            </h6>
                        </div>
                        <form action={completeOrder}>
                            <input type="hidden" name="orderId" value={order.id}/>
                            <input
                                type="submit"
                                value="Marcar como completada"
                                className="mt-4 w-full cursor-pointer rounded-lg bg-gray-800 px-4 py-2 text-center text-white transition-all hover:bg-gray-900"
                            />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
