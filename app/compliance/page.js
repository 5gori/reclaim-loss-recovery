import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function Compliance() {
  return (
    <div className="min-h-screen bg-reclaim-dark text-white">
      <nav className="border-b border-white/10 py-4 px-6">
        <Link href="/" className="flex items-center gap-2 text-reclaim-gold hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to RECLAIM
        </Link>
      </nav>
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-display font-bold mb-6">Legal & Compliance</h1>
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-reclaim-gold mb-3">Operating Principles</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>All investigations are conducted in cooperation with the National Police Service.</li>
              <li>No entrapment. No illegal surveillance. No unauthorised data access.</li>
              <li>Full compliance with the Data Protection Act, 2019 (ODPC).</li>
              <li>Clear written contracts defining fee percentages, evidence ownership, and success criteria.</li>
            </ul>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-reclaim-gold mb-3">Evidence Chain</h2>
            <p>Every photograph, document, and statement is cryptographically hashed at capture. Hashes, timestamps, and custody logs form a court-admissible package.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-reclaim-gold mb-3">Fee Structure</h2>
            <p>20–40% of verified recovered value only. Zero upfront retainer. Payment is due only after funds are confirmed in the client’s account.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold text-reclaim-gold mb-3">Licensing</h2>
            <p>We operate in partnership with PSRA-licensed security firms while progressing our own licensing. All field personnel are properly accredited for the work performed.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
