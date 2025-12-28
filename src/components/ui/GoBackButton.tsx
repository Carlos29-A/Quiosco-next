"use client"

import { useRouter } from "next/navigation"


export const GoBackButton = () => {
    const router = useRouter();
  
    return (
        <button onClick={() => router.back()}
            className="bg-amber-500 w-full lg:w-auto text-white text-sm font-bold py-2 px-4 rounded-lg hover:bg-amber-600 transition-all cursor-pointer"
        >
        Volver</button>
    )
}
