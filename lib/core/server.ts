// DEMO: আসল authentication নেই। "demo-role" cookie দেখে role ধরা হয়।
import type { Role } from "@/lib/types"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { demoUser } from "../dummy-data"

export const getSession = async () => {
    const role = (await cookies()).get("demo-role")?.value as Role | undefined
    return role ? { user: demoUser(role) } : null
}

export const requireUser = async () => (await getSession())?.user ?? redirect("/sign-in")

export const requireRole = async (role: Role) => {
    const user = await requireUser()
    if (user.role !== role) redirect("/unauthorized")
    return user
}
