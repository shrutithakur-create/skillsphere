/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  ShieldCheck, 
  Zap, 
  Users, 
  Briefcase, 
  TrendingUp, 
  ChevronRight, 
  LayoutDashboard, 
  Award,
  Code,
  Globe,
  Database,
  Cpu,
  Layers,
  CheckCircle2,
  Lock,
  Camera,
  Mic,
  Monitor,
  AlertCircle,
  ArrowLeft
} from 'lucide-react';

// --- Types ---
interface Job {
  id: string;
  title: string;
  company: string;
  skills: string[];
  match: number;
}

interface SkillNode {
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'Design' | 'DevOps' | 'Data';
}

// --- Mock Data ---
const MOCK_JOBS: Job[] = [
  { id: '1', title: 'Senior React Engineer', company: 'Nexus Tech', skills: ['React', 'TypeScript', 'Tailwind'], match: 98 },
  { id: '2', title: 'Full Stack Developer', company: 'Aether Systems', skills: ['Node.js', 'PostgreSQL', 'React'], match: 85 },
  { id: '3', title: 'Product Designer', company: 'Studio Bloom', skills: ['Figma', 'UI/UX', 'Prototyping'], match: 92 },
  { id: '4', title: 'DevOps Architect', company: 'CloudScale', skills: ['Docker', 'Kubernetes', 'AWS'], match: 78 },
];

const SKILL_CATEGORIES = ['Technical', 'Creative', 'Leadership'] as const;
type SkillCategory = typeof SKILL_CATEGORIES[number];

// --- Components ---

const Navbar = ({ onReset }: { onReset: () => void }) => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 glass m-4">
    <div className="flex items-center gap-2 cursor-pointer" onClick={onReset}>
      <div className="w-8 h-8 bg-warm-yellow rounded-lg flex items-center justify-center">
        <Layers className="text-black w-5 h-5" />
      </div>
      <span className="text-xl font-bold tracking-tight text-white">SkillSphere</span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
      <a href="#" className="hover:text-warm-yellow transition-colors">Assessments</a>
      <a href="#" className="hover:text-warm-yellow transition-colors">Companies</a>
      <a href="#" className="hover:text-warm-yellow transition-colors">Pricing</a>
    </div>
    <div className="flex items-center gap-4">
      <button className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Log In</button>
      <button className="btn-vibrant !py-2 !text-xs">
        Get Started
      </button>
    </div>
  </nav>
);

