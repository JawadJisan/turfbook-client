// সব data-র আকার (TypeScript type) এক জায়গায়। প্রথমে এটা পড়লে বাকি code সহজ লাগে।

export type Role = "player" | "owner" | "admin"

// server-এর তালিকার সাথে মিল থাকতে হবে
export const SPORTS = ["Football", "Cricket", "Badminton", "Basketball"]
export const SLOTS = ["06:00 - 07:30", "08:00 - 09:30", "16:00 - 17:30", "18:00 - 19:30", "20:00 - 21:30"]

export type CurrentUser = {
    id: string
    name: string
    email: string
    role: Role
    image?: string | null
    phone?: string | null
    isBlocked?: boolean | null
}

export type User = {
    _id: string
    name: string
    email: string
    role: Role
    image?: string
    isBlocked?: boolean
    createdAt: string
}

export type Turf = {
    _id: string
    name: string
    sport: string
    area: string
    description: string
    image: string
    pricePerSlot: number
    ownerId: string
    ownerName: string
    status: "pending" | "approved" | "rejected"
    isActive: boolean
    createdAt: string
}

export type TurfInput = Pick<Turf, "name" | "sport" | "area" | "description" | "image" | "pricePerSlot">

export type TurfList = { items: Turf[]; total: number; page: number; totalPages: number }

export type Booking = {
    _id: string
    turfId: string
    turfName: string
    turfImage: string
    area: string
    price: number
    playerName: string
    playerEmail: string
    date: string
    slot: string
    phone: string
    note: string
    status: "pending" | "confirmed" | "rejected" | "cancelled" | "completed"
    paymentStatus: "unpaid" | "paid"
    createdAt: string
}

export type BookingInput = { turfId: string; date: string; slot: string; phone: string; note: string }

export type Payment = {
    _id: string
    transactionId: string
    amount: number
    currency: string
    playerName: string
    playerEmail: string
    turfName: string
    paidAt: string
}

export type AdminStats = {
    totalUsers: number
    totalTurfs: number
    pendingTurfs: number
    totalBookings: number
    revenue: number
    bySport: { sport: string; count: number }[]
}
