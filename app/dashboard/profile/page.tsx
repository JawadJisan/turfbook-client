// সব role-এর profile page

import { PageTitle } from "@/components/ui"
import { requireUser } from "@/lib/core/server"
import { ProfileForm } from "./profile-form"

export default async function ProfilePage() {
    const user = await requireUser()
    return (
        <>
            <PageTitle title="My Profile" />
            <ProfileForm name={user.name} email={user.email} phone={user.phone || ""} role={user.role} />
        </>
    )
}
