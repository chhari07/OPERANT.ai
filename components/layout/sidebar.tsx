"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  User,
  Package,
  Users,
  Megaphone,
  TrendingUp,
  Wrench,
  MessageSquare,
  BarChart3,
  HelpCircle,
  ShoppingBag,
  Tag,
  Heart,
  ChevronLeft,
  ChevronRight,
  Bot
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

const businessNavItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Console Profile", href: "/dashboard/profile", icon: User },
  { title: "Node Management", href: "/dashboard/management", icon: Package },
  { title: "Operators", href: "/dashboard/employees", icon: Users },
  { title: "Marketing Automations", href: "/dashboard/marketing", icon: Megaphone },
  { title: "Pipeline Sales", href: "/dashboard/sales", icon: TrendingUp },
  { title: "Engine Service", href: "/dashboard/service", icon: Wrench },
  { title: "Telemetry Feedback", href: "/dashboard/feedback", icon: MessageSquare },
  { title: "System Reports", href: "/dashboard/reports", icon: BarChart3 },
  { title: "Console Support", href: "/dashboard/support", icon: HelpCircle },
]

const personalNavItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Profile Node", href: "/dashboard/profile", icon: User },
  { title: "Activities", href: "/dashboard/activities", icon: ShoppingBag },
  { title: "Catalog Offers", href: "/dashboard/offers", icon: Tag },
  { title: "Hub Community", href: "/dashboard/community", icon: Heart },
  { title: "Feedback Stream", href: "/dashboard/feedback", icon: MessageSquare },
  { title: "Support Ticket", href: "/dashboard/support", icon: HelpCircle },
]

export function Sidebar() {
  const pathname = usePathname()
  const { mode, sidebarOpen, setSidebarOpen } = useStore()

  const navItems = mode === "business" ? businessNavItems : personalNavItems

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen border-r border-sidebar-border bg-sidebar transition-all duration-300 selection:bg-slate-800 selection:text-white",
          sidebarOpen ? "w-64" : "w-16",
        )}
      >
        {/* SIDEBAR HEADER CONTAINER WITH LOGO & TITLE */}
        <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
          {sidebarOpen ? (
            <Link href="/dashboard" className="flex items-center gap-2 select-none">
              {/* Dynamic Branded Identity Platform Assets */}
              <div className="p-1 bg-sidebar-primary rounded-md text-sidebar-primary-foreground">
                <Bot className="h-4 w-4" />
              </div>
              <span className="text-sm font-black tracking-tight text-sidebar-foreground">
                OPERANT<span className="text-sidebar-foreground/50 font-medium">.ai</span>
              </span>
            </Link>
          ) : (
            /* Micro-collapsed Logo Asset Icon Centered Layout */
            <div className="mx-auto p-1.5 bg-sidebar-primary rounded-lg text-sidebar-primary-foreground shadow-sm">
              <Bot className="h-4 w-4" />
            </div>
          )}
          
          {sidebarOpen && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-sidebar-foreground hover:bg-sidebar-accent/40 cursor-pointer h-7 w-7"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>

        {/* Dynamic Expand Button Layer Exposed during Collapsed States */}
        {!sidebarOpen && (
          <div className="w-full flex justify-center py-2 border-b border-sidebar-border/30">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-sidebar-foreground/70 hover:bg-sidebar-accent/50 cursor-pointer h-8 w-8"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        )}

        <ScrollArea className="h-[calc(100vh-4rem)]">
          <nav className="flex flex-col gap-1 p-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              const NavLink = (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-semibold"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground",
                  )}
                >
                  <item.icon className={cn("h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-105", isActive && "text-sidebar-primary")} />
                  {sidebarOpen && <span className="truncate tracking-tight">{item.title}</span>}
                </Link>
              )

              if (!sidebarOpen) {
                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>{NavLink}</TooltipTrigger>
                    <TooltipContent side="right" className="bg-sidebar text-sidebar-foreground text-xs font-medium border border-sidebar-border shadow-sm">
                      {item.title}
                    </TooltipContent>
                  </Tooltip>
                )
              }

              return NavLink
            })}
          </nav>
        </ScrollArea>
      </aside>
    </TooltipProvider>
  )
}