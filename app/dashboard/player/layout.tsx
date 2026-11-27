import { requireRole } from "@/lib/core/server"

export default async function PlayerLayout({ children }: { children: React.ReactNode }) {
    await requireRole("player")
    return children
}
