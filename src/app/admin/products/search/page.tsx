import { Heading, SearchProducts } from "@/src/components";
import prisma from "@/src/lib/prisma";
import ProductTable from "../ui/ProductsTable";

async function searchProducts(name : string) {

    const result = await prisma.product.findMany({
        where: {
            name: {
                contains: name,
                mode: 'insensitive'
            }
        },
        include : {
            category: true
        }
    });

    return result;
}


export default async function SearchPage({searchParams} : {searchParams: { searchName : string} }) {
  
    const data = await searchParams;
    const products = await searchProducts(data.searchName);
    
    return (
        <>
            <Heading>Resultados de busqueda</Heading>
            <div className="flex flex-col gap-5 lg:flex-row justify-end">
                <SearchProducts/>
            </div>
            {
                products.length ? (
                    <ProductTable products={products}/>
                ) : <p className="text-center">No hay resultados</p>
            }
        </>
  )
}
