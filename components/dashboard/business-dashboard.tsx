"use client"

import React, { useState } from "react"
import { PageHeader } from "@/components/ui/page-header"
import { StatCard } from "@/components/ui/stat-card"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/ui/status-badge"
import { 
  DollarSign, 
  Layers, 
  TrendingUp, 
  Package, 
  ArrowRight, 
  Plus, 
  Calendar, 
  Clock, 
  Bone, 
  ShieldCheck, 
  Activity,
  MapPin,
  Truck,
  Building2,
  ChevronRight
} from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { useAuth } from "@/lib/auth-context"

// --- REGIONAL INDIAN FULFILLMENT HUBS ---
const regionalHubs = [
  { city: "Noida Hub", state: "Uttar Pradesh", activeLines: 5, load: 88, status: "Optimal" },
  { city: "Gwalior Center", state: "Madhya Pradesh", activeLines: 3, load: 64, status: "Steady" },
  { city: "Mumbai Logistics", state: "Maharashtra", activeLines: 4, load: 92, status: "High Load" },
  { city: "Bengaluru Node", test: "Karnataka", activeLines: 2, load: 45, status: "Steady" }
]

// --- DOG PRODUCTS PRODUCTION RECENT MATRICES ---
const recentProductOrders = [
  { id: "1", name: "Premium Nylon Choke Collar", variant: "Midnight Black / Large", status: "new", value: 4500, region: "NCR Region" },
  { id: "2", name: "Heavy-Duty Cotton Rope Toy", variant: "Triple-Knot / Multi-Color", status: "contacted", value: 3200, region: "Gwalior Zone" },
  { id: "3", name: "Orthopedic Memory Foam Bed", variant: "Sleek Grey / Extra Large", status: "qualified", value: 18500, region: "Mumbai East" },
  { id: "4", name: "Reflective Training Harness", variant: "Neon Emerald / Medium", status: "proposal", value: 9800, region: "Bengaluru South" },
]

const productionRuns = [
  { id: "1", title: "Batch Run #402 - Collar Hardware Assembly", dueDate: "Today, 2:00 PM", priority: "high", unit: "Noida Sec 63" },
  { id: "2", title: "Quality Audit - Rope Toy Strength Testing", dueDate: "Today, 4:30 PM", priority: "medium", unit: "Gwalior Plant" },
  { id: "3", title: "Restock Verification - Raw Cotton Yarn Inflow", dueDate: "Tomorrow, 10:00 AM", priority: "low", unit: "Mumbai Whse" },
]

const productCategoryRevenue = [
  { name: "Collars & Leashes", revenue: 52000, percentage: 40 },
  { name: "Interactive Rope Toys", revenue: 39000, percentage: 30 },
  { name: "Beds & Comfort Mats", revenue: 26000, percentage: 20 },
  { name: "Apparel & Accessories", revenue: 13000, percentage: 10 },
]

