// DEMO data। Function-এর নাম ও return type আসল version-এর মতোই।
import { turfs } from "@/lib/dummy-data"
import type { Turf, TurfList } from "@/lib/types"
import { notFound } from "next/navigation"

export const getTurfs = async (query = ""): Promise<TurfList> => {
    const sport = new URLSearchParams(query).get("sport")
    const items = turfs.filter((t) => t.status === "approved" && (!sport || t.sport === sport))
    return { items, total: items.length, page: 1, totalPages: 1 }
}
export const getTurf = async (id: string): Promise<Turf> => turfs.find((t) => t._id === id) ?? notFound()
export const getMyTurfs = async () => turfs
export const getMyTurf = getTurf
