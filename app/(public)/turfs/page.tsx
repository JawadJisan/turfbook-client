// Browse page। filter URL-এ থাকে, তাই reload বা link share করলেও থাকে

import { TurfCard } from "@/components/turf-card"
import { EmptyState, PageTitle } from "@/components/ui"
import { getTurfs } from "@/lib/api/turfs"
import { SPORTS } from "@/lib/types"
import Link from "next/link"

type Params = { search?: string; sport?: string; sort?: string; page?: string }

export default async function TurfsPage({ searchParams }: { searchParams: Promise<Params> }) {
    const params = await searchParams
    const query = new URLSearchParams(params as Record<string, string>)
    const { items, total, page, totalPages } = await getTurfs(query.toString())

    // HELPER: বর্তমান filter রেখে শুধু page নম্বর বদলে link
    const pageHref = (p: number) => {
        const next = new URLSearchParams(query)
        next.set("page", String(p))
        return `/turfs?${next}`
    }

    return (
        <div className="container-page py-8">
            <PageTitle title={`Browse Turfs (${total})`} />

            {/* সাধারণ GET form: filter URL-এ থাকে, তাই reload করলেও হারায় না */}
            <form className="card mb-6 grid gap-3 p-4 sm:grid-cols-4" key={query.toString()}>
                <input className="input" name="search" placeholder="Search name or area" defaultValue={params.search} />
                <select className="input" name="sport" defaultValue={params.sport || ""}>
                    <option value="">All sports</option>
                    {SPORTS.map((s) => <option key={s}>{s}</option>)}
                </select>
                <select className="input" name="sort" defaultValue={params.sort || "newest"}>
                    <option value="newest">Newest</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                </select>
                <button className="btn-primary">Apply</button>
            </form>

            {items.length ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((turf) => <TurfCard key={turf._id} turf={turf} />)}
                </div>
            ) : (
                <EmptyState message="No turfs match your search.">
                    <Link href="/turfs" className="btn-outline">Clear filters</Link>
                </EmptyState>
            )}

            {totalPages > 1 ? (
                <div className="mt-8 flex justify-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <Link key={p} href={pageHref(p)} className={p === page ? "btn-primary btn-sm" : "btn-outline btn-sm"}>{p}</Link>
                    ))}
                </div>
            ) : null}
        </div>
    )
}
