// server-এর common helper। এখান থেকেই JWT Express-এ যায়।
//   getSession -> getToken -> authFetch / protectedMutation
//   requireUser / requireRole = page পাহারা

// Server-এর common helper (HireLoop-এর মতোই)
import { auth } from "@/lib/auth"
import type { CurrentUser, Role } from "@/lib/types"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

// headers() থেকে cookie নিয়ে Better Auth বলে কে login আছে
export const getSession = async () => {
    return await auth.api.getSession({ headers: await headers() })
}

// Express server-এ পাঠানোর JWT
export const getToken = async () => {
    const session = await getSession()
    if (!session) redirect("/unauthorized")

    const { token } = await auth.api.getToken({ headers: await headers() })
    return token
}

// GET-এর জন্য। 401/403 হলে unauthorized page-এ
// Token সহ GET
export const authFetch = async (api: string) => {
    const token = await getToken()
    const res = await fetch(api, {
        headers: { authorization: `Bearer ${token}` },
    })
    if (res.status === 401 || res.status === 403) redirect("/unauthorized")
    return res
}

// POST/PATCH/DELETE-এর জন্য। object কে JSON.stringify করে পাঠায়
// Token সহ POST / PATCH / DELETE
export const protectedMutation = async (api: string, method: string, data?: unknown) => {
    const token = await getToken()
    const res = await fetch(api, {
        method,
        headers: {
            "content-type": "application/json",
            authorization: `Bearer ${token}`,
        },
        body: data ? JSON.stringify(data) : null,
    })
    if (res.status === 401 || res.status === 403) redirect("/unauthorized")
    return res
}

// page-এর শুরুতে ডাকলে login ছাড়া ভেতরে ঢোকা যায় না। redirect() সেখানেই থামিয়ে দেয়
// যেকোনো role-এর logged-in user
export const requireUser = async () => {
    const session = await getSession()
    const user = session?.user as CurrentUser | undefined
    if (!user || user.isBlocked) redirect("/unauthorized")
    return user
}

// নির্দিষ্ট role লাগবে
export const requireRole = async (role: Role) => {
    const user = await requireUser()
    if (user.role !== role) redirect("/unauthorized")
    return user
}
