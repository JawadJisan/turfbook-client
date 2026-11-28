// নিজের payment history

"use server"

import { authFetch } from "@/lib/core/server"
import type { Payment } from "@/lib/types"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

export const getMyPayments = async (): Promise<Payment[]> => {
    const res = await authFetch(`${BASE_URL}/payments/my`)
    return res.json()
}
