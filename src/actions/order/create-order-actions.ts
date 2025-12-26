"use server";

import prisma from "@/src/lib/prisma";
import { OrderSchema } from "@/src/schema";



export const createOrder = async ( dataForm : unknown ) => {
    const result = OrderSchema.safeParse(dataForm);
    if (!result.success){
        return {
            errors : result.error.issues
        }
    }
    try {

        await prisma.order.create({
            data : {
                name : result.data.name,
                total : result.data.total,
                orderProducts : {
                    createMany : {
                        data: result.data.order.map(product => ({
                            quantity: product.quantity,
                            producId: product.id
                        }))
                    }
                }
            }
        })

    }catch(error){
        console.log(error);
    }


}