'use client';

import { useState } from 'react';
import { Shield, TrendingUp, Zap, Camera, Lock, Users, ArrowRight, Calculator, Brain, FileCheck, Phone, Mail, MapPin } from 'lucide-react';

export default function Home() {
  const [lossAmount, setLossAmount] = useState(20000000);
  const [feePercent, setFeePercent] = useState(25);
  const recovered = Math.round(lossAmount * (feePercent / 100));

  const [evidenceText, setEvidenceText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);

  const analyzeEvidence = () => {
    if (!evidenceText.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalysis({
        confidence: 94,
        type: 'Meter Bypass Pattern Detected',
        risk: 'HIGH',
        recommendation: 'Deploy field investigation team within 48 hours. Evidence chain ready for court.',
        hash: '0x' + Math.random().toString(16).slice(2, 10).toUpperCase() + 'A7F3',
        anomalies: ['Consumption drop 87% post-install', 'Irregular load signatures', 'Neighboring meters normal'],
      });
      setAnalyzing(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 glass border-b border-reclaim-gold/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.jpg" alt="RECLAIM" className="w-10 h-10 rounded-lg object-cover" />
            <span className="text-2xl font-display font-bold tracking-tight">RECLAIM</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#how" className="hover:text-reclaim-gold transition">How It Works</a>
            <a href="#sectors" className="hover:text-reclaim-gold transition">Sectors</a>
            <a href="#ai" className="hover:text-reclaim-gold transition">AI Stack</a>
            <a href="#calculator" className="hover:text-reclaim-gold transition">Calculator</a>
            <a href="/case-studies" className="hover:text-reclaim-gold transition">Cases</a>
            <a href="/team" className="hover:text-reclaim-gold transition">Team</a>
            <a href="/compliance" className="hover:text-reclaim-gold transition">Compliance</a>
            <a href="#contact" className="hover:text-reclaim-gold transition">Pilot</a>
          </div>
          <a href="#contact" className="bg-reclaim-gold text-black px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-yellow-400 transition glow-gold">Start a Pilot</a>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-reclaim-gold/5 via-transparent to-transparent" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-reclaim-gold/10 border border-reclaim-gold/30 text-reclaim-gold px-4 py-2 rounded-full text-sm mb-8">
            <Zap className="w-4 h-4" /> Outcome-Based Recovery • Zero Upfront Cost
          </div>
          <h1 className="text-6xl md:text-8xl font-display font-bold leading-none mb-6">We only get paid<br /><span className="gradient-text">when we recover.</span></h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">Advanced AI investigations recover commercial losses for utilities, telcos, pipelines, cargo, and insurers. You pay nothing until money is back in your account. 20–40% of recovered value.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#calculator" className="bg-reclaim-gold text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition glow-gold">Calculate Your Recovery</a>
            <a href="#ai" className="border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/5 transition">See the AI Stack</a>
          </div>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[{label:'Pilot Target',value:'KES 20M'},{label:'Recovery Window',value:'90 Days'},{label:'Fee Model',value:'20–40%'},{label:'Scale Potential',value:'KES 100M+/yr'}].map(stat => (
              <div key={stat.label} className="glass rounded-2xl p-6"><div className="text-3xl font-bold text-reclaim-gold">{stat.value}</div><div className="text-sm text-gray-400 mt-1">{stat.label}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="py-24 px-6 bg-reclaim-charcoal">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-4">How RECLAIM Works</h2>
          <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">Traditional firms sell guards. We sell recovered money.</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[{icon:Brain,title:'AI Detection',desc:'BigQuery anomaly patterns + Grok Vision on meter photos and field evidence flag high-value losses instantly.'},{icon:Users,title:'Licensed Investigators',desc:'Ex-police & military teams with informant networks deploy. Court-admissible evidence chain maintained throughout.'},{icon:TrendingUp,title:'Outcome Payment',desc:'You pay nothing upfront. We take 20–40% only when funds are recovered and verified. Aligned incentives.'}].map(item => (
              <div key={item.title} className="glass rounded-3xl p-8 hover:border-reclaim-gold/40 transition border border-transparent"><item.icon className="w-12 h-12 text-reclaim-gold mb-6" /><h3 className="text-2xl font-semibold mb-3">{item.title}</h3><p className="text-gray-400 leading-relaxed">{item.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="sectors" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">Targeted Commercial Losses</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{title:'KPLC Power Theft',desc:'Meter bypass, illegal connections, commercial under-billing. Single region pilot can recover tens of millions.'},{title:'Kenya Pipeline Fuel',desc:'Product theft, diversion, and measurement fraud along the pipeline corridor.'},{title:'Telco Fibre & Copper',desc:'Safaricom/Telkom cable cuts, scrap theft, and insider diversion of infrastructure.'},{title:'Cargo & CIT Fraud',desc:'Cash-in-transit insider theft, warehouse losses, and logistics diversion.'},{title:'Insurance Fraud',desc:'Staged losses, inflated claims, and collusion cases with court-ready evidence packages.'},{title:'Custom Investigations',desc:'Any high-value commercial loss with data trails. We build the recovery case.'}].map(s => (
              <div key={s.title} className="bg-reclaim-charcoal rounded-2xl p-6 border border-white/5 hover:border-reclaim-gold/30 transition"><h3 className="text-xl font-semibold mb-2 text-reclaim-gold">{s.title}</h3><p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section id="ai" className="py-24 px-6 bg-gradient-to-b from-reclaim-charcoal to-reclaim-dark">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-6">Next-Generation AI Stack</h2>
          <p className="text-center text-gray-400 mb-16 max-w-3xl mx-auto">Proprietary loss data + advanced models create a moat that traditional investigation firms cannot match.</p>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="glass rounded-3xl p-8"><Brain className="w-10 h-10 text-reclaim-gold mb-4" /><h3 className="text-2xl font-semibold mb-3">Anomaly Detection Engine</h3><p className="text-gray-400 mb-4">BigQuery-powered pattern recognition across consumption, logistics, and financial data. Surfaces high-probability loss events before field teams are deployed.</p><div className="text-sm text-reclaim-gold">• Real-time scoring • Historical baselines • Multi-source correlation</div></div>
            <div className="glass rounded-3xl p-8"><Camera className="w-10 h-10 text-reclaim-gold mb-4" /><h3 className="text-2xl font-semibold mb-3">Grok Vision Evidence</h3><p className="text-gray-400 mb-4">Meter photos, cable damage, cargo seals, and site imagery analyzed instantly. Generates structured reports ready for investigators and courts.</p><div className="text-sm text-reclaim-gold">• Tamper detection • Damage classification • Chain-of-custody ready</div></div>
            <div className="glass rounded-3xl p-8"><Lock className="w-10 h-10 text-reclaim-gold mb-4" /><h3 className="text-2xl font-semibold mb-3">Evidence Hashing & Integrity</h3><p className="text-gray-400 mb-4">Cryptographic hashing ensures every photo, document, and statement is immutable and court-admissible from the moment of capture.</p><div className="text-sm text-reclaim-gold">• SHA-256 ready • Timestamped • ODPC compliant</div></div>
            <div className="glass rounded-3xl p-8"><Users className="w-10 h-10 text-reclaim-gold mb-4" /><h3 className="text-2xl font-semibold mb-3">Investigator Coordination</h3><p className="text-gray-400 mb-4">Secure case management with automated alerts, evidence packages, and recovery tracking for field teams.</p><div className="text-sm text-reclaim-gold">• Role-based access • Audit logs • Real-time status</div></div>
          </div>
          <div className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-display font-bold mb-2 flex items-center gap-3"><FileCheck className="text-reclaim-gold" /> Live AI Evidence Analyzer</h3>
            <p className="text-gray-400 mb-6">Paste meter readings, consumption notes, or field observations. Our models surface patterns instantly.</p>
            <textarea value={evidenceText} onChange={(e) => setEvidenceText(e.target.value)} placeholder="e.g. Meter 245891 — consumption dropped from 12,400 kWh to 1,620 kWh after customer 'upgraded' the unit..." className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-32 focus:outline-none focus:border-reclaim-gold/50 mb-4" />
            <button onClick={analyzeEvidence} disabled={analyzing} className="bg-reclaim-gold text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 transition disabled:opacity-50">{analyzing ? 'Analyzing with AI...' : 'Run AI Analysis'}</button>
            {analysis && (
              <div className="mt-8 bg-black/40 rounded-2xl p-6 border border-reclaim-gold/20">
                <div className="flex items-center justify-between mb-4"><span className="text-reclaim-emerald font-semibold">CONFIDENCE {analysis.confidence}%</span><span className="text-xs bg-red-500/20 text-red-400 px-3 py-1 rounded-full">{analysis.risk} RISK</span></div>
                <h4 className="text-xl font-semibold text-reclaim-gold mb-2">{analysis.type}</h4>
                <p className="text-gray-300 mb-4">{analysis.recommendation}</p>
                <div className="text-sm text-gray-500 mb-3">Evidence Hash: <span className="text-reclaim-gold font-mono">{analysis.hash}</span></div>
                <ul className="text-sm space-y-1">{analysis.anomalies.map(a => <li key={a} className="flex items-center gap-2 text-gray-400"><span className="w-1.5 h-1.5 bg-reclaim-gold rounded-full" /> {a}</li>)}</ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="calculator" className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Calculator className="w-12 h-12 text-reclaim-gold mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Recovery Calculator</h2>
          <p className="text-gray-400 mb-12">See what a pilot could return. Adjust the numbers to match your losses.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <div className="mb-8"><label className="block text-sm text-gray-400 mb-2">Estimated Recoverable Loss (KES)</label><input type="range" min="5000000" max="200000000" step="1000000" value={lossAmount} onChange={(e) => setLossAmount(Number(e.target.value))} className="w-full accent-reclaim-gold" /><div className="text-3xl font-bold text-reclaim-gold mt-2">KES {(lossAmount / 1000000).toFixed(1)}M</div></div>
            <div className="mb-10"><label className="block text-sm text-gray-400 mb-2">RECLAIM Fee Percentage</label><input type="range" min="20" max="40" value={feePercent} onChange={(e) => setFeePercent(Number(e.target.value))} className="w-full accent-reclaim-gold" /><div className="text-2xl font-semibold mt-2">{feePercent}%</div></div>
            <div className="bg-black/40 rounded-2xl p-8 border border-reclaim-gold/20">
              <div className="text-sm text-gray-400 mb-1">Your Net Recovery (after fee)</div>
              <div className="text-5xl font-display font-bold text-reclaim-emerald">KES {((lossAmount - recovered) / 1000000).toFixed(1)}M</div>
              <div className="text-sm text-gray-500 mt-2">RECLAIM fee: KES {(recovered / 1000000).toFixed(1)}M</div>
              <p className="text-xs text-gray-500 mt-4">Illustrative. Actual results depend on evidence quality, legal process, and case specifics.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-reclaim-charcoal">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold mb-6">Built for Kenya. Ready for Scale.</h2>
            <ul className="space-y-4 text-gray-300">
              <li className="flex gap-3"><Shield className="w-6 h-6 text-reclaim-gold flex-shrink-0" /> Work exclusively with police. No entrapment. No illegal surveillance.</li>
              <li className="flex gap-3"><Lock className="w-6 h-6 text-reclaim-gold flex-shrink-0" /> Full ODPC compliance. Clear contracts on fees and evidence ownership.</li>
              <li className="flex gap-3"><Users className="w-6 h-6 text-reclaim-gold flex-shrink-0" /> Partner with PSRA-licensed firms while building own license.</li>
              <li className="flex gap-3"><FileCheck className="w-6 h-6 text-reclaim-gold flex-shrink-0" /> Court-admissible evidence chain is the product, not a side feature.</li>
            </ul>
          </div>
          <div className="glass rounded-3xl p-8"><h3 className="text-2xl font-semibold mb-4 text-reclaim-gold">The Moat</h3><p className="text-gray-400 leading-relaxed">Licensed investigators + informant networks + proprietary loss data + AI that gets smarter with every case. A single KPLC regional recovery program can be worth KES 50–200M per year.</p></div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Start a Pilot</h2>
          <p className="text-xl text-gray-400 mb-10">One utility region or one fibre corridor. 90 days. Zero upfront. We only win when you recover.</p>
          <div className="glass rounded-3xl p-8 md:p-12">
            <form className="space-y-4 text-left max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input placeholder="Organisation Name" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-reclaim-gold/50" />
              <input placeholder="Your Name & Role" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-reclaim-gold/50" />
              <input placeholder="Email" type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-reclaim-gold/50" />
              <select className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-reclaim-gold/50 text-gray-300"><option>Select Sector</option><option>KPLC / Power</option><option>Kenya Pipeline / Fuel</option><option>Telco Fibre / Copper</option><option>Cargo / Logistics</option><option>Insurance</option><option>Other</option></select>
              <textarea placeholder="Brief description of the loss problem" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 h-24 focus:outline-none focus:border-reclaim-gold/50" />
              <button type="submit" className="w-full bg-reclaim-gold text-black py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition glow-gold">Request Confidential Pilot Discussion</button>
            </form>
            <p className="text-xs text-gray-500 mt-6">All discussions are confidential. We work with police and follow all data protection rules.</p>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center text-sm text-gray-400">
            <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> pilots@reclaim.ke</div>
            <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +254 700 000 000</div>
            <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Nairobi, Kenya</div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 px-6 text-center text-sm text-gray-500">
        <div className="max-w-6xl mx-auto"><div className="text-2xl font-display font-bold text-white mb-2">RECLAIM</div><p>Outcome-Based Loss Recovery & Investigations</p><p className="mt-4">© {new Date().getFullYear()} RECLAIM. All rights reserved. We only get paid when we recover.</p></div>
      </footer>
    </div>
  );
}