export function BusinessDashboard() {
  const { businessProfile } = useAuth()

  return (
    <div className="space-y-6 w-full max-w-[1440px] mx-auto selection:bg-slate-800 selection:text-white overflow-x-hidden px-4 md:px-6">
      
      {/* PAGE HEADER SECTION */}
      <PageHeader
        title="MANAD PRODUCTION Console"
        description={`Welcome back${businessProfile?.ownerName ? `, ${businessProfile.ownerName}` : ""}! Monitoring automated production tracks and dog product fulfillment streams across Indian distribution zones.`}
      >
        <Button className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-lg transition-all shadow-sm cursor-pointer py-2.5">
          <Plus className="mr-1.5 h-3.5 w-3.5" />
          Add Batch Track
        </Button>
      </PageHeader>

      {/* 4-COLUMN STATS MATRIX */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Gross Order Metrics (INR)"
          value="₹1,30,000"
          icon={DollarSign}
          trend={{ value: 14.2, isPositive: true }}
          description="vs last month"
          className="bg-card border-border shadow-sm text-foreground"
        />
        <StatCard
          title="Active Batch Tracks"
          value="48 Lines"
          icon={TrendingUp}
          trend={{ value: 6.8, isPositive: true }}
          description="vs last month"
          className="bg-card border-border shadow-sm text-foreground"
        />
        <StatCard 
          title="Regional Operations" 
          value="4 Hubs" 
          icon={MapPin} 
          description="Active domestic zones" 
          className="bg-card border-border shadow-sm text-foreground"
        />
        <StatCard 
          title="Catalog Product Lines" 
          value="12 Tracks" 
          icon={Package} 
          description="Verified active lines" 
          className="bg-card border-border shadow-sm text-foreground"
        />
      </div>

      {/* NEW SECTION: VISUAL INDIAN REGIONAL LOGISTICS TRACKER */}
      <div className="w-full bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200/60">
        <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
          <Building2 className="h-5 w-5 text-slate-700" />
          <div>
            <h3 className="text-sm font-black text-slate-900">Domestic Fulfillment Node Map</h3>
            <p className="text-[11px] text-slate-400 font-medium">Live processing loads across distribution factories</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {regionalHubs.map((hub) => (
            <div key={hub.city} className="p-4 rounded-xl bg-slate-50 border border-slate-200/60 flex flex-col justify-between min-h-[120px]">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xs font-black text-slate-900">{hub.city}</h4>
                  <p className="text-[10px] text-slate-400 font-medium">{hub.state}</p>
                </div>
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                  hub.status === "High Load" ? "bg-red-50 text-red-600 border border-red-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                }`}>
                  {hub.status}
                </span>
              </div>
              <div className="mt-4 space-y-1.5">
                <div className="flex justify-between text-[10px] font-mono text-slate-500">
                  <span>Capacity Allocation</span>
                  <span>{hub.load}%</span>
                </div>
                <Progress value={hub.load} className="h-1 bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* RECENT BATCHES & TASK TRACKS GRID */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        
        {/* RECENT PRODUCTS CARD CONTAINER */}
        <Card className="bg-card border-border shadow-sm rounded-xl flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/40">
            <div>
              <CardTitle className="text-sm font-black text-slate-900">Recent Product Demands</CardTitle>
              <CardDescription className="text-xs text-slate-400">Latest prioritized manufacturing lines</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer px-2.5">
              View catalog
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4 flex-1">
            <div className="space-y-3">
              {recentProductOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-muted/30 border border-border/40 hover:bg-muted/50 transition-colors gap-2"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-9 w-9 rounded-lg bg-white border border-border flex items-center justify-center text-slate-700 shrink-0 shadow-2xs">
                      <Bone className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-xs text-slate-900 truncate">{order.name}</p>
                      <p className="text-[10px] text-slate-400 font-mono truncate">{order.variant}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                    <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {order.region}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-slate-900">₹{order.value.toLocaleString()}</span>
                      <StatusBadge
                        status={order.status}
                        variant={
                          order.status === "new" ? "info" : order.status === "contacted" ? "warning" : order.status === "qualified" ? "success" : "default"
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* UPCOMING TASKS CARD CONTAINER */}
        <Card className="bg-card border-border shadow-sm rounded-xl flex flex-col justify-between">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-border/40">
            <div>
              <CardTitle className="text-sm font-black text-slate-900">Production Control Schedule</CardTitle>
              <CardDescription className="text-xs text-slate-400">Scheduled quality inspections</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer px-2.5">
              View matrix
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </CardHeader>
          <CardContent className="pt-4 flex-1">
            <div className="space-y-3">
              {productionRuns.map((task) => (
                <div key={task.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-muted/30 border border-border/40 gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <div
                      className={`mt-1.5 h-2 w-2 rounded-full shrink-0 ${
                        task.priority === "high" ? "bg-red-500" : task.priority === "medium" ? "bg-amber-500" : "bg-emerald-500"
                      }`}
                    />
                    <p className="font-bold text-xs text-slate-900 leading-tight truncate">{task.title}</p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 font-mono text-[10px] text-slate-400 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-100">
                    <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-200 font-semibold text-slate-600">{task.unit}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {task.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* LOWER SECTION: CATEGORY GRAPH REVENUE & ACTIONS */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        
        {/* REVENUE BREAKDOWN BLOCK */}
        <Card className="lg:col-span-2 bg-card border-border shadow-sm rounded-xl">
          <CardHeader>
            <CardTitle className="text-sm font-black text-slate-900">Yield Breakdown by Product Type</CardTitle>
            <CardDescription className="text-xs text-slate-400">Performance allocation parameters across this cycle</CardDescription>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="space-y-5">
              {productCategoryRevenue.map((category) => (
                <div key={category.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700">{category.name}</span>
                    <span className="font-mono text-slate-400 font-medium">
                      ₹{category.revenue.toLocaleString()} ({category.percentage}%)
                    </span>
                  </div>
                  <Progress value={category.percentage} className="h-1.5 bg-slate-100" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* QUICK MANAGEMENT ACTION CARD */}
        <Card className="bg-card border-border shadow-sm rounded-xl flex flex-col justify-between">
          <div>
            <CardHeader>
              <CardTitle className="text-sm font-black text-slate-900">Quick Configuration Actions</CardTitle>
              <CardDescription className="text-xs text-slate-400">Common administrative commands</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-2">
              <Button variant="outline" className="justify-between border-border text-slate-600 hover:bg-muted/50 text-xs py-4 bg-transparent cursor-pointer group">
                <span className="flex items-center"><Plus className="mr-2 h-4 w-4 text-slate-400" /> Add Raw Materials Batch</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-slate-500 transition-colors" />
              </Button>
              <Button variant="outline" className="justify-between border-border text-slate-600 hover:bg-muted/50 text-xs py-4 bg-transparent cursor-pointer group">
                <span className="flex items-center"><Calendar className="mr-2 h-4 w-4 text-slate-400" /> Schedule Inflow Audit</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-slate-500 transition-colors" />
              </Button>
              <Button variant="outline" className="justify-between border-border text-slate-600 hover:bg-muted/50 text-xs py-4 bg-transparent cursor-pointer group">
                <span className="flex items-center"><Truck className="mr-2 h-4 w-4 text-slate-400" /> Track Regional Logistics</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-slate-500 transition-colors" />
              </Button>
            </CardContent>
          </div>
          
          {/* Status Bar Readout */}
          <CardFooter className="pb-4 pt-4 border-t border-border/40 flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Secure Encryption Node</span>
            <Activity className="h-3.5 w-3.5 text-indigo-400" />
          </CardFooter>
        </Card>
      </div>

    </div>
  )
}