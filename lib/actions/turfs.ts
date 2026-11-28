// lib/actions = data বদলানো (POST, PATCH, DELETE)। component থেকে সরাসরি ডাকা যায় (server action)

"use server"

import { protectedMutation } from "@/lib/core/server"
import type { TurfInput } from "@/lib/types"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const createTurf = async (data: TurfInput) => {
    const res = await protectedMutation(`${BASE_URL}/turfs`, "POST", data)
    return res.json()
}

export const updateTurf = async (id: string, data: TurfInput) => {
    const res = await protectedMutation(`${BASE_URL}/turfs/${id}`, "PATCH", data)
    return res.json()
}

export const setTurfActive = async (id: string, isActive: boolean) => {
    const res = await protectedMutation(`${BASE_URL}/turfs/${id}/active`, "PATCH", { isActive })
    return res.json()
}

export const deleteTurf = async (id: string) => {
    const res = await protectedMutation(`${BASE_URL}/turfs/${id}`, "DELETE")
    return res.json()
}
