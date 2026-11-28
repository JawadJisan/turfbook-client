// sign in page; আসল form পাশের file-এ

import { Suspense } from "react"
import { SignInForm } from "./sign-in-form"

export default function SignInPage() {
    return (
        // useSearchParams ব্যবহার করলে Suspense দিতে হয়, নাহলে build fail করে
        <Suspense>
            <SignInForm />
        </Suspense>
    )
}
