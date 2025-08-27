"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { useAuthStore } from "@/lib/store"

const publicRoutes = ["/signin", "/register"]

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const isPublicRoute = publicRoutes.includes(pathname)

    if (!isAuthenticated && !isPublicRoute) {
      router.push("/signin")
    } else if (isAuthenticated && isPublicRoute) {
      router.push("/home")
    }
  }, [isAuthenticated, pathname, router])

  return <>{children}</>
}
