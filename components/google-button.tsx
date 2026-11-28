// Google login button; sign in ও sign up দুই জায়গায়

"use client"

import { signIn } from "@/lib/auth-client"

// Better Auth Google login (নতুন Google user-এর role হবে player)
export function GoogleButton({ callbackURL = "/dashboard" }: { callbackURL?: string }) {
    return (
        <button type="button" className="btn-outline" onClick={() => signIn.social({ provider: "google", callbackURL })}>
            Continue with Google
        </button>
    )
}
