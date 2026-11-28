// booking পড়া: player-এর নিজের, আর owner-এর কাছে আসা

"use server"

import { authFetch } from "@/lib/core/server"
import type { Booking } from "@/lib/types"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const getMyBookings = async (): Promise<Booking[]> => {
    const res = await authFetch(`${BASE_URL}/bookings/my`)
    return res.json()
}

export const getOwnerBookings = async (): Promise<Booking[]> => {
    const res = await authFetch(`${BASE_URL}/bookings/owner`)
    return res.json()
}
