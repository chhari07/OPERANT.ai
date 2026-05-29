"use client"

import React, { useState } from 'react'
import { Bot, Cpu, Sliders, Shield, Play, Square, Code, Sparkles, CheckCircle2 } from 'lucide-react'

export function AgentEngineView({ onLoginRedirect }: { onLoginRedirect: () => void }) {
  const [temperature, setTemperature] = useState(0.2)
  const [isTesting, setIsTesting] = useState(false)

  return (
    <div className="w-full min-h-screen bg-background text-foreground pb-16 flex flex-col items-center">
      
      {/* 1. CONTAINER FIXED HEADER */}
      <header className="w-full max-w-[1440px] px-4 pt-4">
        <div className="w-full bg-card rounded-xl shadow-sm border border-border px-6 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-primary rounded-lg text-primary-foreground">
              <Bot className="h-5 w-5" />
            </div>
            <span className="text-lg font-black tracking-tight">OPERANT<span className="text-muted-foreground font-medium">.ai</span></span>
          </div>
          <span className="text-xs font-mono bg-muted px-2.5 py-1 rounded-md text-muted-foreground border border-border">Core: LangChain // v1.4.0</span>
        </div>
      </header>

      {/* 2. CORE INTERACTIVE CONTROL DASHBOARD */}
      <section className="w-full max-w-[1440px] px-4 mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left Hyper-Parameter Customizer */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center gap-2 text-primary font-bold text-sm mb-4">
              <Sliders className="h-4 w-4 text-muted-foreground" />
              <span>Model Hyper-Parameters</span>
            </div>
            
            <div className="space-y-6 mt-6">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-muted-foreground">Temperature (Deterministic)</span>
                  <span className="text-primary font-bold">{temperature}</span>
                </div>
                <input 
                  type="range" min="0" max="1" step="0.1" 
                  value={temperature} 
                  onChange={(e) => setTemperature(parseFloat(e.target.value))}
                  className="w-full accent-primary bg-muted h-1 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-foreground block">System Persona Prompt Base</label>
                <textarea 
                  rows={4}
                  placeholder="You are an autonomous CRM operations agent. You have access to firestore mutation triggers and email processing tools..."
                  className="w-full bg-muted/40 border border-border rounded-lg p-3 text-xs text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:border-border"
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => { setIsTesting(!isTesting); setTimeout(() => setIsTesting(false), 3000); }}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            {isTesting ? <><Square className="h-3.5 w-3.5 fill-current" /> Halt Execution</> : <><Play className="h-3.5 w-3.5 fill-current" /> Run Test Sequence</>}
          </button>
        </div>

        {/* Right Output Log Monitor Stream */}
        <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-sm flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <Cpu className="h-4 w-4 text-muted-foreground" />
                <span>LangChain Execution Workspace Traces</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Listening</span>
            </div>

            <div className="mt-4 bg-muted/30 border border-border rounded-xl p-4 font-mono text-xs text-muted-foreground space-y-2.5 min-h-[280px]">
              <div>⚡ [SYS_INIT] Initializing cognitive matrix sequence loops...</div>
              {isTesting && (
                <>
                  <div className="text-accent">💭 [THOUGHT] Parsing webhook token: enterprise_lead_09. Matching embedding vectors...</div>
                  <div className="text-accent">⚙️ [ACTION] Invoking FireStore tool mutation block. Overwriting target state pointers...</div>
                  <div className="text-primary font-bold">✅ [SUCCESS] Execution chain resolved in 1420ms. Returning parameters to client stream.</div>
                </>
              )}
              {!isTesting && <div className="text-slate-400 animate-pulse">Waiting for execution stream triggers...</div>}
            </div>
          </div>

          <div className="text-[11px] text-muted-foreground border-t border-border pt-4 flex justify-between items-center font-mono">
            <span>LLM Target: gpt-4o-mini</span>
            <span>Memory Strategy: BufferWindowLocalStorage</span>
          </div>
        </div>

      </section>

    </div>
  )
}