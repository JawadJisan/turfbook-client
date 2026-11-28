// বিশেষ file: data আসা পর্যন্ত spinner

export default function Loading() {
    return (
        <div className="grid min-h-60 place-items-center" role="status">
            <span className="size-10 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600" />
        </div>
    )
}
