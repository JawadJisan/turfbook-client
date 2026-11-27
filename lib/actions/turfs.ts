"use server"

import type { TurfInput } from "@/lib/types"

const demo = async () => ({ message: "Demo only — not saved", url: undefined as string | undefined, insertedId: undefined as string | undefined })

export const createTurf = async (_data: TurfInput) => demo()
export const updateTurf = async (_id: string, _data: TurfInput) => demo()
export const setTurfActive = async (_id: string, _isActive: boolean) => demo()
export const deleteTurf = async (_id: string) => demo()
