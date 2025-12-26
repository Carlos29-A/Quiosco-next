"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

interface Props {
    link: {
        url: string,
        text: string
        blank: boolean
    }
}


export const AdminRoute = ({link}: Props) => {
    const pathname = usePathname();
    const isActive = pathname === link.url;
 
    return (
        <Link
            className={`${isActive ? 'bg-amber-600 text-white' : ''} font-bold text-lg border-t uppercase border-gray-200 p-3 hover:bg-amber-600 hover:text-white transition-all `}
            href={link.url}
            target={link.blank ? '_blank' : ''}
        >
            {link.text}
        </Link>
  )
}
