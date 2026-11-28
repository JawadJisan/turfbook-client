"use client"

import { GoogleButton } from "@/components/google-button"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

// ========== DUMMY শুরু ==========
// Module 1: Sign in
// Class-এ: শুরু থেকে শেষ পর্যন্ত মুছে দিন, তারপর উপরে এই import দিন:
//   import { signIn } from "@/lib/auth-client"
// আর নিচে form-এর পরের <DemoLogin /> line-টাও মুছুন
const signIn = {
    email: async (_data: { email: string; password: string }) => ({
        error: { message: "Demo only — নিচের demo button ব্যবহার করুন" } as { message?: string } | null,
    }),
}

// নকল login: শুধু dashboard গুলো দেখানোর জন্য
function DemoLogin() {
    const enter = (role: string) => {
        document.cookie = `demo-role=${role}; path=/`
        window.location.assign(`/dashboard/${role}`)
    }
    return (
        <div className="card mt-4 flex flex-col gap-2 p-4">
            <p className="text-sm text-slate-500">Demo login (UI দেখার জন্য)</p>
            {["player", "owner", "admin"].map((role) => (
                <button key={role} type="button" className="btn-outline capitalize" onClick={() => enter(role)}>Continue as {role}</button>
            ))}
        </div>
    )
}
// ========== DUMMY শেষ ==========

export function SignInForm() {
    const redirect = useSearchParams().get("redirect")
    // শুধু নিজের site-এর path-এ ফেরত পাঠাই (অন্য site-এ নয়)
    const callbackURL = redirect?.startsWith("/") && !redirect.startsWith("//") ? redirect : "/dashboard"
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setLoading(true)
        const { error } = await signIn.email({
            email: String(data.get("email")),
            password: String(data.get("password")),
        })
        if (error) {
            setLoading(false)
            toast.error(error.message || "Sign in failed")
            return
        }
        toast.success("Welcome back!")
        window.location.assign(callbackURL)
    }

    return (
        <div className="container-page max-w-md py-12">
            <form onSubmit={handleSubmit} className="card flex flex-col gap-4 p-6">
                <h1 className="h-title">Sign In</h1>
                <label><span className="label">Email</span><input className="input" type="email" name="email" required /></label>
                <label><span className="label">Password</span><input className="input" type="password" name="password" required /></label>
                <button className="btn-primary" disabled={loading}>{loading ? "Signing in..." : "Sign In"}</button>
                <GoogleButton callbackURL={callbackURL} />
                <p className="text-center text-sm">New here? <Link className="font-semibold text-emerald-700" href="/sign-up">Create an account</Link></p>
            </form>
            <DemoLogin /> {/* DUMMY: এই line-টাও মুছুন */}
        </div>
    )
}
