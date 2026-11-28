// booking তৈরি, cancel, status বদল

"use server"

import { protectedMutation } from "@/lib/core/server"
import type { BookingInput } from "@/lib/types"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const createBooking = async (data: BookingInput) => {
    const res = await protectedMutation(`${BASE_URL}/bookings`, "POST", data)
    return res.json()
}

export const cancelBooking = async (id: string) => {
    const res = await protectedMutation(`${BASE_URL}/bookings/${id}/cancel`, "PATCH")
    return res.json()
}

export const setBookingStatus = async (id: string, status: string) => {
    const res = await protectedMutation(`${BASE_URL}/bookings/${id}/status`, "PATCH", { status })
    return res.json()
}
