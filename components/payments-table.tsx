// player ও admin দুইজনের জন্য একই table; showPlayer দিলে বাড়তি column

import type { Payment } from "@/lib/types"
import { EmptyState, TableCard } from "./ui"

export function PaymentsTable({ payments, showPlayer }: { payments: Payment[]; showPlayer?: boolean }) {
    if (!payments.length) return <EmptyState message="No payments yet." />

    return (
        <TableCard>
            <table className="table">
                <thead>
                    <tr>{showPlayer ? <th>Player</th> : null}<th>Turf</th><th>Amount</th><th>Transaction ID</th><th>Date</th></tr>
                </thead>
                <tbody>
                    {payments.map((p) => (
                        <tr key={p._id}>
                            {showPlayer ? <td>{p.playerName}<br /><span className="text-xs text-slate-500">{p.playerEmail}</span></td> : null}
                            <td>{p.turfName}</td>
                            <td>${p.amount}</td>
                            <td className="font-mono text-xs">{p.transactionId}</td>
                            <td>{new Date(p.paidAt).toLocaleDateString("en-GB")}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </TableCard>
    )
}
