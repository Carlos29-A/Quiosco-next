import { EditProductForm, GoBackButton, Heading, ProductForm } from "@/src/components";
import prisma from "@/src/lib/prisma";
import { notFound } from "next/navigation";

async function getProduct(id: number) {
    const product = await prisma.product.findUnique({where : {id}});

    
    if(!product) {
        notFound();
    }
    
    return product;
}


export default async function EditorProductspage({params}: {params : {id : string}}) {
    
    const { id } = await params;
    
    const product = await getProduct(+id);

    return (
        <>
            <Heading>Editar Producto {product.name}</Heading>

            <GoBackButton />
            
            <EditProductForm>
                <ProductForm
                    product={product}
                />
            </EditProductForm>
        </>
    )
}
