import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  GraduationCap, 
  Sparkles, 
  DollarSign, 
  Users,
  Brain,
  Globe,
  Heart,
  TrendingUp
} from 'lucide-react';

export default function App() {
  // Input States
  const [gpa, setGpa] = useState(3.0);
  const [prestige, setPrestige] = useState(5);
  const [attractiveness, setAttractiveness] = useState(7);
  const [income, setIncome] = useState(75000);
  const [network, setNetwork] = useState(5);

  // Output States
  const [valuation, setValuation] = useState({
    cognitive: 0,
    social: 0,
    aesthetic: 0,
    total: 0
  });

  // Calculate Valuation dynamically
  useEffect(() => {
    // Arbitrary weighting for the "valuation" - tweaked to feel realistic but fun
    const cognitiveBase = (gpa / 4.0) * 350000 + (prestige / 10) * 450000;
    const socialBase = (network / 10) * 400000 + (income / 500000) * 800000;
    const aestheticBase = (attractiveness / 10) * 600000;

    setValuation({
      cognitive: cognitiveBase,
      social: socialBase,
      aesthetic: aestheticBase,
      total: cognitiveBase + socialBase + aestheticBase
    });
  }, [gpa, prestige, attractiveness, income, network]);

  // Currency formatter
  const formatMoney = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-2">
            <TrendingUp className="w-8 h-8 text-indigo-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Human Capital Evaluator
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto text-lg">
            Input your traits to calculate your real-time market valuation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Section */}
          <div className="lg:col-span-5 space-y-6 bg-slate-900/50 p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl backdrop-blur-sm">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 border-b border-slate-800 pb-4">
              Trait Inputs
            </h2>

            {/* GPA */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  GPA
                </label>
                <span className="font-mono text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md text-sm">{gpa.toFixed(1)}</span>
              </div>
              <input 
                type="range" min="0.0" max="4.0" step="0.1" value={gpa} onChange={(e) => setGpa(parseFloat(e.target.value))}
                className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* School Prestige */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  School Prestige
                </label>
                <span className="font-mono text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md text-sm">{prestige}/10</span>
              </div>
              <input 
                type="range" min="1" max="10" step="1" value={prestige} onChange={(e) => setPrestige(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Attractiveness */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  Attractiveness (Self-rated 👀)
                </label>
                <span className="font-mono text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md text-sm">{attractiveness}/10</span>
              </div>
              <input 
                type="range" min="1" max="10" step="1" value={attractiveness} onChange={(e) => setAttractiveness(parseInt(e.target.value))}
                className="w-full accent-pink-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Income Potential */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  Income Potential
                </label>
                <span className="font-mono text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md text-sm">{formatMoney(income)}/yr</span>
              </div>
              <input 
                type="range" min="0" max="500000" step="5000" value={income} onChange={(e) => setIncome(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Network Strength */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
                  <Users className="w-4 h-4 text-orange-400" />
                  Network Strength
                </label>
                <span className="font-mono text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded-md text-sm">{network}/10</span>
              </div>
              <input 
                type="range" min="1" max="10" step="1" value={network} onChange={(e) => setNetwork(parseInt(e.target.value))}
                className="w-full accent-orange-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

          </div>

          {/* Output Dashboard */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Total Valuation Card */}
            <div className="bg-gradient-to-br from-indigo-900/40 to-cyan-900/40 border border-indigo-500/30 p-8 rounded-3xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110 duration-700"></div>
              
              <div className="relative z-10">
                <p className="text-indigo-200 font-medium tracking-wide uppercase text-sm mb-2">Estimated Market Valuation</p>
                <div className="text-6xl md:text-7xl font-black text-white tracking-tight flex items-baseline">
                  {formatMoney(valuation.total)}
                </div>
                
                <div className="mt-6 flex items-center gap-2 text-sm text-indigo-200/80 bg-slate-950/30 inline-flex px-4 py-2 rounded-full border border-indigo-500/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  Live market calculation active
                </div>
              </div>
            </div>

            {/* Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Cognitive Capital */}
              <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col gap-3 hover:bg-slate-900/80 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Cognitive Capital</p>
                  <p className="text-xl font-bold text-slate-100">{formatMoney(valuation.cognitive)}</p>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 mt-auto">
                  <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${(valuation.cognitive / 800000) * 100}%` }}></div>
                </div>
              </div>

              {/* Social Capital */}
              <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col gap-3 hover:bg-slate-900/80 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Social Capital</p>
                  <p className="text-xl font-bold text-slate-100">{formatMoney(valuation.social)}</p>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 mt-auto">
                  <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${(valuation.social / 1200000) * 100}%` }}></div>
                </div>
              </div>

              {/* Aesthetic Capital */}
              <div className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col gap-3 hover:bg-slate-900/80 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-pink-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">Aesthetic Capital</p>
                  <p className="text-xl font-bold text-slate-100">{formatMoney(valuation.aesthetic)}</p>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5 mt-auto">
                  <div className="bg-pink-500 h-1.5 rounded-full" style={{ width: `${(valuation.aesthetic / 600000) * 100}%` }}></div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}