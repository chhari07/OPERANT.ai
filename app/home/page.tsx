"use client"

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bot, 
  Terminal, 
  Database, 
  Zap, 
  Shield, 
  Github, 
  ArrowRight, 
  Search,
  Activity,
  Cpu,
  LogIn,
  Sliders,
  Play,
  Square,
  Layers,
  Code,
  ShieldCheck,
  Network,
  Webhook,
  Menu,
  X,
  Server
} from 'lucide-react';

// --- TYPES ---
type ActiveTab = 'home' | 'engine' | 'pipelines' | 'architecture';

interface LogLine {
  id: number;
  type: 'info' | 'reason' | 'action' | 'success';
  text: string;
}

interface FeatureRowCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface DestinationCardProps {
  badge: string;
  title: string;
  category: string;
  metric: string;
  status: string;
}

// --- SIMULATED AI AGENT WORKFLOW LOGS ---
const simulatedLogs: LogLine[] = [
  { id: 1, type: 'info', text: '🤖 Triggered by incoming lead webhook: enterprise_lead_09' },
  { id: 2, type: 'reason', text: '💭 Profile matches high-value fintech tier. Formulating intent strategy...' },
  { id: 3, type: 'action', text: '⚙️ Querying Firebase Firestore for interaction history... 0 records found.' },
  { id: 4, type: 'action', text: '📧 Invoking LangChain LLM chain to generate contextual outreach...' },
  { id: 5, type: 'success', text: '✅ Email sent via integration. Pipeline status updated: [New -> Nurturing].' }
];

