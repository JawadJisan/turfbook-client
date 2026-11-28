// lib/api = data পড়া (GET)। "use server" মানে এই function server-এ চলে

"use server"

import { authFetch } from "@/lib/core/server"
import type { Turf, TurfList } from "@/lib/types"
import { notFound } from "next/navigation"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

// public, তাই token লাগে না
export const getTurfs = async (query = ""): Promise<TurfList> => {
    const res = await fetch(`${BASE_URL}/turfs?${query}`)
    return res.json()
}

export const getTurf = async (id: string): Promise<Turf> => {
    const res = await fetch(`${BASE_URL}/turfs/${id}`)
    if (!res.ok) notFound()
    return res.json()
}

// নিজের data, তাই authFetch
export const getMyTurfs = async (): Promise<Turf[]> => {
    const res = await authFetch(`${BASE_URL}/turfs/mine`)
    return res.json()
}

export const getMyTurf = async (id: string): Promise<Turf> => {
    const res = await authFetch(`${BASE_URL}/turfs/mine/${id}`)
    if (!res.ok) notFound()
    return res.json()
}
