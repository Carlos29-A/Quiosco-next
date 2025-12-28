import { Heading, ProductsPagination, SearchProducts } from "@/src/components";
import prisma from "@/src/lib/prisma";
import ProductTable from "./ui/ProductsTable";
import { redirect } from "next/navigation";
import Link from "next/link";


async function productCount() {

  const count = await prisma.product.count();
  return count
}

async function getProducts( page : number, pageSize : number) {
  
  const skip = (page - 1) * pageSize;
  const products = await prisma.product.findMany(
    { 
      take: 10,
      skip: skip,
      include: {
        category: true
      }
    }
  );
  return products;
}


export default async function ProductsPage({searchParams} : {searchParams: { page : string} }) {
  const data = await searchParams;
  const page = +data.page || 1;
  const pageSize = 10;
  
  if (page < 1) {
    redirect(`/admin/products`)
  }
  
  const [products, count] = await Promise.all([
    getProducts(page, pageSize),
    productCount()
  ]);
  
  const totalPages = Math.ceil(count / pageSize);

  if(page > totalPages) {
    redirect(`/admin/products`)
  }

  return (
    <>
        <Heading>Administrar Productos</Heading>

        <div className="flex flex-col gap-5 lg:flex-row justify-between">
          <Link href={'/admin/products/new'}
            className="bg-amber-500 w-full lg:w-auto text-white text-sm font-bold py-2 px-4 rounded-lg hover:bg-amber-600 transition-all"
          >
          Crear Productos</Link>
          <SearchProducts/>
        </div>

        <ProductTable
          products={products}/>
        <ProductsPagination
          page = {page}
          totalPages = {totalPages}
        />
    </>
  )
}
