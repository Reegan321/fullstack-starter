import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Server, 
  Layout, 
  Activity, 
  Github, 
  CheckCircle2, 
  ChevronRight,
  Code2,
  Terminal,
  Cpu
} from 'lucide-react';

interface BackendInfo {
  application: string;
  version: string;
  status: string;
  platform: string;
  nodeVersion: string;
}

export default function App() {
  const [info, setInfo] = useState<BackendInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const response = await fetch('/api/info');
        if (!response.ok) throw new Error('Failed to reach backend');
        const data = await response.json();
        setInfo(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, []);

  return (
    <div className="min-h-screen bg-bg text-text-main font-sans flex flex-col selection:bg-accent-blue/20">
      {/* Header */}
      <header className="px-6 md:px-[60px] py-[40px] border-b border-border flex flex-wrap justify-between items-end gap-6">
        <div className="title-group">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[32px] font-medium tracking-[-1px] mb-1"
          >
            System Architecture
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-dim text-sm uppercase tracking-[2px]"
          >
            React Frontend • Node.js Backend Blueprint
          </motion.p>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="font-mono text-[12px] text-accent-green px-3 py-1 border border-accent-green rounded-full tracking-wider uppercase"
        >
          {loading ? 'Initializing...' : 'Production Ready'}
        </motion.div>
      </header>

      <main className="flex-1 p-6 md:p-[40px_60px] grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Frontend Section */}
        <section className="bg-card border border-border rounded-xl p-6 flex flex-col">
          <div className="border-b border-border pb-3 mb-5">
            <h2 className="text-base font-semibold">Client Application</h2>
            <p className="text-xs text-text-dim mt-1">React v19.0 + Vite</p>
          </div>
          
          <div className="space-y-6">
            <StepItem 
              num="01" 
              title="Initialize Frontend" 
              desc="Scaffold React project with Vite for optimal HMR performance."
              code="npm create vite@latest client"
            />
            <StepItem 
              num="02" 
              title="State Management" 
              desc="Configure motion for fluid transitions and component life-cycle handled by React hooks."
            />
            <StepItem 
              num="03" 
              title="Feature Card" 
              desc="Standardized UI components built with Tailwind utility classes."
            />
          </div>
        </section>

        {/* Backend Connectivity / Status Section */}
        <section className="bg-card border border-border rounded-xl p-6 flex flex-col">
          <div className="border-b border-border pb-3 mb-5">
            <h2 className="text-base font-semibold">API Orchestration</h2>
            <p className="text-xs text-text-dim mt-1">Real-time Backend Status</p>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-text-dim uppercase tracking-wider font-mono">Backend Pulse</span>
                <Activity className={`w-3.5 h-3.5 ${loading ? 'animate-pulse text-yellow-500' : error ? 'text-red-500' : 'text-accent-green'}`} />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <StatusStat label="App" value={info?.application || '---'} loading={loading} />
                <StatusStat label="Ver" value={info?.version || '---'} loading={loading} />
                <StatusStat label="OS" value={info?.platform || '---'} loading={loading} />
                <StatusStat label="Runtime" value={info?.nodeVersion || '---'} loading={loading} />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-950/30 border border-red-900/50 rounded-lg text-red-400 text-[11px] font-mono"
                  >
                    ERR: {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <StepItem 
              num="05" 
              title="CORS Config" 
              desc="Whitelisting origins on the Express server side for secure cross-origin communication."
            />
            <StepItem 
              num="06" 
              title="Request Lifecycle" 
              desc="Handled via native fetch with error boundary patterns."
            />
          </div>
        </section>

        {/* Backend Environment Section */}
        <section className="bg-card border border-border rounded-xl p-6 flex flex-col">
          <div className="border-b border-border pb-3 mb-5">
            <h2 className="text-base font-semibold">Server Environment</h2>
            <p className="text-xs text-text-dim mt-1">Node.js + Express</p>
          </div>
          
          <div className="space-y-6">
            <StepItem 
              num="07" 
              title="Node Init" 
              desc="Initialize package.json and install core dependencies like Express and Node types."
              code="npm init -y && npm i express"
            />
            <StepItem 
              num="08" 
              title="Route Logic" 
              desc="Clean separation of concerns with dedicated API routes served on port 3000."
            />
            <StepItem 
              num="09" 
              title="Entry Point" 
              desc="Configured listener on the designated system port."
              code="app.listen(3000)"
            />
          </div>
        </section>
      </main>

      <div className="px-6 md:px-[60px] py-[20px_0_40px] flex flex-wrap gap-x-12 gap-y-6">
        <FooterStat label="EST. LATENCY" value="< 45ms" />
        <FooterStat label="AUTH TYPE" value="JWT / OAuth2" />
        <FooterStat label="DB STACK" value="Postgres / Redis" />
        <FooterStat label="DEPLOYMENT" value="Containerized" />
      </div>
    </div>
  );
}

function StepItem({ num, title, desc, code }: { num: string, title: string, desc: string, code?: string }) {
  return (
    <div className="relative pl-8">
      <span className="absolute left-0 top-[2px] font-mono text-accent-blue text-sm">{num}</span>
      <div className="text-sm font-medium mb-1.5">{title}</div>
      <div className="text-[13px] text-text-dim leading-relaxed">{desc}</div>
      {code && (
        <div className="mt-3 bg-black border border-[#1a1a1a] p-3 rounded-md font-mono text-[11px] text-[#d1d5db]">
          {code}
        </div>
      )}
    </div>
  );
}

function StatusStat({ label, value, loading }: { label: string, value: string, loading: boolean }) {
  return (
    <div className="space-y-1">
      <div className="text-[10px] text-text-dim uppercase tracking-widest">{label}</div>
      <div className={`text-[12px] font-mono truncate ${loading ? 'opacity-20' : 'text-text-main'}`}>
        {loading ? '---' : value}
      </div>
    </div>
  );
}

function FooterStat({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-text-dim text-[11px] font-mono uppercase tracking-wider">{label}</span>
      <span className="text-accent-blue text-[12px] font-mono">{value}</span>
    </div>
  );
}
