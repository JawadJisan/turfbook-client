// admin-এর পরিবর্তন: role, block, turf status, delete

"use server"

import { protectedMutation } from "@/lib/core/server"
import type { Role } from "@/lib/types"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const setUserRole = async (id: string, role: Role) => {
    const res = await protectedMutation(`${BASE_URL}/admin/users/${id}/role`, "PATCH", { role })
    return res.json()
}

export const setUserBlocked = async (id: string, isBlocked: boolean) => {
    const res = await protectedMutation(`${BASE_URL}/admin/users/${id}/block`, "PATCH", { isBlocked })
    return res.json()
}

export const setTurfStatus = async (id: string, status: string) => {
    const res = await protectedMutation(`${BASE_URL}/admin/turfs/${id}/status`, "PATCH", { status })
    return res.json()
}

export const removeTurf = async (id: string) => {
    const res = await protectedMutation(`${BASE_URL}/admin/turfs/${id}`, "DELETE")
    return res.json()
}
