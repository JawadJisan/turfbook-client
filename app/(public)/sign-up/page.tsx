import Link from "next/link"

// DEMO: Step 1-এ আসল sign up form বসবে
export default function SignUpPage() {
    return (
        <div className="container-page max-w-md py-12">
            <div className="card p-6">
                <h1 className="h-title">Sign Up</h1>
                <p className="my-3 text-slate-500">Authentication is added in the live session.</p>
                <Link href="/sign-in" className="btn-primary">Use demo sign in</Link>
            </div>
        </div>
    )
}
