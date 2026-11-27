"use client"

// DEMO: cookie থেকে নকল session। Step 1-এ Better Auth client বসবে।
import type { CurrentUser, Role } from "@/lib/types"
import { useEffect, useState } from "react"
import { demoUser } from "./dummy-data"

export const useSession = () => {
    const [state, setState] = useState<{ data: { user: CurrentUser } | null; isPending: boolean }>({ data: null, isPending: true })

    useEffect(() => {
        const role = document.cookie.match(/demo-role=(\w+)/)?.[1] as Role | undefined
        setState({ data: role ? { user: demoUser(role) } : null, isPending: false })
    }, [])

    return state
}

export const signOut = async () => {
    document.cookie = "demo-role=; path=/; max-age=0"
    window.location.assign("/")
}
