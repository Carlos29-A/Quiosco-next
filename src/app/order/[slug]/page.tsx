import { getProductsByCategory } from "@/src/actions";
import { Heading, ProductCard } from "@/src/components";

interface Props {
  params: Promise<{slug: string}>
}


export default async function SlugPage({ params }: Props) {
  
  const { slug } = await params;

  const products = await getProductsByCategory(slug);
  
  return (
    <>
      <Heading> Elige y Personaliza tu Orden </Heading>
      <div className="grid grid-cols-1 xl:grid-cols-2  2xl:grid-cols-4 gap-4 items-start">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  )
}
