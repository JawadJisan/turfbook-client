// Starter-এর dummy data। পরে একটা একটা করে আসল API দিয়ে বদলানো হবে।
import type { AdminStats, Booking, CurrentUser, Payment, Role, Turf, User } from "@/lib/types"

export const demoUser = (role: Role): CurrentUser => ({
    id: role,
    role,
    name: role === "admin" ? "Admin" : role === "owner" ? "Rahim Owner" : "Karim Player",
    email: `${role}@turfbook.test`,
})

const image = (id: string) => `https://images.unsplash.com/${id}?w=900&q=70`

const turf = (id: string, name: string, sport: string, area: string, pricePerSlot: number, photo: string, status: Turf["status"] = "approved"): Turf => ({
    _id: id, name, sport, area, pricePerSlot, status, image: image(photo),
    description: `${name} is a well maintained ${sport.toLowerCase()} ground in ${area}.`,
    ownerId: "owner", ownerName: "Rahim Owner", isActive: true, createdAt: "2026-11-01T10:00:00Z",
})

export const turfs: Turf[] = [
    turf("1", "Kick Off Arena", "Football", "Mirpur, Dhaka", 25, "photo-1529900748604-07564a03e7a6"),
    turf("2", "Green Field Turf", "Football", "Uttara, Dhaka", 30, "photo-1575361204480-aadea25e6e68"),
    turf("3", "Boundary Box", "Cricket", "Dhanmondi, Dhaka", 22, "photo-1531415074968-036ba1b575da"),
    turf("4", "Smash Court", "Badminton", "Banani, Dhaka", 12, "photo-1626224583764-f87db24ac4ea"),
    turf("5", "Hoop City", "Basketball", "Gulshan, Dhaka", 20, "photo-1546519638-68e109498ffc", "pending"),
]

const booking = (id: string, status: Booking["status"], paymentStatus: Booking["paymentStatus"], date: string): Booking => ({
    _id: id, turfId: "1", turfName: "Kick Off Arena", turfImage: turfs[0].image, area: "Mirpur, Dhaka", price: 25,
    playerName: "Karim Player", playerEmail: "player@turfbook.test", date, slot: "18:00 - 19:30",
    phone: "01700000000", note: "", status, paymentStatus, createdAt: "2026-11-20T10:00:00Z",
})

export const bookings: Booking[] = [
    booking("b1", "pending", "unpaid", "2026-12-05"),
    booking("b2", "confirmed", "unpaid", "2026-12-06"),
    booking("b3", "completed", "paid", "2026-11-22"),
]

export const payments: Payment[] = [
    { _id: "p1", transactionId: "pi_demo_123", amount: 25, currency: "usd", playerName: "Karim Player", playerEmail: "player@turfbook.test", turfName: "Kick Off Arena", paidAt: "2026-11-21T10:00:00Z" },
]

export const users: User[] = (["admin", "owner", "player"] as Role[]).map((role) => {
    const u = demoUser(role)
    return { _id: u.id, name: u.name, email: u.email, role, createdAt: "2026-11-01T10:00:00Z" }
})

export const stats: AdminStats = {
    totalUsers: 3, totalTurfs: 5, pendingTurfs: 1, totalBookings: 3, revenue: 25,
    bySport: [{ sport: "Football", count: 2 }, { sport: "Cricket", count: 1 }, { sport: "Badminton", count: 1 }, { sport: "Basketball", count: 1 }],
}
