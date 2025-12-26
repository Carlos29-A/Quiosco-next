import { OrderItem } from "@/src/interfaces/OrderItem-interface"
import { useCartStore } from "@/src/store"
import { formatCurrency } from "@/src/utils"
import { MinusIcon, PlusIcon, XCircleIcon } from "@heroicons/react/16/solid"
import { useMemo } from "react"

interface Props {
    item : OrderItem
}
const MAX_ITEMS = 5;
const MIN_ITEMS = 1;

export const ProductDetail = ( {item} : Props) => {
    const increaseQuantity = useCartStore(state => state.increaseQuantity);
    const decreseQuantity = useCartStore(state => state.decreseQuantity);
    const removeProduct = useCartStore(state => state.removeProduct);
    const disbableIncreseQuantity = useMemo(() => item.quantity ===MAX_ITEMS, [item]);
    const disbableDecreseQuantity = useMemo(() => item.quantity === MIN_ITEMS, [item]);

    return (
        <div className="shadow space-y-1 p-4 bg-white  border-t border-gray-200 ">
            <div className="space-y-4">
                <div className="flex justify-between items-start">
                    <p className="text-xl font-bold">{item.name} </p>

                    <button
                        type="button"
                        onClick={() => removeProduct(item.id)}
                        className="cursor-pointer"
                    >
                    <XCircleIcon className="text-red-600 h-8 w-8"/>
                    </button>
                </div>
                <p className="text-2xl text-amber-500 font-black">
                    {formatCurrency(item.price)}
                </p>
                <div className="flex gap-5 px-10 py-2 bg-gray-100 w-fit rounded-lg">
                    <button
                        type="button"
                        onClick={() => decreseQuantity(item.id)}
                        className="cursor-pointer hover:bg-gray-200 transition-all disabled:opacity-15"
                        disabled={disbableDecreseQuantity}
                    >
                        <MinusIcon className="h-6 w-6"/>
                    </button>

                    <p className="text-lg font-black ">
                    {item.quantity}
                    </p>

                    <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        className="cursor-pointer hover:bg-gray-200 transition-all disabled:opacity-15"
                        disabled={disbableIncreseQuantity}
                    >
                        <PlusIcon className="h-6 w-6"/>
                    </button>
                </div>
                <p className="text-xl font-black text-gray-700">
                    Subtotal: {formatCurrency(item.subtotal)}
                    <span className="font-normal"> 

                    </span>
                </p>
            </div>
        </div>
  )
}
