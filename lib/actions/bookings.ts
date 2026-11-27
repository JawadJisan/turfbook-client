"use server"

import type { BookingInput } from "@/lib/types"

const demo = async () => ({ message: "Demo only — not saved", url: undefined as string | undefined, insertedId: undefined as string | undefined })

export const createBooking = async (_data: BookingInput) => demo()
export const cancelBooking = async (_id: string) => demo()
export const setBookingStatus = async (_id: string, _status: string) => demo()
