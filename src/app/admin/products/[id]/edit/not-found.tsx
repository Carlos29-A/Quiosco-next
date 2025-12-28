import { Heading } from "@/src/components";
import Link from "next/link";


export default function NotFound() {
  return (
    <div className="flex flex-col items-center">

      <Heading>Producto no encontrado</Heading>
      <Link
        href='/admin/products'
        className="bg-amber-500 w-full lg:w-auto text-white text-sm font-bold py-2 px-4 rounded-lg hover:bg-amber-600 transition-all"
      >
        Ir a productos
      </Link>
    </div>
  )
}
