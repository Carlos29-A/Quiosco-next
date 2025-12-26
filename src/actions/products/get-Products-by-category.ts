"use server";

import prisma from "@/src/lib/prisma";


export const getProductsByCategory = async (category: string) => {

    try {

        const products = await prisma.product.findMany({
            where: {
                category :{
                    slug: category
                }
            }
        });

        return products

    } catch (error) {
        console.log(error)
        return []
    }
}