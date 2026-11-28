// Better Auth-এর মূল setup (server-এ চলে): database, Google, বাড়তি field, security hook, JWT

// Better Auth-এর server configuration (শুধু server-এ চলে)
import { betterAuth } from "better-auth"
import { APIError } from "better-auth/api"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { nextCookies } from "better-auth/next-js"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"

// build-এর সময় env না থাকলেও যেন ভাঙে না, তাই fallback
const client = new MongoClient(process.env.MONGODB_URI || "mongodb://localhost:27017")
const db = client.db(process.env.DB_NAME || "turfbook")

export const auth = betterAuth({
    database: mongodbAdapter(db, { client }),
    emailAndPassword: { enabled: true, minPasswordLength: 6 },

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },

    // user collection-এ আমাদের বাড়তি field
    user: {
        additionalFields: {
            role: { type: "string", input: true, defaultValue: "player" },
            phone: { type: "string", input: true, required: false },
            // input: false => client কখনো এটা পাঠাতে পারবে না
            isBlocked: { type: "boolean", input: false, defaultValue: false },
        },
    },

    // database-এ লেখার ঠিক আগে চলে
    // ⚠️ নিরাপত্তা: role-এ input: true, তাই যে কেউ request বানিয়ে role: "admin" পাঠাতে পারে।
    // তাই server-এ আটকাতে হবে।
    databaseHooks: {
        user: {
            create: {
                // sign up: owner ছাড়া সবকিছু player হয়ে যাবে
                before: async (user) => ({
                    data: { ...user, role: user.role === "owner" ? "owner" : "player" },
                }),
            },
            update: {
                // profile update দিয়ে role বদলানো যাবে না
                before: async (data) => {
                    if (data.role !== undefined) {
                        throw new APIError("FORBIDDEN", { message: "You cannot change your role" })
                    }
                },
            },
        },
    },

    // plugin = বাড়তি ক্ষমতা। jwt: token ও public key।  nextCookies: server action থেকে cookie বসানো
    plugins: [
        // Express server-এর জন্য JWT বানায়, আর /api/auth/jwks-এ public key দেয়
        jwt({
            jwt: {
                expirationTime: "15m",
                definePayload: ({ user }) => ({ email: user.email, role: user.role }),
            },
        }),
        nextCookies(), // সবসময় শেষে থাকবে
    ],
})
