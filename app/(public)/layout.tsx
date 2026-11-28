// (public) = route group: URL-এ আসে না, শুধু layout ভাগ করার জন্য

import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

// Public page-এ Navbar + Footer; dashboard-এর আলাদা layout
export default function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    )
}
