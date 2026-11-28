// সব payment ও মোট আয়

import { PaymentsTable } from "@/components/payments-table"
import { PageTitle } from "@/components/ui"
import { getAllPayments } from "@/lib/api/admin"

export default async function TransactionsPage() {
    const payments = await getAllPayments()
    const revenue = payments.reduce((sum, p) => sum + p.amount, 0)

    return (
        <>
            <PageTitle title="Transactions">
                <p className="font-semibold">Total revenue: ${revenue}</p>
            </PageTitle>
            <PaymentsTable payments={payments} showPlayer />
        </>
    )
}