const CategorizedHeatmap = () => {
  return (
    <div className="space-y-6">
      {SKILL_CATEGORIES.map((cat) => (
        <div key={cat}>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{cat}</span>
            <span className="text-[10px] text-slate-600">Last 6 months</span>
          </div>
          <div className="grid grid-cols-12 md:grid-cols-24 gap-1">
            {Array.from({ length: 24 }).map((_, i) => {
              const intensity = Math.random();
              const color = cat === 'Technical' ? '#3B82F6' : cat === 'Creative' ? '#FACC15' : '#EF4444';
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.01 }}
                  className="aspect-square rounded-[2px]"
                  style={{
                    backgroundColor: intensity > 0.8 ? color : intensity > 0.5 ? `${color}88` : intensity > 0.2 ? `${color}33` : '#1e293b'
                  }}
                  whileHover={{ scale: 1.5, zIndex: 10 }}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

const ProctoredTestView = ({ skill, onComplete }: { skill: string, onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto pt-32 px-8"
    >
      <div className="glass p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-warm-yellow via-warm-red to-blue-500 animate-pulse" />
        
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-warm-yellow/10 rounded-2xl text-warm-yellow">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white">Verifying: {skill}</h2>
              <p className="text-slate-400">Proctored Assessment Environment</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-warm-red font-mono font-bold text-xl">29:54</div>
            <p className="text-[10px] text-slate-500 uppercase font-bold">Time Remaining</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <div className="glass bg-black/40 p-8 border-white/5">
              <h3 className="text-xl font-bold text-white mb-4">Question 4 of 20</h3>
              <p className="text-slate-300 leading-relaxed mb-8">
                In a high-concurrency React application, which strategy would you implement to prevent unnecessary re-renders of a large list component when a sibling state updates?
              </p>
              <div className="space-y-3">
                {['React.memo with custom comparison', 'Moving state to a Context Provider', 'Using useLayoutEffect for all updates', 'Implementing a custom Redux middleware'].map((opt, i) => (
                  <button key={i} className="w-full text-left p-4 rounded-2xl border border-white/10 hover:bg-white/5 hover:border-blue-500/50 transition-all text-slate-400 hover:text-white text-sm">
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-between">
              <button className="px-6 py-3 text-slate-400 font-bold hover:text-white transition-colors">Skip</button>
              <button onClick={onComplete} className="btn-vibrant">Next Question</button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass p-6 border-warm-red/20 bg-warm-red/5">
              <div className="flex items-center gap-2 text-warm-red mb-4">
                <Camera className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-widest">Live Proctor</span>
              </div>
              <div className="aspect-video bg-slate-950 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Users className="w-8 h-8 text-slate-800" />
                <div className="absolute bottom-2 left-2 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] font-bold text-white uppercase">Active</span>
                </div>
              </div>
            </div>

            <div className="glass p-6 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Microphone</span>
                <Mic className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Screen Share</span>
                <Monitor className="w-4 h-4 text-emerald-500" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Identity Verified</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
            </div>

            <div className="p-4 bg-warm-red/10 rounded-2xl border border-warm-red/20 flex gap-3">
              <AlertCircle className="w-5 h-5 text-warm-red shrink-0" />
              <p className="text-[10px] text-warm-red leading-tight">
                Warning: Leaving the tab or detecting multiple faces will result in immediate disqualification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [view, setView] = useState<'landing' | 'verifying'>('landing');
  const [skillInput, setSkillInput] = useState('');
  const [activePath, setActivePath] = useState<'talent' | 'expert'>('talent');

  const filteredJobs = useMemo(() => {
    if (!skillInput) return MOCK_JOBS;
    return MOCK_JOBS.filter(job => 
      job.skills.some(s => s.toLowerCase().includes(skillInput.toLowerCase())) ||
      job.title.toLowerCase().includes(skillInput.toLowerCase())
    );
  }, [skillInput]);

  if (view === 'verifying') {
    return (
      <div className="min-h-screen bg-black">
        <Navbar onReset={() => setView('landing')} />
        <ProctoredTestView skill="React Architecture" onComplete={() => setView('landing')} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black selection:bg-warm-yellow/30">
      <Navbar onReset={() => setView('landing')} />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 px-8 overflow-hidden">
        {/* Background Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-warm-red/10 blur-[120px] rounded-full -z-10" />

        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-warm-yellow/10 border border-warm-yellow/20 text-warm-yellow text-xs font-bold uppercase tracking-widest mb-6">
              The Future of Hiring is Here
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]">
              Stop Pitching. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-yellow via-white to-warm-red">
                Start Proving.
              </span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12">
              SkillSphere replaces the resume with a real-time proof-of-work dashboard. Get verified, get matched, get hired.
            </p>
          </motion.div>

          {/* Dynamic Skill Input */}
          <div className="max-w-3xl mx-auto relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-warm-yellow via-warm-red to-blue-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass rounded-3xl p-2 flex items-center bg-black/40">
              <div className="pl-4 text-slate-500">
                <Search className="w-6 h-6" />
              </div>
              <input 
                type="text" 
                placeholder="What can you build? (e.g. React, Node, Figma)..."
                className="w-full bg-transparent border-none focus:ring-0 text-white px-4 py-4 text-lg placeholder:text-slate-600"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
              />
              <button className="hidden md:block btn-vibrant mr-1">
                Find Matches
              </button>
            </div>
          </div>

          {/* Live Matching Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredJobs.map((job, idx) => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass p-8 text-left glass-hover group relative"
                >
                  <div className="absolute top-4 right-4 text-warm-yellow opacity-0 group-hover:opacity-100 transition-opacity">
                    <Zap className="w-4 h-4 fill-current" />
                  </div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/5">
                      <Briefcase className="w-6 h-6 text-blue-400" />
                    </div>
                    <div className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded-full border border-emerald-500/20">
                      {job.match}% MATCH
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-warm-yellow transition-colors">{job.title}</h3>
                  <p className="text-sm text-slate-500 mb-6">{job.company}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map(skill => (
                      <span key={skill} className="text-[10px] px-3 py-1 bg-white/5 rounded-full text-slate-400 border border-white/5">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section className="py-24 px-8 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-4xl font-black text-white mb-6 leading-tight">Your Skill <br />Heatmap.</h2>
                <p className="text-slate-400">We track your verified contributions across three core domains. No more bullet points, just data.</p>
              </div>
              
              <div className="space-y-4">
                <div className="p-6 glass border-blue-500/20 bg-blue-500/5">
                  <div className="flex items-center gap-3 mb-2">
                    <Code className="w-5 h-5 text-blue-400" />
                    <h4 className="font-bold text-white">Technical</h4>
                  </div>
                  <p className="text-xs text-slate-500">Architecture, Logic, Performance</p>
                </div>
                <div className="p-6 glass border-warm-yellow/20 bg-warm-yellow/5">
                  <div className="flex items-center gap-3 mb-2">
                    <Award className="w-5 h-5 text-warm-yellow" />
                    <h4 className="font-bold text-white">Creative</h4>
                  </div>
                  <p className="text-xs text-slate-500">UI/UX, Visuals, Interaction</p>
                </div>
                <div className="p-6 glass border-warm-red/20 bg-warm-red/5">
                  <div className="flex items-center gap-3 mb-2">
                    <Users className="w-5 h-5 text-warm-red" />
                    <h4 className="font-bold text-white">Leadership</h4>
                  </div>
                  <p className="text-xs text-slate-500">Strategy, Mentorship, Delivery</p>
                </div>
              </div>

              <button 
                onClick={() => setView('verifying')}
                className="w-full btn-vibrant flex items-center justify-center gap-2 group"
              >
                Verify New Skill
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="lg:col-span-2">
              <div className="glass p-10 border-white/5">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-warm-yellow via-warm-red to-blue-500 p-0.5">
                      <div className="w-full h-full rounded-[14px] bg-black flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white">Jordan Vance</h3>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Senior Product Engineer</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="px-4 py-2 glass bg-emerald-500/10 border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-2xl">
                      TOP 1% GLOBAL
                    </div>
                  </div>
                </div>

                <CategorizedHeatmap />

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass p-6 bg-white/5 border-white/5">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-4">Top Verified Skills</p>
                    <div className="space-y-4">
                      {['React Architecture', 'System Design', 'UI Motion'].map(s => (
                        <div key={s} className="flex items-center justify-between">
                          <span className="text-sm text-white font-medium">{s}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                              <div className="h-full bg-warm-yellow w-[90%]" />
                            </div>
                            <ShieldCheck className="w-4 h-4 text-emerald-500" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="glass p-6 bg-white/5 border-white/5">
                    <p className="text-[10px] text-slate-500 font-bold uppercase mb-4">Recent Activity</p>
                    <div className="space-y-4">
                      {[
                        { label: 'Verified Node.js', time: '2h ago', color: 'text-blue-400' },
                        { label: 'Unlocked "Lead" Badge', time: '1d ago', color: 'text-warm-red' },
                        { label: 'Matched with Linear', time: '3d ago', color: 'text-warm-yellow' },
                      ].map((act, i) => (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <span className={`font-bold ${act.color}`}>{act.label}</span>
                          <span className="text-slate-600">{act.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-warm-yellow rounded-lg flex items-center justify-center">
                <Layers className="text-black w-5 h-5" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">SkillSphere</span>
            </div>
            <p className="text-slate-500 max-w-xs text-sm leading-relaxed">
              Replacing the resume with verified competence. The elite workspace for the modern professional.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm">Platform</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-warm-yellow transition-colors">Assessments</a></li>
                <li><a href="#" className="hover:text-warm-yellow transition-colors">Leaderboard</a></li>
                <li><a href="#" className="hover:text-warm-yellow transition-colors">Verification</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm">Company</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li><a href="#" className="hover:text-warm-yellow transition-colors">About</a></li>
                <li><a href="#" className="hover:text-warm-yellow transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-warm-yellow transition-colors">Privacy</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm">Connect</h4>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-2xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"><Globe className="w-5 h-5" /></div>
                <div className="w-10 h-10 rounded-2xl glass flex items-center justify-center text-slate-400 hover:text-white transition-colors cursor-pointer"><Code className="w-5 h-5" /></div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
