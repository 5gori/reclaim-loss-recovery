import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function Team() {
  return (
    <div className="min-h-screen bg-reclaim-dark text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-reclaim-gold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to RECLAIM
        </Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Team</h1>
        <p className="text-gray-400 mb-12 text-lg">Lean, high-impact structure: licensed investigators + AI analyst.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-reclaim-gold">Lead Investigators</h3>
            <p className="text-gray-300 mt-2">Ex-police and military personnel with active informant networks and experience in commercial crime, power theft, and asset recovery cases.</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-reclaim-gold">AI & Data Analyst</h3>
            <p className="text-gray-300 mt-2">Builds and operates the anomaly detection engine, Grok Vision evidence pipeline, and cryptographic chain-of-custody systems.</p>
          </div>
          <div className="glass rounded-2xl p-6 md:col-span-2">
            <h3 className="text-xl font-semibold text-reclaim-gold">Partnership Model</h3>
            <p className="text-gray-300 mt-2">We partner with PSRA-licensed firms while securing our own licences. All field work is coordinated with police. No entrapment, no illegal surveillance.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