export function Home({ onLoginRedirect }: { onLoginRedirect: () => void }) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [logs, setLogs] = useState<LogLine[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [temperature, setTemperature] = useState(0.2);
  const [isTesting, setIsTesting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Loop terminal simulation
  useEffect(() => {
    if (currentStep < simulatedLogs.length) {
      const timer = setTimeout(() => {
        setLogs((prev) => [...prev, simulatedLogs[currentStep]]);
        setCurrentStep((prev) => prev + 1);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      const resetTimer = setTimeout(() => {
        setLogs([]);
        setCurrentStep(0);
      }, 4000);
      return () => clearTimeout(resetTimer);
    }
  }, [currentStep]);

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <div className="w-full min-h-screen bg-[#dae3e6] text-slate-800 font-sans selection:bg-slate-800 selection:text-white pb-16 flex flex-col items-center overflow-x-hidden">
      
      {/* 1. TOP UTILITY NAVIGATION BAR */}
      <header className="w-full max-w-[1440px] px-4 pt-4 sticky top-0 z-50">
        <div className="w-full bg-white rounded-xl shadow-sm border border-slate-200/60 px-4 md:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center space-x-2 shrink-0 cursor-pointer" onClick={() => handleTabChange('home')}>
            <div className="p-1.5 bg-slate-900 rounded-lg text-white">
              <Bot className="h-5 w-5" />
            </div>
            <span className="text-lg font-black tracking-tight text-slate-900">
              OPERANT<span className="text-slate-500 font-medium">.ai</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold text-slate-600">
            {['home', 'engine', 'pipelines', 'architecture'].map((tab) => (
              <button 
                key={tab}
                onClick={() => handleTabChange(tab as ActiveTab)} 
                className={`transition-colors cursor-pointer capitalize ${activeTab === tab ? 'text-slate-900 font-bold' : 'hover:text-slate-900'}`}
              >
                {tab === 'home' ? 'Home' : tab === 'engine' ? 'Agent Engine' : tab}
              </button>
            ))}
          </nav>

          {/* Desktop Search Input Box */}
          <div className="hidden lg:flex items-center relative max-w-xs w-full">
            <Search className="absolute left-3 h-3.5 w-3.5 text-slate-400" />
            <input type="text" placeholder="Search agent tasks, pipelines..." className="w-full bg-slate-100 rounded-lg pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none border border-transparent focus:border-slate-300 transition-all" />
          </div>

          {/* Desktop Action Buttons / Mobile Menu Trigger Switch */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="hidden sm:flex items-center space-x-2">
              <button onClick={onLoginRedirect} className="text-slate-700 hover:bg-slate-100 border border-slate-200 text-xs font-bold px-3.5 py-2 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"><LogIn className="h-3.5 w-3.5" /> Login</button>
              <button onClick={onLoginRedirect} className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all shadow-sm shadow-slate-900/10 cursor-pointer">Launch Console</button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Flyout Drawer Menu Component */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="w-full bg-white mt-2 rounded-xl border border-slate-200/80 shadow-lg p-4 flex flex-col gap-3 lg:hidden z-50 relative"
            >
              {['home', 'engine', 'pipelines', 'architecture'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => handleTabChange(tab as ActiveTab)}
                  className={`text-left text-sm font-semibold px-3 py-2 rounded-lg transition-colors capitalize ${activeTab === tab ? 'bg-slate-100 text-slate-900 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                >
                  {tab === 'home' ? 'Home' : tab === 'engine' ? 'Agent Engine' : tab}
                </button>
              ))}
              <hr className="border-slate-100 my-1" />
              <div className="flex flex-col gap-2 pt-1">
                <button onClick={onLoginRedirect} className="w-full text-center text-slate-700 hover:bg-slate-100 border border-slate-200 text-xs font-bold py-2.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"><LogIn className="h-3.5 w-3.5" /> Login</button>
                <button onClick={onLoginRedirect} className="w-full text-center bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg transition-all shadow-sm cursor-pointer">Launch Console</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. TAB CONTROL CONTENT SWITCHER WORKSPACE */}
      <main className="w-full flex flex-col items-center px-4">
        
        {/* TAB: HOME VIEW */}
        {activeTab === 'home' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[1440px] space-y-4">
            <section className="mt-4">
              <div className="relative w-full rounded-2xl overflow-hidden min-h-[380px] md:min-h-[460px] flex flex-col justify-center items-center px-4 md:px-6 py-12 md:py-16 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 text-center shadow-md">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 max-w-3xl mx-auto">
                  <h1 className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tighter text-white leading-none select-none">OPERANT.ai</h1>
                  <p className="mt-4 md:mt-5 text-xs md:text-base text-slate-300 max-w-xl mx-auto font-medium tracking-tight leading-relaxed">Discover breathtaking workflows across pipelines with curated agents, local environment insights, and hassle-free autonomous operations all in one platform.</p>
                  <div className="mt-6 md:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <button onClick={onLoginRedirect} className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm transition-all cursor-pointer">Plan Your Agents</button>
                    <button onClick={() => handleTabChange('engine')} className="w-full sm:w-auto bg-transparent hover:bg-white/10 text-white font-semibold text-xs px-5 py-2.5 rounded-lg border border-white/40 transition-all cursor-pointer">Explore Core Engine</button>
                  </div>
                </div>
              </div>
            </section>

            <section id="features">
              <div className="w-full bg-white rounded-2xl p-6 md:p-10 shadow-sm border border-slate-200/60 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight leading-tight">Why Thousands of Ops Teams Choose OPERANT.ai for Their Agentic Pipelines</h2>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xl">From pristine real-time data syncs to cultural automation hubs, we make deploying autonomous systems easier, safer, and infinitely scalable with expert-crafted prompt models.</p>
                  <div className="pt-6 md:pt-8 border-t border-slate-100 grid grid-cols-3 gap-2 md:gap-4 text-center sm:text-left">
                    <div><div className="text-slate-900 font-black text-lg md:text-2xl tracking-tight">12k</div><div className="text-[9px] md:text-[10px] font-semibold text-slate-400 uppercase mt-1">Happy Teams</div></div>
                    <div><div className="text-slate-900 font-black text-lg md:text-2xl tracking-tight">10yrs</div><div className="text-[9px] md:text-[10px] font-semibold text-slate-400 uppercase mt-1">Experience</div></div>
                    <div><div className="text-slate-900 font-black text-lg md:text-2xl tracking-tight">50+</div><div className="text-[9px] md:text-[10px] font-semibold text-slate-400 uppercase mt-1">Nodes Active</div></div>
                  </div>
                </div>
                <div className="w-full lg:w-1/2 space-y-3 w-full">
                  <FeatureRowCard icon={<Cpu className="h-5 w-5 text-slate-700" />} title="Local Reasoning Expertise" description="Our LangChain workflows craft unique interaction logs with inside environment parameters." />
                  <FeatureRowCard icon={<Database className="h-5 w-5 text-slate-700" />} title="All-in-One Data Sync" description="Sync everything in one place—easily, fast, and hassle-free, whether for quick state changes." />
                  <FeatureRowCard icon={<Shield className="h-5 w-5 text-slate-700" />} title="24/7 Telemetry Support" description="Get real-time node assistance anytime you need it before, during, or after your execution cycles." />
                </div>
              </div>
            </section>
          </motion.div>
        )}

        {/* TAB: AGENT ENGINE VIEW */}
        {activeTab === 'engine' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[1440px] mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between min-h-[380px] md:min-h-[440px]">
              <div>
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm mb-4"><Sliders className="h-4 w-4 text-slate-400" /><span>Model Hyper-Parameters</span></div>
                <div className="space-y-4 md:space-y-6 mt-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono"><span className="text-slate-500">Temperature</span><span className="text-slate-900 font-bold">{temperature}</span></div>
                    <input type="range" min="0" max="1" step="0.1" value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value))} className="w-full accent-slate-900 bg-slate-100 h-1 rounded-lg cursor-pointer" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700 block">System Persona Prompt Base</label>
                    <textarea rows={4} placeholder="You are an autonomous CRM operations agent..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 font-mono focus:outline-none resize-none" />
                  </div>
                </div>
              </div>
              <button onClick={() => { setIsTesting(!isTesting); setTimeout(() => setIsTesting(false), 3000); }} className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 mt-4 cursor-pointer">
                {isTesting ? <><Square className="h-3.5 w-3.5 fill-current" /> Halt Execution</> : <><Play className="h-3.5 w-3.5 fill-current" /> Run Test Sequence</>}
              </button>
            </div>
            <div className="lg:col-span-2 bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200/60 flex flex-col justify-between min-h-[380px] md:min-h-[440px]">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 gap-2">
                  <div className="flex items-center gap-2 text-slate-900 font-bold text-sm min-w-0"><Cpu className="h-4 w-4 text-slate-400 shrink-0" /><span className="truncate">LangChain Execution Traces</span></div>
                  <span className="text-[9px] md:text-[10px] font-mono text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">Active Trace</span>
                </div>
                <div className="mt-4 bg-slate-950 text-slate-200 rounded-xl p-3 md:p-4 font-mono text-[11px] md:text-xs space-y-2.5 min-h-[250px] md:min-h-[280px] overflow-x-hidden break-all">
                  <div>⚡ [SYS_INIT] Initializing cognitive matrix sequence loops...</div>
                  {isTesting && (
                    <>
                      <div className="text-amber-400">💭 [THOUGHT] Parsing webhook token: enterprise_lead_09. Matching embedding vectors...</div>
                      <div className="text-blue-400">⚙️ [ACTION] Invoking FireStore tool mutation block. Overwriting target pointers...</div>
                      <div className="text-emerald-400 font-bold">✅ [SUCCESS] Execution chain resolved in 1420ms. Returning parameters to stream.</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB: REAL PIPELINES INFRASTRUCTURE VIEW */}
        {activeTab === 'pipelines' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[1440px] mt-4">
            <div className="w-full bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-200/60">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-100 pb-4 mb-6 gap-3">
                <div>
                  <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <Network className="h-5 w-5 text-indigo-500 shrink-0" /> Live Data Mutation Pipelines
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Real-time pipeline orchestration bridging serverless webhook events into vector analysis targets.</p>
                </div>
                <div className="flex items-center font-mono text-[10px] md:text-xs">
                  <span className="flex items-center gap-1.5 px-2 py-1 rounded bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                    <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping" /> Engine Status: Connected
                  </span>
                </div>
              </div>

              {/* HIGH FIDELITY DIAGRAM GRID METRIC LAYOUT */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 relative">
                <PipelineCard step="01" type="Ingestion" icon={<Webhook className="h-3.5 w-3.5" />} colorClass="text-blue-600 bg-blue-500/5" title="Auth Webhook Listener" desc="Captures real-time signups from public console streams and serializes incoming payload headers." source="Source: `/api/v1/ingest`" metric="240 req/m" />
                <PipelineCard step="02" type="Mutation" icon={<Database className="h-3.5 w-3.5" />} colorClass="text-amber-600 bg-amber-500/5" title="Firestore Document Sync" desc="Commits the payload instantly into unstructured JSON blocks, waking concurrent trigger listeners." source="Target: `collection(/leads)`" metric="Latency: 12ms" />
                <PipelineCard step="03" type="Evaluation" icon={<Cpu className="h-3.5 w-3.5" />} colorClass="text-purple-600 bg-purple-500/5" title="LangChain Agent Core" desc="Awakens cloud processing worker loops to evaluate lead content and generate prompt scoring parameters." source="Model: `gpt-4o-mini`" metric="Memory: Active" />
                <PipelineCard step="04" type="Resolution" icon={<Zap className="h-3.5 w-3.5" />} colorClass="text-emerald-600 bg-emerald-500/5" title="Contextual Outreach" desc="Asynchronously transmits tailored product track outreach recommendations to your users." source="Channel: SMTP Mailer" metric="Success: 99.8%" />
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB: REAL ARCHITECTURE SYSTEM VIEW */}
        {activeTab === 'architecture' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[1440px] mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200/60 rounded-2xl p-5 md:p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-base md:text-lg font-black tracking-tight text-slate-900 flex items-center gap-1.5">
                  <Server className="h-4 w-4 text-slate-500" /> Infrastructure Composition
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Physical framework layers powering the environment workflow nodes.</p>
              </div>
              <div className="space-y-3 pt-2">
                <InfraRow icon={<Code className="h-5 w-5 text-indigo-500 shrink-0 mt-0.5" />} title="Application Layer (Next.js 15)" desc="Manages fast React Server Component UI rendering alongside real-time client route guards." />
                <InfraRow icon={<Cpu className="h-5 w-5 text-purple-500 shrink-0 mt-0.5" />} title="Cognitive AI Orchestrator (LangChain)" desc="Drives autonomous agent reasoning pools and connects LLM tokens to structured functional databases." />
                <InfraRow icon={<Database className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />} title="Persistence & PubSub (Firebase Hub)" desc="Handles instant NoSQL updates via Firestore listeners and triggers background serverless background worker scripts." />
              </div>
            </div>

            <div className="lg:col-span-2 bg-white border border-slate-200/60 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col justify-between">
              <div className="w-full">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-6 gap-2">
                  <h3 className="text-base md:text-lg font-black tracking-tight text-slate-900 flex items-center gap-2">
                    <Layers className="h-4 w-4 text-slate-500" /> System Integration Topology Map
                  </h3>
                  <span className="text-[9px] md:text-[10px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 shrink-0">ISO-27001 Secured</span>
                </div>
                <div className="w-full py-2 flex flex-col items-center gap-1 font-mono text-[10px] md:text-xs">
                  <TopologyBlock label="UI" title="User Client Interaction Console View" sub="Framework: Next.js Client App Layer Router" badge="Client Layer" ringColor="border-indigo-500/30 group-hover:border-indigo-500" badgeColor="text-indigo-500 bg-indigo-500/10" textIconColor="text-indigo-500" />
                  <TopologyArrow arrowColor="bg-indigo-200 border-t-indigo-400" />
                  <TopologyBlock label="DB" title="Firebase Firestore Reactive Core State Graph" sub="Listener Pattern: onSnapshot() Stream Hub Matrix" badge="Data Store" ringColor="border-amber-500/30 group-hover:border-amber-500" badgeColor="text-amber-600 bg-amber-500/10" textIconColor="text-amber-500" />
                  <TopologyArrow arrowColor="bg-amber-200 border-t-amber-400" />
                  <TopologyBlock label="AI" title="LangChain Intelligent Agent Processing Cluster" sub="Orchestration: Structured Prompt Reason Matrix Loops" badge="Agent Engine" ringColor="border-purple-500/30 group-hover:border-purple-500" badgeColor="text-purple-600 bg-purple-500/10" textIconColor="text-purple-500" />
                </div>
              </div>
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-2 items-center justify-between text-[10px] md:text-[11px] text-slate-400 font-mono mt-6">
                <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Isolated Node Execution Context Secure</span>
                <span>Topology: Centralized Event Broker</span>
              </div>
            </div>
          </motion.div>
        )}

      </main>

      {/* 3. CONSOLIDATED PROCEDURAL WORKFLOW MATRIX LOWER SECTION */}
      <section className="w-full max-w-[1440px] px-4 mt-8 pt-8 border-t border-slate-300/40">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6 text-center sm:text-left">Deployment made as easy as 1-2-3</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <WorkflowStep step="1" title="Configure Node Schema" desc="Define state variables and bind webhooks." />
          <WorkflowStep step="2" title="Inject LangChain Prompts" desc="Set boundaries and agent system roles." />
          <WorkflowStep step="3" title="Launch Autonomous Logs" desc="Let agents optimize your pipeline state loops." />
        </div>
      </section>

    </div>
  );
}

// --- SUB-COMPONENTS ---

function FeatureRowCard({ icon, title, description }: FeatureRowCardProps) {
  return (
    <div className="w-full bg-[#f1f5f7] border border-slate-200/50 rounded-xl p-4 flex gap-4 items-start shadow-sm hover:bg-[#ebf0f2] transition-colors">
      <div className="p-2 bg-white rounded-lg border border-slate-200 text-slate-700 shrink-0 shadow-sm">{icon}</div>
      <div className="min-w-0">
        <h4 className="text-xs font-bold text-slate-900 tracking-tight truncate">{title}</h4>
        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed break-words">{description}</p>
      </div>
    </div>
  );
}

interface PipelineCardProps {
  step: string;
  type: string;
  icon: React.ReactNode;
  colorClass: string;
  title: string;
  desc: string;
  source: string;
  metric: string;
}

function PipelineCard({ step, type, icon, colorClass, title, desc, source, metric }: PipelineCardProps) {
  return (
    <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 md:p-5 relative overflow-hidden flex flex-col justify-between min-h-[170px] md:min-h-[180px]">
      <div className={`absolute top-0 right-0 w-20 h-20 rounded-full blur-xl opacity-20 ${colorClass}`} />
      <div>
        <div className={`flex justify-between items-center text-[9px] md:text-[10px] font-mono uppercase font-bold tracking-wider ${colorClass.split(' ')[0]}`}>
          <span>Step {step} // {type}</span>
          {icon}
        </div>
        <h4 className="text-xs md:text-sm font-black text-slate-900 mt-3">{title}</h4>
        <p className="text-[10px] md:text-[11px] text-slate-500 mt-1 leading-relaxed">{desc}</p>
      </div>
      <div className="pt-3 border-t border-slate-200/60 text-[9px] md:text-[10px] font-mono text-slate-400 flex justify-between gap-2 mt-2">
        <span className="truncate">{source}</span>
        <span className={`font-bold shrink-0 ${colorClass.split(' ')[0]}`}>{metric}</span>
      </div>
    </div>
  );
}

function InfraRow({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
      {icon}
      <div>
        <h4 className="text-xs font-bold text-slate-900">{title}</h4>
        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

interface TopologyBlockProps {
  label: string;
  title: string;
  sub: string;
  badge: string;
  ringColor: string;
  badgeColor: string;
  textIconColor: string;
}

function TopologyBlock({ label, title, sub, badge, ringColor, badgeColor, textIconColor }: TopologyBlockProps) {
  return (
    <div className={`w-full bg-slate-50 border rounded-xl p-3 md:p-4 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group transition-all ${ringColor}`}>
      <div className="flex items-center gap-3 min-w-0 w-full">
        <div className={`p-2 bg-white rounded-lg border border-slate-200 font-mono text-xs font-bold shrink-0 ${textIconColor}`}>{label}</div>
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-bold text-slate-900 truncate">{title}</h4>
          <p className="text-[9px] md:text-[10px] text-slate-400 mt-0.5 font-mono truncate">{sub}</p>
        </div>
      </div>
      <span className={`text-[9px] md:text-[10px] font-mono px-2 py-0.5 rounded font-bold shrink-0 ${badgeColor}`}>{badge}</span>
    </div>
  );
}

function TopologyArrow({ arrowColor }: { arrowColor: string }) {
  return (
    <div className={`h-6 w-[2px] relative flex items-center justify-center ${arrowColor.split(' ')[0]}`}>
      <div className={`absolute bottom-0 border-solid border-t-4 border-x-transparent border-x-4 border-b-0 ${arrowColor.split(' ')[1]}`} />
    </div>
  );
}

function WorkflowStep({ step, title, desc }: { step: string, title: string, desc: string }) {
  return (
    <div className="flex gap-3 items-start p-2 sm:p-0">
      <div className="h-6 w-6 rounded-full bg-white border border-slate-300/80 flex items-center justify-center shrink-0 text-[11px] font-bold text-slate-700 shadow-sm">{step}</div>
      <div>
        <h5 className="text-xs font-bold text-slate-900">{title}</h5>
        <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">{desc}</p>
      </div>
    </div>
  );
}