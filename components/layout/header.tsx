"use client"

import React from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { useStore } from "@/lib/store"
import { ModeToggle } from "./mode-toggle"
import { ThemeToggle } from "./theme-toggle"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, Search, Settings, LogOut, User, Bot } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function Header() {
  const { sidebarOpen } = useStore()
  const { user, businessProfile, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await logout()
      router.push("/login")
    } catch (error) {
      console.error("Logout failed", error)
    }
  }

  // Generate clean dual-character user token representation
  const userInitials = businessProfile?.ownerName
    ? businessProfile.ownerName.substring(0, 2).toUpperCase()
    : "OP"

  return (
    <header
      className={cn(
        "fixed top-0 right-0 z-30 h-16 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300 w-full selection:bg-slate-800 selection:text-white",
        sidebarOpen ? "lg:pl-64" : "lg:pl-16",
      )}
    >
      <div className="flex h-full items-center justify-between px-4 md:px-6 gap-4">
        
        {/* LEFT VIEW: BRAND LOGO & RESPONSIVE SEARCH INPUT BAR */}
        <div className="flex items-center gap-6 flex-1">
          {/* Brand Logo and Title Added to Header */}
          <div className="flex items-center space-x-2 shrink-0 select-none">
            <div className="p-1 bg-primary rounded-md text-primary-foreground">
              <Bot className="h-4 w-4" />
            </div>
            <span className="text-sm font-black tracking-tight text-foreground">
              OPERANT<span className="text-muted-foreground font-medium">.ai</span>
            </span>
          </div>

          <div className="relative max-w-xs w-full hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input 
              type="text"
              placeholder="Search tasks, pipeline nodes..." 
              className="w-full bg-muted/40 text-foreground text-xs rounded-lg pl-9 pr-4 py-1.5 focus:outline-none border border-transparent focus:border-border transition-all placeholder:text-muted-foreground" 
            />
          </div>
        </div>

        {/* RIGHT VIEW: STATUS BADGES & CONSOLE UTILITIES PROFILE CONTAINER */}
        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          
          {/* Active Pipeline Status Node Telemetry */}
          <span className="hidden md:flex items-center gap-1 px-2 py-1 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 text-[10px] font-mono font-medium">
            <span className="h-1 w-1 bg-emerald-500 rounded-full animate-pulse" /> Core Synchronized
          </span>

          <ModeToggle />

          {/* Incident Telemetry Notification Button */}
          <Button variant="ghost" size="icon" className="relative h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg cursor-pointer">
            <Bell className="h-4 w-4" />
            <Badge className="absolute top-1 right-1 h-4 w-4 rounded-full p-0 text-[9px] bg-primary text-primary-foreground font-bold flex items-center justify-center">
              3
            </Badge>
          </Button>

          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-9 w-9 rounded-lg p-0 focus-visible:ring-0 cursor-pointer">
                <Avatar className="h-8 w-8 rounded-lg border border-border">
                  <AvatarImage src={user?.photoURL || ""} alt="User Node" className="rounded-lg" />
                  <AvatarFallback className="rounded-lg bg-muted text-[11px] font-bold text-foreground">{userInitials}</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 bg-card border border-border" align="end" forceMount>
              <DropdownMenuLabel className="font-normal p-3">
                <div className="flex flex-col space-y-1">
                  <p className="text-xs font-black text-foreground tracking-tight leading-none">
                    {businessProfile?.ownerName || "Console Operator"}
                  </p>
                  <p className="text-[10px] font-mono leading-none text-muted-foreground truncate">
                    {user?.email || "operator@operant.ai"}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem className="text-xs font-medium text-foreground cursor-pointer focus:bg-muted/50" onClick={() => router.push("/dashboard/profile")}>
                <User className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                <span>Console Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="text-xs font-medium text-foreground cursor-pointer focus:bg-muted/50" onClick={() => router.push("/dashboard/settings")}>
                <Settings className="mr-2 h-3.5 w-3.5 text-muted-foreground" />
                <span>Node Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-border" />
              <DropdownMenuItem className="text-xs font-bold text-destructive cursor-pointer focus:bg-destructive/10" onClick={handleLogout}>
                <LogOut className="mr-2 h-3.5 w-3.5" />
                <span>Disconnect Node</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}