"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { useAuth } from "@/lib/auth-context"
import { useRouter, usePathname } from "next/navigation"
import { useEffect, type ReactNode } from "react"
import { Loader2 } from "lucide-react"

export default function Layout({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    // Only kick the user to login if they are unauthenticated AND trying to access protected paths outside the root index homepage template layout structure 
    if (!loading && !user && pathname !== "/") {
      router.push("/login")
    }
  }, [user, loading, router, pathname])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    )
  }

  // If we are looking directly at the public landing index route, don't layout-wrap children here—allow page.tsx to fully manage it
  if (pathname === "/") {
    return <>{children}</>
  }

  // If the target path is a protected layout space, wait until user context returns valid parameters before drawing dashboard containers
  if (!user) {
    return null
  }

  return <DashboardLayout>{children}</DashboardLayout>
}