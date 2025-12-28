import Link from "next/link"

interface Props {
    page : number;
    totalPages : number
}

export const ProductsPagination = ( { page, totalPages }: Props) => {
  
    const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
    return (
        <nav className="flex justify-center py-10">
            {
                page > 1 && (
                    <Link
                        href={`/admin/products?page=${page - 1}`}
                        className="bg-white px-4 border border-gray-400 py-2 text-sm font-semibold rounded-lg text-gray-700 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0"
                    >&laquo;
                    </Link>
                )
            }
            {
                pages.map(p => (
                    <Link
                        key={p}
                        href={`/admin/products?page=${p}`}
                        className={`px-4 py-2 text-sm font-semibold border border-gray-100  ${page === p ? 'bg-amber-600 text-white' : 'bg-white'}`}
                    >
                        {p}
                    </Link>
                ))
            }
            
            {
                page < totalPages && (
                    <Link
                        href={`/admin/products?page=${page + 1}`}
                        className="bg-white px-4 border border-gray-400 py-2 text-sm font-semibold rounded-lg text-gray-700 ring-inset ring-gray-300 focus:z-20 focus:outline-offset-0"
                    >&raquo;
                    </Link>
                )
            }

        </nav>
    )
}
