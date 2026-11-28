// list ও home-এর card

import type { Turf } from "@/lib/types"
import Link from "next/link"

export function TurfCard({ turf }: { turf: Turf }) {
    return (
        <article className="card flex h-full flex-col overflow-hidden">
            <img src={turf.image} alt={turf.name} className="h-44 w-full bg-slate-200 object-cover" />
            <div className="flex flex-1 flex-col gap-1 p-4">
                <p className="text-xs font-semibold uppercase text-emerald-700">{turf.sport}</p>
                <h3 className="font-bold text-slate-900">{turf.name}</h3>
                <p className="text-sm text-slate-500">📍 {turf.area}</p>
                <p className="text-sm text-slate-500">Owner: {turf.ownerName}</p>
                <div className="mt-auto flex items-center justify-between pt-3">
                    <p className="font-bold">${turf.pricePerSlot}<span className="text-xs font-normal text-slate-500"> / slot</span></p>
                    <Link href={`/turfs/${turf._id}`} className="btn-primary btn-sm">View Details</Link>
                </div>
            </div>
        </article>
    )
}
