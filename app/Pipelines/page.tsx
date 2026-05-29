"use client"

import React from 'react'
import { Layers, Database, Activity, GitFork, ArrowRight, ShieldCheck } from 'lucide-react'

export function PipelinesView() {
  return (
    <div className="w-full min-h-screen bg-background text-foreground pb-16 flex flex-col items-center">
      
      <header className="w-full max-w-[1440px] px-4 pt-4">
        <div className="w-full bg-card rounded-xl shadow-sm border border-border px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
              <GitFork className="h-5 w-5" />
            </div>
            <span className="text-lg font-black tracking-tight">OPERANT<span className="text-muted-foreground font-medium">.ai</span></span>
          </div>
          <span className="text-xs font-mono text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">Database Listeners: 4 Connected</span>
        </div>
      </header>

      <section className="w-full max-w-[1440px] px-4 mt-4">
        <div className="w-full bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="text-xl font-black tracking-tight mb-6">Active FireStore Document Pipelines</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Column Node 1 */}
            <div className="bg-muted/20 border border-border rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-mono uppercase text-muted-foreground">
                <span>Collection: /leads</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <h4 className="text-sm font-bold">Ingestion Node Router</h4>
              <p className="text-xs text-muted-foreground">Intercepts incoming platform registrations and triggers embedding evaluation graphs.</p>
              <div className="pt-2 border-t border-border flex justify-between text-[11px] font-mono text-slate-500">
                <span>Triggers: onDocumentCreated</span>
                <span className="text-primary font-bold">Active</span>
              </div>
            </div>

            {/* Column Node 2 */}
            <div className="bg-muted/20 border border-border rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-mono uppercase text-muted-foreground">
                <span>Collection: /interactions</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
              </div>
              <h4 className="text-sm font-bold">Sentiment Score Engine</h4>
              <p className="text-xs text-muted-foreground">Monitors conversational emails log collections to adjust account health priorities.</p>
              <div className="pt-2 border-t border-border flex justify-between text-[11px] font-mono text-slate-500">
                <span>Triggers: onDocumentUpdated</span>
                <span className="text-primary font-bold">Active</span>
              </div>
            </div>

            {/* Column Node 3 */}
            <div className="bg-muted/20 border border-border rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center text-[10px] font-mono uppercase text-muted-foreground">
                <span>Collection: /tasks</span>
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
              </div>
              <h4 className="text-sm font-bold">Autonomous Dispatch Loops</h4>
              <p className="text-xs text-muted-foreground">Awakens when agent objective arrays modify to complete outbound task actions.</p>
              <div className="pt-2 border-t border-border flex justify-between text-[11px] font-mono text-slate-500">
                <span>Triggers: onDocumentWritten</span>
                <span className="text-amber-600 font-bold">Processing</span>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}