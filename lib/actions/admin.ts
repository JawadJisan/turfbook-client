"use server"

import type { Role } from "@/lib/types"

const demo = async () => ({ message: "Demo only — not saved", url: undefined as string | undefined, insertedId: undefined as string | undefined })

export const setUserRole = async (_id: string, _role: Role) => demo()
export const setUserBlocked = async (_id: string, _isBlocked: boolean) => demo()
export const setTurfStatus = async (_id: string, _status: string) => demo()
export const removeTurf = async (_id: string) => demo()
