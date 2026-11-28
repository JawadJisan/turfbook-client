// checkout শুরু ও payment যাচাই

"use server"

import { protectedMutation } from "@/lib/core/server"

const BASE_URL = process.env.API_URL || "http://localhost:5000"

// Stripe Checkout-এর url ফেরত আসে
export const startCheckout = async (bookingId: string) => {
    const res = await protectedMutation(`${BASE_URL}/payments/checkout`, "POST", { bookingId })
    return res.json()
}

// Payment হয়েছে কিনা server যাচাই করে database-এ save করে
export const checkoutVerify = async (sessionId: string) => {
    const res = await protectedMutation(`${BASE_URL}/payments/checkout-verify`, "POST", { sessionId })
    return res.json()
}
