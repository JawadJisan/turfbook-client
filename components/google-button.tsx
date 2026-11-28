"use client"

// ========== DUMMY শুরু ==========
// Module 1: Google login
// Class-এ: শুরু থেকে শেষ পর্যন্ত মুছে দিন, তারপর উপরে এই import দিন:
//   import { signIn } from "@/lib/auth-client"
const signIn = {
    social: async (_data: { provider: string; callbackURL: string }) => alert("Demo only — Google login পরে হবে"),
}
// ========== DUMMY শেষ ==========

// Better Auth Google login (নতুন Google user-এর role হবে player)
export function GoogleButton({ callbackURL = "/dashboard" }: { callbackURL?: string }) {
    return (
        <button type="button" className="btn-outline" onClick={() => signIn.social({ provider: "google", callbackURL })}>
            Continue with Google
        </button>
    )
}
