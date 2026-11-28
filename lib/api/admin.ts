// admin-এর সব পড়ার function। query = URL-এর search/filter অংশ

"use server"

import { authFetch } from "@/lib/core/server"
import type { AdminStats, Booking, Payment, Turf, User } from "@/lib/types"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const getAdminStats = async (): Promise<AdminStats> => {
    const res = await authFetch(`${BASE_URL}/admin/stats`)
    return res.json()
}

export const getAllUsers = async (query = ""): Promise<User[]> => {
    const res = await authFetch(`${BASE_URL}/admin/users?${query}`)
    return res.json()
}

export const getAllTurfs = async (query = ""): Promise<Turf[]> => {
    const res = await authFetch(`${BASE_URL}/admin/turfs?${query}`)
    return res.json()
}

export const getAllBookings = async (): Promise<Booking[]> => {
    const res = await authFetch(`${BASE_URL}/admin/bookings`)
    return res.json()
}

export const getAllPayments = async (): Promise<Payment[]> => {
    const res = await authFetch(`${BASE_URL}/admin/payments`)
    return res.json()
}
