// /api/auth/* — sign up, sign in, session, token, jwks সব এখান দিয়ে যায়
import { auth } from "@/lib/auth"
import { toNextJsHandler } from "better-auth/next-js"

export const { GET, POST } = toNextJsHandler(auth)
