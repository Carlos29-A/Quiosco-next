import { Product } from "@/src/generated/prisma/client"
import { formatCurrency } from "@/src/utils"
import Image from "next/image"
import { AddProductButton } from "./AddProductButton"

interface Props {
    product : Product
}

export const ProductCard = ({product} : Props) => {
  return (
    <div className="border bg-white border-gray-200">
        <Image
            src={`/products/${product.image}.jpg`}
            alt={product.name}
            width={400}
            height={500}
        />
        <div className="p-5">
            <h3 className="text-2xl font-bold">{product.name}</h3>
            <p className="mt-5 font-black text-3xl text-amber-500">{formatCurrency(product.price)}</p>
            <AddProductButton 
                product={product}
            />
        </div>
    </div>
  )
}
