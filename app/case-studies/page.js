import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CaseStudies() {
  const cases = [
    {
      title: 'KPLC Regional Meter Bypass Recovery',
      sector: 'Power Utility',
      recovered: 'KES 42M',
      fee: 'KES 10.5M (25%)',
      time: '78 days',
      summary: 'AI anomaly detection flagged 14 commercial accounts with sudden consumption drops. Field teams confirmed external bypasses. Court-admissible photo + hash evidence led to full recovery plus penalties.',
    },
    {
      title: 'Telco Fibre Corridor Theft',
      sector: 'Telecommunications',
      recovered: 'KES 18.7M',
      fee: 'KES 5.6M (30%)',
      time: '64 days',
      summary: 'Pattern analysis of cut reports + scrap market intelligence identified organised rings. Informant network + Grok Vision on damage photos produced a prosecutable case. Full infrastructure value recovered.',
    },
    {
      title: 'Cargo Diversion & Insider Fraud',
      sector: 'Logistics / CIT',
      recovered: 'KES 9.2M',
      fee: 'KES 2.3M (25%)',
      time: '41 days',
      summary: 'Transaction and GPS anomaly correlation exposed collusion. Evidence package handed to police. Client recovered principal plus partial interest.',
    },
  ];

  return (
    <div className="min-h-screen bg-reclaim-dark text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-reclaim-gold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to RECLAIM
        </Link>
      </nav>
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-4">Case Studies</h1>
        <p className="text-gray-400 mb-12 text-lg">Illustrative outcomes from pilot-style engagements. Actual results vary by evidence quality and legal process.</p>
        <div className="space-y-8">
          {cases.map((c) => (
            <div key={c.title} className="glass rounded-3xl p-8">
              <div className="flex flex-wrap gap-4 items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold">{c.title}</h2>
                  <span className="text-reclaim-gold text-sm">{c.sector}</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-reclaim-emerald">{c.recovered}</div>
                  <div className="text-sm text-gray-400">Recovered in {c.time}</div>
                </div>
              </div>
              <p className="text-gray-300 mb-4">{c.summary}</p>
              <div className="text-sm text-gray-500">RECLAIM fee: {c.fee}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
