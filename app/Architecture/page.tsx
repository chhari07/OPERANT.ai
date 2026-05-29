"use client"

import React from 'react'
import { Layers, Cpu, Database, Server, Code, ShieldCheck } from 'lucide-react'

export function ArchitectureView() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground pb-16 flex flex-col items-center">
      
      <header className="w-full max-w-[1440px] px-4 pt-4">
        <div className="w-full bg-card rounded-xl shadow-sm border border-border px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
              <Layers className="h-5 w-5" />
            </div>
            <span className="text-lg font-black tracking-tight">OPERANT<span className="text-muted-foreground font-medium">.ai</span></span>
          </div>
          <span className="text-xs font-mono text-muted-foreground">Framework Schema</span>
        </div>
      </header>

      <section className="w-full max-w-[1440px] px-4 mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Core Technology Stack Card */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
          <h3 className="text-lg font-black tracking-tight">System Infrastructure Blocks</h3>
          
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-muted/30 border border-border flex items-start gap-3">
              <Code className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold">Next.js Framework Client App</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Handles streaming user interfaces, layout caching layers, and asynchronous form actions.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-muted/30 border border-border flex items-start gap-3">
              <Cpu className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold">LangChain AI Core Orchestrator</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Directs model token boundaries, evaluates context prompts, and triggers targeted tool calls.</p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-muted/30 border border-border flex items-start gap-3">
              <Database className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold">Firebase Real-Time Storage Hub</h4>
                <p className="text-[11px] text-muted-foreground mt-1">Maintains document trees via Firestore and runs background actions via reactive Cloud Functions.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Central Data Flow Map Diagram */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-black tracking-tight mb-2">Data Flow Graph Schema</h3>
            <p className="text-xs text-muted-foreground">Map detailing the structural path data takes across layers.</p>
            
            <div className="mt-6 bg-muted/20 border border-border rounded-xl p-6 font-mono text-xs space-y-4 max-w-2xl mx-auto">
              <div className="p-3 bg-card border border-border rounded-lg text-center font-bold">
                [1] Client Mutation Triggers (Next.js Application)
              </div>
              <div className="text-center text-muted-foreground text-[10px]">▼ Streams State Listeners Real-time</div>
              <div className="p-3 bg-card border border-border rounded-lg text-center font-bold">
                [2] Database State Change (FireStore Storage Collections)
              </div>
              <div className="text-center text-muted-foreground text-[10px]">▼ Wakes Target Background Callbacks</div>
              <div className="p-3 bg-card border border-border rounded-lg text-center font-bold">
                [3] AI Analysis Loop Execution (LangChain Agent System)
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border text-[11px] text-muted-foreground font-mono flex items-center gap-1.5 justify-end">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> Isolated Node Execution Confirmed
          </div>
        </div>

      </section>

    </div>
  )
}