// নতুন turf; form টা edit-এর সাথে ভাগ করা

import { TurfForm } from "@/components/turf-form"
import { PageTitle } from "@/components/ui"

export default function NewTurfPage() {
    return (
        <>
            <PageTitle title="Add a Turf" />
            <TurfForm />
        </>
    )
}
