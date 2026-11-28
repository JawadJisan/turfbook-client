// payment history; table টা reusable component

import { PaymentsTable } from "@/components/payments-table"
import { PageTitle } from "@/components/ui"
import { getMyPayments } from "@/lib/api/payments"

export default async function MyPaymentsPage() {
    return (
        <>
            <PageTitle title="Payment History" />
            <PaymentsTable payments={await getMyPayments()} />
        </>
    )
}
