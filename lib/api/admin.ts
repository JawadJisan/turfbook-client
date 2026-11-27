import { bookings, payments, stats, turfs, users } from "@/lib/dummy-data"

export const getAdminStats = async () => stats
export const getAllUsers = async (_query = "") => users
export const getAllTurfs = async (_query = "") => turfs
export const getAllBookings = async () => bookings
export const getAllPayments = async () => payments
