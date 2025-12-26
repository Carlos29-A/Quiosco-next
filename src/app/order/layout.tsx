import { OrderSidebar, OrderSummary, ToastNotification } from "@/src/components";

export default function OrderLayout({children}: {children: React.ReactNode}) {
    

    return (
        <div className="md:flex bg-gray-200">
            <OrderSidebar />
            <main className="md:flex-1 h-screen md:overflow-y-scroll p-4">
                {children}
            </main>
            <OrderSummary />
            <ToastNotification />
        </div>
    );
}