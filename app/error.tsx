// বিশেষ file: কোনো page crash করলে

"use client"

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
    return (
        <div className="grid min-h-screen place-items-center p-6 text-center">
            <div>
                <h1 className="h-title">Something went wrong</h1>
                <p className="mt-2 text-slate-500">Check that the API server is running, then try again.</p>
                <button className="btn-primary mt-5" onClick={reset}>Try again</button>
            </div>
        </div>
    )
}
