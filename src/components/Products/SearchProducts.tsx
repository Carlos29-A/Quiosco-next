"use client";

import { SearchSchema } from "@/src/schema"
import { redirect } from "next/navigation";
import { toast } from "react-toastify";

export const SearchProducts = () => {

  const handleSearchForm = (formdata: FormData) => {
    
    const data = {
      searchName: formdata.get('searchName')
    }
    const result = SearchSchema.safeParse(data);
    if(!result.success) {
      result.error.issues.forEach(error => {
        toast.error(error.message);
      });
      return;
    }
    redirect(`/admin/products/search?searchName=${result.data.searchName}`)

  }

  return (
    <form className="flex items-center" action={handleSearchForm}>
        <input
        
            type="text"
            placeholder="Buscar Producto"
            className="p-2 placeholder-gray-400 w-full bg-white"
            name="searchName"
        />
        <input
            type="submit"
            className="bg-indigo-400 hover:bg-indigo-800 transition-all text-white cursor-pointer p-2"
            value="Buscar"
        />
    </form>
  )
}
