"use client"

// DEMO: Step 1-এ আসল update বসবে
export function ProfileForm({ name, email, phone, role }: { name: string; email: string; phone: string; role: string }) {
    return (
        <form className="card flex max-w-lg flex-col gap-4 p-6" onSubmit={(e) => e.preventDefault()}>
            <label><span className="label">Name</span><input className="input" defaultValue={name} /></label>
            <label><span className="label">Email</span><input className="input" value={email} disabled readOnly /></label>
            <label><span className="label">Role</span><input className="input capitalize" value={role} disabled readOnly /></label>
            <label><span className="label">Phone</span><input className="input" defaultValue={phone} /></label>
            <button className="btn-primary">Save changes</button>
        </form>
    )
}
