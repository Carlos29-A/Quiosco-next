"use server";

import { revalidatePath } from "next/cache";
import prisma from "@/src/lib/prisma";
import { OrderIdSchema } from "@/src/schema";



export const completeOrder = async (formData: FormData) => {
    
    const data = {
        orderId : formData.get('orderId')
    }
    const result = OrderIdSchema.safeParse(data);

    if(!result.success){
        throw new Error('El id debe ser mayor a 0');
    }
    try {

        await prisma.order.update({
            where : {
                id : result.data.orderId
            },
            data : {
                status: true,
                orderReadyAt: new Date(Date.now())
            }
        })
        revalidatePath('/admin/orders');

    }catch(error){
        console.log(error);   
    }
}