// reusable button: যেকোনো action-এর জন্য loading, confirm, toast

"use client"

// Server action চালানোর button: confirm modal + toast
import { useRouter } from "next/navigation"
import { useRef, useState } from "react"
import { toast } from "sonner"

export function ActionButton({
    action,
    success,
    children,
    className = "btn-outline btn-sm",
    confirm,
}: {
    action: () => Promise<{ message?: string; url?: string }>
    success?: string
    children: React.ReactNode
    className?: string
    confirm?: string
}) {
    const [loading, setLoading] = useState(false)
    const dialog = useRef<HTMLDialogElement>(null)
    const router = useRouter()

    // আসল কাজ: action চালাও, ফল দেখে toast / redirect / refresh
    const run = async () => {
        setLoading(true)
        const result = await action()
        setLoading(false)

        // server error হলে { message } পাঠায়
        if (result.message) {
            toast.error(result.message)
            return
        }
        if (result.url) {
            window.location.assign(result.url) // Stripe-এ যাওয়া
            return
        }
        if (success) toast.success(success)
        router.refresh()
    }

    return (
        <>
            <button
                type="button"
                className={className}
                disabled={loading}
                onClick={() => (confirm ? dialog.current?.showModal() : run())}
            >
                {loading ? "Please wait..." : children}
            </button>
            {confirm ? (
                <dialog ref={dialog} className="card m-auto w-80 p-5 backdrop:bg-black/40">
                    <p className="text-sm">{confirm}</p>
                    <div className="mt-4 flex justify-end gap-2">
                        <button className="btn-outline btn-sm" onClick={() => dialog.current?.close()}>No</button>
                        <button
                            className="btn-danger btn-sm"
                            onClick={() => {
                                dialog.current?.close()
                                run()
                            }}
                        >
                            Yes
                        </button>
                    </div>
                </dialog>
            ) : null}
        </>
    )
}
