"use client"

// Add এবং Edit — দুটোতেই একই form
import { updateTurf } from "@/lib/actions/turfs"
import { uploadImage } from "@/lib/imgbb"
import { SPORTS, type Turf, type TurfInput } from "@/lib/types"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

// ========== DUMMY শুরু ==========
// Module 3: Add turf (আগে lib/actions/turfs.ts-এ আসল createTurf লিখুন)
// Class-এ: শুরু থেকে শেষ পর্যন্ত মুছে দিন, তারপর উপরে এই import দিন:
//   import { createTurf } from "@/lib/actions/turfs"
const createTurf = async (_data: TurfInput) => ({ message: "Demo only — not saved" })
// ========== DUMMY শেষ ==========

export function TurfForm({ turf }: { turf?: Turf }) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setLoading(true)
        try {
            // নতুন ছবি দিলে upload, না দিলে আগেরটাই
            const file = data.get("photo") as File
            const image = file.size ? await uploadImage(file) : turf?.image || ""
            const input = {
                name: String(data.get("name")),
                sport: String(data.get("sport")),
                area: String(data.get("area")),
                description: String(data.get("description")),
                pricePerSlot: Number(data.get("pricePerSlot")),
                image,
            }
            const result = turf ? await updateTurf(turf._id, input) : await createTurf(input)
            if (result.message) throw new Error(result.message)
            toast.success(turf ? "Turf updated. Waiting for approval again." : "Turf submitted. Waiting for admin approval.")
            router.push("/dashboard/owner/turfs")
            router.refresh()
        } catch (err) {
            setLoading(false)
            toast.error((err as Error).message)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="card grid max-w-2xl gap-4 p-6 sm:grid-cols-2">
            <label><span className="label">Turf name</span><input className="input" name="name" defaultValue={turf?.name} required /></label>
            <label>
                <span className="label">Sport</span>
                <select className="input" name="sport" defaultValue={turf?.sport}>
                    {SPORTS.map((s) => <option key={s}>{s}</option>)}
                </select>
            </label>
            <label><span className="label">Area</span><input className="input" name="area" defaultValue={turf?.area} required /></label>
            <label><span className="label">Price per slot (USD)</span><input className="input" type="number" min="1" step="0.01" name="pricePerSlot" defaultValue={turf?.pricePerSlot} required /></label>
            <label className="sm:col-span-2"><span className="label">Description</span><textarea className="input" name="description" rows={4} defaultValue={turf?.description} required /></label>
            <label className="sm:col-span-2">
                <span className="label">Photo {turf ? "(leave empty to keep current)" : ""}</span>
                <input className="input" type="file" name="photo" accept="image/*" required={!turf} />
            </label>
            <button className="btn-primary sm:col-span-2" disabled={loading}>{loading ? "Saving..." : turf ? "Update Turf" : "Add Turf"}</button>
        </form>
    )
}
