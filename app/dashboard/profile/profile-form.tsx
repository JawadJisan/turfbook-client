// নাম, phone, ছবি update। role পাঠানোই হয় না

"use client"

import { updateUser } from "@/lib/auth-client"
import { uploadImage } from "@/lib/imgbb"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

export function ProfileForm({ name, email, phone, role }: { name: string; email: string; phone: string; role: string }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    // নতুন ছবি দিলে তবেই upload
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setLoading(true)
        try {
            const file = data.get("photo") as File
            const image = file.size ? await uploadImage(file) : undefined
            // role বা isBlocked এখান থেকে বদলানো যায় না
            const { error } = await updateUser({
                name: String(data.get("name")),
                phone: String(data.get("phone")),
                ...(image ? { image } : {}),
            })
            if (error) throw new Error(error.message)
            toast.success("Profile updated")
            router.refresh()
        } catch (err) {
            toast.error((err as Error).message || "Update failed")
        }
        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit} className="card flex max-w-lg flex-col gap-4 p-6">
            <label><span className="label">Name</span><input className="input" name="name" defaultValue={name} required /></label>
            <label><span className="label">Email</span><input className="input" value={email} disabled readOnly /></label>
            <label><span className="label">Role</span><input className="input capitalize" value={role} disabled readOnly /></label>
            <label><span className="label">Phone</span><input className="input" name="phone" defaultValue={phone} /></label>
            <label><span className="label">New photo</span><input className="input" type="file" name="photo" accept="image/*" /></label>
            <button className="btn-primary" disabled={loading}>{loading ? "Saving..." : "Save changes"}</button>
        </form>
    )
}
