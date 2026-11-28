// role দেখে সঠিক dashboard-এ পাঠায়

import { requireUser } from "@/lib/core/server"
import { redirect } from "next/navigation"

// /dashboard এলে role অনুযায়ী নিজের dashboard-এ পাঠাই
export default async function DashboardIndex() {
    const user = await requireUser()
    redirect(`/dashboard/${user.role}`)
}
