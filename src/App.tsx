import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  AlertTriangle, 
  Lightbulb, 
  Shield, 
  Loader2, 
  ArrowRight, 
  Scale, 
  Columns, 
  CheckCircle2,
  XCircle,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { analyzeDecision, type DecisionAnalysis } from './services/gemini';
import { cn } from './lib/utils';

export default function App() {
  const [decision, setDecision] = useState('');
  const [analysis, setAnalysis] = useState<DecisionAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'proscons' | 'swot' | 'comparison'>('proscons');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!decision.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await analyzeDecision(decision);
      setAnalysis(result);
      setActiveTab('proscons');
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the decision. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
              <Scale size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">The Tie Breaker</h1>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">AI-Powered Decision Engine</p>
            </div>
          </div>
          {analysis && (
            <button 
              onClick={() => {
                setAnalysis(null);
                setDecision('');
              }}
              className="text-xs font-bold text-gray-400 hover:text-indigo-400 uppercase tracking-widest transition-colors py-2 px-4 rounded-lg hover:bg-white/5"
            >
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="pt-36 pb-20 px-6 max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {!analysis ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto space-y-12"
            >
              <div className="text-center space-y-4">
                <h2 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white leading-tight">
                  Cut through <br />
                  <span className="accent-glow text-indigo-500 underline decoration-indigo-500/20 underline-offset-8">the noise.</span>
                </h2>
                <p className="text-lg text-gray-400 max-w-md mx-auto font-medium">
                  Provide your dilemma context. Our engine will reveal the hidden logic, risks, and strategic potential.
                </p>
              </div>

              <form onSubmit={handleAnalyze} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
                <textarea
                  value={decision}
                  onChange={(e) => setDecision(e.target.value)}
                  placeholder="Should I move into Management or stay in Engineering? Looking at long-term career growth and personal satisfaction..."
                  className="relative w-full min-h-[200px] p-8 text-xl rounded-[2.25rem] border border-white/10 bg-white/5 backdrop-blur-xl text-white shadow-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500/50 outline-none transition-all resize-none placeholder:text-gray-600 font-medium"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !decision.trim()}
                  className={cn(
                    "absolute bottom-6 right-6 h-14 px-8 rounded-2xl flex items-center gap-3 font-black uppercase text-xs tracking-widest transition-all shadow-2xl",
                    loading || !decision.trim()
                      ? "bg-white/5 text-gray-600 cursor-not-allowed border border-white/5"
                      : "bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 shadow-indigo-600/30"
                  )}
                >
                  {loading ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Analysing
                    </>
                  ) : (
                    <>
                      Start Engine
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>

              <div className="flex flex-wrap justify-center gap-10 pt-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <PlusCircleIcon /> Logic Grid
                </div>
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <MinusCircleIcon /> Risk Factors
                </div>
                <div className="flex items-center gap-3 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <ComparisonIcon /> Matrix View
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              {/* Summary Section */}
              <div className="verdict-gradient p-10 rounded-[2.5rem] shadow-2xl space-y-6 relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                  <Sparkles size={200} />
                </div>
                <div className="flex items-center gap-3 text-indigo-400 relative z-10">
                  <Sparkles size={20} className="accent-glow" />
                  <span className="text-xs font-black uppercase tracking-[0.3em]">Breaker Verdict</span>
                </div>
                <h3 className="text-2xl md:text-4xl font-bold leading-tight relative z-10 text-white/90">
                  {analysis.summary}
                </h3>
              </div>

              {/* Tabs Navigation */}
              <div className="flex items-center p-1.5 bg-white/5 backdrop-blur-xl rounded-2xl w-fit mx-auto sticky top-24 z-40 shadow-2xl border border-white/5">
                <TabButton 
                  active={activeTab === 'proscons'} 
                  onClick={() => setActiveTab('proscons')}
                  icon={<Scale size={18} />}
                  label="Logic Grid"
                />
                <TabButton 
                  active={activeTab === 'swot'} 
                  onClick={() => setActiveTab('swot')}
                  icon={<Lightbulb size={18} />}
                  label="SWOT Strategy"
                />
                {analysis.comparison && (
                  <TabButton 
                    active={activeTab === 'comparison'} 
                    onClick={() => setActiveTab('comparison')}
                    icon={<Columns size={18} />}
                    label="Comparison Matrix"
                  />
                )}
              </div>

              {/* Tab Content */}
              <div className="min-h-[500px]">
                {activeTab === 'proscons' && (
                  <div className="grid md:grid-cols-2 gap-8 items-start">
                    <Card title="Strengths & Pros" icon={<CheckCircle2 className="text-indigo-400" />} color="indigo">
                      <ul className="space-y-6">
                        {analysis.pros.map((pro, i) => (
                          <li key={i} className="flex gap-4 text-lg font-medium leading-relaxed text-gray-300 group">
                            <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-[10px] font-black group-hover:bg-indigo-500 group-hover:text-white transition-all">
                              {i + 1}
                            </span>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </Card>
                    <Card title="Constraints & Cons" icon={<XCircle className="text-rose-500" />} color="red">
                      <ul className="space-y-6">
                        {analysis.cons.map((con, i) => (
                          <li key={i} className="flex gap-4 text-lg font-medium leading-relaxed text-gray-300 group">
                            <span className="mt-1 flex-shrink-0 w-6 h-6 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 text-[10px] font-black group-hover:bg-rose-500 group-hover:text-white transition-all">
                              {i + 1}
                            </span>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                )}

                {activeTab === 'swot' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SWOTBlock title="Strengths" icon={<Shield className="text-green-400" />} items={analysis.swot.strengths} color="green" />
                    <SWOTBlock title="Weaknesses" icon={<AlertTriangle className="text-amber-400" />} items={analysis.swot.weaknesses} color="amber" />
                    <SWOTBlock title="Opportunities" icon={<TrendingUp className="text-blue-400" />} items={analysis.swot.opportunities} color="blue" />
                    <SWOTBlock title="Threats" icon={<HelpCircle className="text-indigo-400" />} items={analysis.swot.threats} color="indigo" />
                  </div>
                )}

                {activeTab === 'comparison' && analysis.comparison && (
                  <div className="glass rounded-[2rem] shadow-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-indigo-600/20 text-indigo-100 border-b border-indigo-500/20">
                            <th className="p-8 font-black text-[10px] uppercase tracking-widest min-w-[200px] text-indigo-400">Decision Factor</th>
                            {analysis.comparison.headers.map((header, i) => (
                              <th key={i} className="p-8 font-black text-xl min-w-[260px] border-l border-white/5">{header}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {analysis.comparison.rows.map((row, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors group">
                              <td className="p-8 font-bold text-gray-500 bg-black/10 group-hover:bg-white/5 text-[10px] uppercase tracking-[0.2em]">{row.feature}</td>
                              {row.values.map((val, j) => (
                                <td key={j} className="p-8 text-lg font-medium text-gray-300 border-l border-white/5 group-hover:text-white transition-colors">{val}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-rose-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-[100] border border-rose-500/50"
          >
            <AlertTriangle size={24} />
            <span className="font-black text-xs uppercase tracking-widest">{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap",
        active 
          ? "bg-indigo-600 text-white shadow-xl scale-[1.05]" 
          : "text-gray-500 hover:text-gray-300 hover:accent-glow"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function Card({ title, icon, children, color }: { title: string, icon: React.ReactNode, children: React.ReactNode, color: 'indigo' | 'red' }) {
  return (
    <div className={cn(
      "glass p-10 rounded-[2.5rem] shadow-2xl transition-all duration-500 hover:border-white/20 hover:-translate-y-1 relative overflow-hidden group",
      color === 'indigo' ? "border-indigo-500/10" : "border-rose-500/10"
    )}>
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-current opacity-[0.02] group-hover:opacity-[0.05] transition-opacity rounded-full blur-3xl"></div>
      <div className="flex items-center gap-4 mb-10">
        <div className={cn(
          "w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl border backdrop-blur-md",
          color === 'indigo' ? "bg-indigo-500/10 border-indigo-500/20" : "bg-rose-500/10 border-rose-500/20"
        )}>
          {icon}
        </div>
        <h4 className="text-2xl font-black tracking-tight text-white">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function SWOTBlock({ title, icon, items, color }: { title: string, icon: React.ReactNode, items: string[], color: 'green' | 'amber' | 'blue' | 'indigo' }) {
  const colorMap = {
    green: "bg-green-500/5 border-green-500/10 text-green-400",
    amber: "bg-amber-500/5 border-amber-500/10 text-amber-400",
    blue: "bg-blue-500/5 border-blue-500/10 text-blue-400",
    indigo: "bg-indigo-500/5 border-indigo-500/10 text-indigo-400"
  };

  return (
    <div className={cn("p-8 rounded-[2rem] border backdrop-blur-sm shadow-xl transition-all hover:bg-white/5 group", colorMap[color])}>
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-white/5 rounded-xl group-hover:bg-indigo-500/10 transition-colors">
          {icon}
        </div>
        <h5 className="font-black text-[10px] uppercase tracking-[0.3em] opacity-70">{title}</h5>
      </div>
      <ul className="space-y-4">
        {items.map((item, i) => (
          <li key={i} className="text-base font-medium leading-relaxed text-gray-300 flex gap-3 group/item">
            <span className="text-current mt-2.5 flex-shrink-0 w-1.5 h-1.5 rounded-full opacity-30 group-hover/item:opacity-100 transition-opacity" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function PlusCircleIcon() { return <div className="w-5 h-5 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-[10px] font-black">+</div>; }
function MinusCircleIcon() { return <div className="w-5 h-5 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 text-[10px] font-black">-</div>; }
function ComparisonIcon() { return <div className="w-5 h-5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 text-[10px] font-black">M</div>; }
