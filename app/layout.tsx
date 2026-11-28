// পুরো app-এর বাইরের খোলস। Toaster এখানে একবারই

import type { Metadata } from "next"
import { Toaster } from "sonner"
import "./globals.css"

export const metadata: Metadata = {
    title: "TurfBook — Book sports turfs",
    description: "Find and book football, cricket, badminton and basketball turfs.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                {children}
                <Toaster richColors position="top-center" />
            </body>
        </html>
    )
}
