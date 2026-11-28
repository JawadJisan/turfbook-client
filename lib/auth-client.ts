// browser থেকে auth-এর কাজ: signIn, signUp, signOut, updateUser, useSession

import type { auth } from "@/lib/auth"
import { inferAdditionalFields } from "better-auth/client/plugins"
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    // role, phone field-এর TypeScript type পাওয়া যায়
    plugins: [inferAdditionalFields<typeof auth>()],
})

export const { signIn, signUp, signOut, updateUser, useSession } = authClient
