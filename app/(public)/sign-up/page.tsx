// sign up: password যাচাই -> ছবি upload -> signUp.email

"use client"

import { GoogleButton } from "@/components/google-button"
import { signUp } from "@/lib/auth-client"
import { uploadImage } from "@/lib/imgbb"
import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"

// HELPER: /[A-Z]/ = অন্তত একটা বড় হাতের,  /[a-z]/ = ছোট হাতের। ঠিক থাকলে খালি string
// কমপক্ষে ৬ অক্ষর, একটা বড় হাতের ও একটা ছোট হাতের অক্ষর
const passwordError = (password: string) => {
    if (password.length < 6) return "Password must be at least 6 characters"
    if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter"
    if (!/[a-z]/.test(password)) return "Add at least one lowercase letter"
    return ""
}

export default function SignUpPage() {
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        const password = String(data.get("password"))
        const invalid = passwordError(password)
        setError(invalid)
        if (invalid) return

        setLoading(true)
        try {
            const file = data.get("photo") as File
            const image = file.size ? await uploadImage(file) : undefined
            const { error } = await signUp.email({
                name: String(data.get("name")),
                email: String(data.get("email")),
                password,
                image,
                role: String(data.get("role")), // server hook "admin" আটকাবে
            })
            if (error) throw new Error(error.message)
            toast.success("Account created")
            window.location.assign("/dashboard")
        } catch (err) {
            setLoading(false)
            toast.error((err as Error).message || "Sign up failed")
        }
    }

    return (
        <div className="container-page max-w-md py-12">
            <form onSubmit={handleSubmit} className="card flex flex-col gap-4 p-6">
                <h1 className="h-title">Create account</h1>
                <label><span className="label">Full name</span><input className="input" name="name" required /></label>
                <label><span className="label">Email</span><input className="input" type="email" name="email" required /></label>
                <label>
                    <span className="label">Password</span>
                    <input className="input" type="password" name="password" required />
                    {error ? <span className="text-sm text-red-600">{error}</span> : null}
                </label>
                <label><span className="label">Profile photo (optional)</span><input className="input" type="file" name="photo" accept="image/*" /></label>
                <fieldset>
                    <legend className="label">I am a</legend>
                    <label className="mr-6"><input type="radio" name="role" value="player" defaultChecked /> Player</label>
                    <label><input type="radio" name="role" value="owner" /> Turf Owner</label>
                </fieldset>
                <button className="btn-primary" disabled={loading}>{loading ? "Creating..." : "Sign Up"}</button>
                <GoogleButton />
                <p className="text-center text-sm">Have an account? <Link className="font-semibold text-emerald-700" href="/sign-in">Sign in</Link></p>
            </form>
        </div>
    )
}
