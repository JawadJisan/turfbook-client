// email/password ও Google login

"use client"

import { GoogleButton } from "@/components/google-button"
import { signIn } from "@/lib/auth-client"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export function SignInForm() {
    const redirect = useSearchParams().get("redirect")
    // startsWith("//") বাদ: নাহলে কেউ link দিয়ে অন্য site-এ পাঠাতে পারত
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
        </div>
    )
}
