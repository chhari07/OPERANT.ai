"use client"

import { useAuth } from "@/lib/auth-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Loader2 } from "lucide-react"
import { Home } from "@/app/home/page"

// MUST BE EXPORT DEFAULT HERE
export default function Page() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    // If user is logged in, skip the home view and push straight to the app dashboard
    if (!loading && user) {
      router.push("/dashboard") 
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    )
  }

  // Render the landing page component view, passing the login route trigger callback
  return <Home onLoginRedirect={() => router.push("/login")} />
}