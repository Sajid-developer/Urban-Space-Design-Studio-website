'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Compass, FileText, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="pt-24 min-h-screen bg-soft-white text-dark-charcoal">
      {/* Back button */}
      <div className="bg-white border-b border-gray-100 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-gold-600 hover:text-gold-700"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>

      {/* Main text layout */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-4 text-center sm:text-left">
          <FileText className="text-gold-500 w-12 h-12 mx-auto sm:mx-0 animate-pulse-slow" />
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-dark-charcoal">
            Terms & Conditions of Service
          </h1>
          <p className="text-xs text-gray-400 font-mono">Last updated: July 2026</p>
        </div>

        <div className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm text-xs sm:text-sm text-gray-500 leading-relaxed space-y-6 font-light">
          <p>
            The following provisions represent the commercial and operational terms of service governing all interior design contracts, turnkey interior curations, and site installations orchestrated by **JStudio Interior**.
          </p>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-dark-charcoal uppercase tracking-wider">
              1. Turnkey Scope of Deliverables
            </h3>
            <p>
              JStudio Interior designs, plans, and supervises interior installations under standard turnkey parameters. A project is officially declared active upon the client&apos;s approval of the itemized estimate/BOQ and the initial mobilization payment.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-dark-charcoal uppercase tracking-wider">
              2. Material Specifications & Sourcing
            </h3>
            <p>
              We prioritize material honesty and quality. Wood veneers, laminates, hardware, paint chemicals, and lighting components are procured according to the finalized BOQ parameters.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-dark-charcoal uppercase tracking-wider">
              3. Regulatory & Site Access
            </h3>
            <p>
              For projects in Pathankot and Punjab, site access and work schedules are coordinated with the property owner. Client partners are responsible for providing clear site access and power/water utilities during execution.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-dark-charcoal uppercase tracking-wider">
              4. Governing Jurisdiction
            </h3>
            <p>
              Any disputes, billing negotiations, or operational disagreements arising under our contracts are subject to the jurisdiction of the local courts in Pathankot, Punjab, India.
            </p>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
            <span className="text-[10px] text-gray-400 font-mono uppercase">
              JSTUDIO INTERIOR • Pathankot
            </span>
            <Link
              href="/contact"
              className="text-xs uppercase tracking-widest font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1.5"
            >
              <span>Contact Desk</span>
              <Compass size={14} className="animate-spin-slow text-gold-500" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
