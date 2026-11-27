"use server"

import { payments } from "@/lib/dummy-data"

const demo = async () => ({ message: "Demo only — not saved", url: undefined as string | undefined, insertedId: undefined as string | undefined })

export const startCheckout = async (_bookingId: string) => demo()
export const checkoutVerify = async (_sessionId: string) => ({ ...payments[0], message: undefined as string | undefined })
