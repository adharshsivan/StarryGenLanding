import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Circle, AlertCircle, Zap, Shield, Database, Layout, PenTool, Sparkles } from 'lucide-react';

interface AuditItem {
  id: string;
  label: string;
  status: 'completed' | 'partial' | 'placeholder' | 'broken';
  progress: number;
  desc: string;
  icon: React.ElementType;
}

const INITIAL_AUDIT: AuditItem[] = [
  { 
    id: 'landing', 
    label: 'Landing Experience', 
    status: 'completed', 
    progress: 95, 
    desc: 'High-fidelity visuals, motion design, and responsive section layouts.',
    icon: Layout
  },
  { 
    id: 'auth', 
    label: 'Identity System', 
    status: 'placeholder', 
    progress: 40, 
    desc: 'Login UI and routing are functional, but real user session persistence is simulated.',
    icon: Shield
  },
  { 
    id: 'dashboard', 
    label: 'Asset Navigator', 
    status: 'partial', 
    progress: 75, 
    desc: 'Project and Workflow explorers with local storage fallback and Firebase sync.',
    icon: Database
  },
  { 
    id: 'editor', 
    label: 'Creative Editor', 
    status: 'placeholder', 
    progress: 35, 
    desc: 'UI for block editing and workflow composition. Logic for node execution is pending.',
    icon: PenTool
  },
  { 
    id: 'generation', 
    label: 'AI Intelligence', 
    status: 'broken', 
    progress: 10, 
    desc: 'Generation loop handles UI state but lacks backend bridge to external LLM providers.',
    icon: Sparkles
  },
  { 
    id: 'infrastructure', 
    label: 'Performance Layer', 
    status: 'partial', 
    progress: 55, 
    desc: 'Global CSS variables, shadcn integration, and optimized asset loading paths.',
    icon: Zap
  },
];

export default function AuditOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [items, setItems] = useState<AuditItem[]>(INITIAL_AUDIT);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>({});

  const toggleComplete = (id: string) => {
    setCompletedMap(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const calculateTotalProgress = () => {
    const total = items.reduce((acc, item) => acc + (completedMap[item.id] ? 100 : item.progress), 0);
    return Math.round(total / items.length);
  };

  const getStatusColor = (status: AuditItem['status']) => {
    switch (status) {
      case 'completed': return 'text-[#95d731]';
      case 'partial': return 'text-orange-400';
      case 'placeholder': return 'text-blue-400';
      case 'broken': return 'text-red-400';
      default: return 'text-zinc-500';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-3xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl bg-[#0a0a0c] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between bg-white/2">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#95d731]/10 border border-[#95d731]/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#95d731]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-white">Product Integrity Audit</h2>
                  <p className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">Internal // Roadmap v1.4</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="hidden sm:flex flex-col items-end">
                  <div className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase mb-1">System Readiness</div>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${calculateTotalProgress()}%` }}
                        className="h-full bg-[#95d731]"
                      />
                    </div>
                    <span className="text-xs font-mono font-bold text-[#95d731]">{calculateTotalProgress()}%</span>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-500 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((item) => {
                  const isDone = completedMap[item.id];
                  const Icon = item.icon;
                  
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      className={`group p-5 rounded-xl border transition-all duration-300 ${
                        isDone 
                          ? 'bg-[#95d731]/5 border-[#95d731]/20' 
                          : 'bg-white/2 border-white/5 hover:border-white/10 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${isDone ? 'bg-[#95d731]/10' : 'bg-white/5'}`}>
                            <Icon className={`w-4 h-4 ${isDone ? 'text-[#95d731]' : 'text-zinc-500'}`} />
                          </div>
                          <div>
                            <h3 className={`text-sm font-semibold transition-colors ${isDone ? 'text-white' : 'text-zinc-300'}`}>
                              {item.label}
                            </h3>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className={`text-[9px] font-mono tracking-widest uppercase ${getStatusColor(item.status)}`}>
                                {isDone ? 'COMPLETED' : item.status}
                              </span>
                              {!isDone && (
                                <span className="text-[9px] text-zinc-600 font-mono">
                                  {item.progress}%
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => toggleComplete(item.id)}
                          className={`p-1.5 rounded-md border transition-all ${
                            isDone 
                              ? 'bg-[#95d731] border-[#95d731] text-black shadow-[0_0_15px_rgba(149,215,49,0.3)]' 
                              : 'bg-transparent border-white/10 text-zinc-600 hover:border-white/30 hover:text-zinc-300'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                      
                      <div className="relative">
                        <p className={`text-xs leading-relaxed transition-colors ${isDone ? 'text-zinc-400' : 'text-zinc-500'}`}>
                          {item.desc}
                        </p>
                        
                        {!isDone && (
                          <div className="mt-4 h-1 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${item.progress}%` }}
                              className={`h-full ${
                                item.status === 'broken' ? 'bg-red-500' : 
                                item.status === 'placeholder' ? 'bg-blue-500' : 
                                'bg-orange-500'
                              }`}
                            />
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-5 bg-black border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#95d731]" />
                  <span className="text-[9px] text-zinc-400 font-mono uppercase tracking-tighter">Ready for Beta</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span className="text-[9px] text-zinc-400 font-mono uppercase tracking-tighter">Blockers: 2</span>
                </div>
              </div>
              
              <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">
                Staged for Deployment : 2026.05.10_BUILD_882
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
