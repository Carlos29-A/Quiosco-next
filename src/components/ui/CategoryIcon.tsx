"use client";


import { Category } from "@/src/generated/prisma/client"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"

interface Props {
    category : Category
}


export const CategoryIcon = ({category}: Props) => {
    
    const params = useParams<{slug: string}>();

    
    return (
        <div className={`flex items-center gap-4 w-full border-t border-gray-200 p-3 last-of-type:border-b ${category.slug === params.slug ? 'bg-amber-600 text-white' : ''}`}>
            <div className="relative size-16">
                <Image
                    src={`/icon_${category.slug}.svg`}
                    alt={category.name}
                    fill
                />
            </div>
            <Link 
                href={`/order/${category.slug}`}
                className="text-lg font-bold "
                >{category.name}</Link>
        </div>
    )
}
