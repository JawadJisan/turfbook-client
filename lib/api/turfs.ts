// Public turf data এখন API থেকে; owner-এর অংশ Step 3-এ
import { turfs } from "@/lib/dummy-data"
import type { Turf, TurfList } from "@/lib/types"
import { notFound } from "next/navigation"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const getTurfs = async (query = ""): Promise<TurfList> => {
    const res = await fetch(`${BASE_URL}/turfs?${query}`)
    return res.json()
}

export const getTurf = async (id: string): Promise<Turf> => {
    const res = await fetch(`${BASE_URL}/turfs/${id}`)
    if (!res.ok) notFound()
    return res.json()
}

export const getMyTurfs = async () => turfs
export const getMyTurf = async (_id: string) => turfs[0]
