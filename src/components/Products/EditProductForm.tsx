"use client";

import {  updateProduct } from "@/src/actions";
import { ProductSchema } from "@/src/schema";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";

export const EditProductForm = ({children}: {children: React.ReactNode}) => {
    const { id } = useParams();
    
    const handleSubmit = async (formdata: FormData) => {
        const data = {
            name: formdata.get('name'),
            price: formdata.get('price'),
            categoryId : formdata.get('categoryId'),
            image : formdata.get('image')
        }
        
        const result = ProductSchema.safeParse(data);

        if(!result.success) {
            result.error.issues.forEach(error => {
                toast.error(error.message);
            });
            return;
        }

        const response = await updateProduct(result.data, +id!);

        if (response?.errors){
            response.errors.forEach(error => {
                toast.error(error.message);
            });
        }

        toast.success('Producto actualizado correctamente');
    
    }



  return (
    <div className="bg-white mt-10 px-5 py-10 rounded-2xl shadow max-w-3xl mx-auto">
        <form
            className="space-y-8"
            action={handleSubmit}
        >   

            {children}
        
            <input
                type="submit"
                className="bg-indigo-500 hover:bg-indigo-800 text-white font-bold w-full p-4 cursor-pointer transition-all"
                value={'Guardar Cambios'}
            />
        </form>
    </div>
  )
}
