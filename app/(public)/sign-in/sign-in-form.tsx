"use client"

// DEMO: role বেছে নিলেই "login"। Step 1-এ Better Auth বসবে।
export function SignInForm() {
    const enter = (role: string) => {
        document.cookie = `demo-role=${role}; path=/`
        window.location.assign(`/dashboard/${role}`)
    }

    return (
        <div className="container-page max-w-md py-12">
            <div className="card flex flex-col gap-3 p-6">
                <h1 className="h-title">Demo Sign In</h1>
                {["player", "owner", "admin"].map((role) => (
                    <button key={role} className="btn-outline capitalize" onClick={() => enter(role)}>Continue as {role}</button>
                ))}
            </div>
        </div>
    )
}
