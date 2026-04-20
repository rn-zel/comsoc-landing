'use client';

import { useMemo, useState } from 'react';
import { LandingLayout, PageHeader, GlassCard } from '@/components/landing';
import { Copy, Mail, MessageCircle, QrCode, Sparkles, Users, Wrench } from 'lucide-react';

const paymentMethods = [
  {
    id: 'gcash',
    name: 'GCash',
    description: 'Scan QR code or send to our GCash number',
    number: '09XX XXX XXXX',
    accountName: 'PLP ComSoc',
    color: '#007DFE',
    gradient: 'from-blue-500 to-blue-600',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" fill="currentColor"/>
        <text x="12" y="16" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">G</text>
      </svg>
    ),
  },
  {
    id: 'maya',
    name: 'Maya (PayMaya)',
    description: 'Fast and secure payments via Maya',
    number: '09XX XXX XXXX',
    accountName: 'PLP ComSoc',
    color: '#00D68F',
    gradient: 'from-emerald-500 to-green-500',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="10" fill="currentColor"/>
        <text x="12" y="16" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">M</text>
      </svg>
    ),
  },
  {
    id: 'bpi',
    name: 'BPI Bank Transfer',
    description: 'Direct bank transfer to BPI account',
    number: 'XXXX XXXX XXXX',
    accountName: 'PLP Computer Society',
    color: '#CC0000',
    gradient: 'from-red-600 to-red-700',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="6" width="20" height="12" rx="2" fill="currentColor"/>
        <text x="12" y="14" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">BPI</text>
      </svg>
    ),
  },
  {
    id: 'bdo',
    name: 'BDO Bank Transfer',
    description: 'Direct bank transfer to BDO account',
    number: 'XXXX XXXX XXXX',
    accountName: 'PLP Computer Society',
    color: '#003399',
    gradient: 'from-blue-700 to-blue-800',
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="6" width="20" height="12" rx="2" fill="currentColor"/>
        <text x="12" y="14" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">BDO</text>
      </svg>
    ),
  },
];

const impactStats = [
  { label: 'Members supported', value: '200+', Icon: Users },
  { label: 'Events enabled', value: '30+', Icon: Sparkles },
  { label: 'Equipment purchased', value: '₱50K+', Icon: Wrench },
  { label: 'Scholarships funded', value: '15+', Icon: Sparkles },
];

const donors = [
  { name: 'Anonymous', amount: '₱1,000', date: 'Apr 2026' },
  { name: 'Alumni Sponsor', amount: '₱5,000', date: 'Mar 2026' },
  { name: 'Tech Community Partner', amount: '₱2,500', date: 'Feb 2026' },
  { name: 'Anonymous', amount: '₱500', date: 'Feb 2026' },
] as const;

function qrCellOn(seed: string, i: number): boolean {
  // Deterministic “random-looking” QR pattern (stable across renders).
  let h = 0;
  for (let j = 0; j < seed.length; j += 1) h = (h * 31 + seed.charCodeAt(j)) >>> 0;
  const x = (h + i * 2654435761) >>> 0;
  return (x % 7) < 3;
}

function QRPlaceholder({ method }: { method: typeof paymentMethods[0] }) {
  return (
    <div 
      className="w-48 h-48 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: 'rgba(255, 255, 255, 0.05)' }}
    >
      {/* QR Pattern simulation */}
      <div className="absolute inset-4 grid grid-cols-8 gap-0.5 opacity-20">
        {[...Array(64)].map((_, i) => (
          <div 
            key={i} 
            className={`aspect-square ${qrCellOn(method.id, i) ? 'bg-white' : 'bg-transparent'}`}
          />
        ))}
      </div>
      
      {/* Center logo */}
      <div 
        className="relative z-10 w-16 h-16 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-white"
      >
        <span className="inline-flex h-3.5 w-3.5 rounded-full" style={{ background: method.color }} aria-hidden />
      </div>
      
      <p className="relative z-10 text-xs text-gray-400 mt-3">QR preview</p>
    </div>
  );
}

function PaymentCard({
  method,
  index,
  copied,
  onCopy,
}: {
  method: typeof paymentMethods[0];
  index: number;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <div 
      className="group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <GlassCard className="p-6 h-full">
        <div className="flex flex-col items-center text-center">
          {/* QR Code */}
          <QRPlaceholder method={method} />
          
          {/* Info */}
          <div className="mt-6 w-full">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-400/20 bg-violet-500/10 mb-4"
            >
              <span className="inline-flex h-2.5 w-2.5 rounded-full" style={{ background: method.color }} aria-hidden />
              <span className="text-white font-semibold">{method.name}</span>
            </div>
            
            <p className="text-sm text-gray-400 mb-4">{method.description}</p>
            
            {/* Account Details */}
            <div className="space-y-2 p-4 rounded-xl bg-white/5">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Account Name</span>
                <span className="text-sm text-white font-medium">{method.accountName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-500">Number</span>
                <span className="text-sm text-white font-mono">{method.number}</span>
              </div>
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={onCopy}
              className="w-full mt-4 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold border border-white/10 bg-white/[0.03] text-white/80 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-all duration-200"
            >
              <Copy className="h-4 w-4" strokeWidth={2} aria-hidden />
              {copied ? 'Copied' : 'Copy account number'}
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export default function DonatePage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const methods = useMemo(() => paymentMethods, []);

  const copyNumber = async (methodId: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(methodId);
      window.setTimeout(() => setCopiedId((prev) => (prev === methodId ? null : prev)), 1200);
    } catch {
      // Clipboard may be blocked; ignore.
    }
  };

  return (
    <LandingLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader 
          subtitle="Support Our Mission"
          title="Donate to ComSoc"
          description="Your generous contributions help us provide better resources, events, and opportunities for our members. Every donation makes a difference."
        />

        {/* Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {impactStats.map((stat) => (
            <GlassCard key={stat.label} className="p-4 text-center" hover={false}>
              <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04]">
                <stat.Icon className="h-5 w-5 text-white/75" strokeWidth={1.9} aria-hidden />
              </div>
              <p className="text-2xl font-semibold tracking-tight text-white mb-1">{stat.value}</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Donation Methods */}
        <div className="mb-16">
          <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-8 text-center">
            Donation Methods
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 landing-stagger">
            {methods.map((method, index) => (
              <PaymentCard
                key={method.id}
                method={method}
                index={index}
                copied={copiedId === method.id}
                onCopy={() => copyNumber(method.id, method.number)}
              />
            ))}
          </div>
        </div>

        {/* Donors list */}
        <div className="mb-16">
          <div className="mb-8 text-center">
            <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-3">
              Recent Donors
            </h2>
            <p className="text-sm text-gray-400">
              Thank you for supporting ComSoc. Names can be hidden upon request.
            </p>
          </div>

          <GlassCard className="p-0 overflow-hidden" hover={false}>
            <div className="grid grid-cols-[1.6fr_0.8fr_0.7fr] gap-3 px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/45 border-b border-white/10">
              <div>Donor</div>
              <div className="text-right">Amount</div>
              <div className="text-right">Date</div>
            </div>
            <div className="divide-y divide-white/10">
              {donors.map((d, i) => (
                <div key={`${d.name}-${i}`} className="grid grid-cols-[1.6fr_0.8fr_0.7fr] gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{d.name}</p>
                  </div>
                  <div className="text-right text-sm font-semibold text-violet-200">{d.amount}</div>
                  <div className="text-right text-sm text-zinc-400">{d.date}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Important Notes */}
        <div className="mb-12">
          <GlassCard className="p-6" hover={false}>
            <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
              <QrCode className="h-5 w-5 text-violet-300" strokeWidth={2} aria-hidden />
              Important Reminders
            </h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="text-violet-300">•</span>
                Please include your full name and contact number in the transaction reference/message.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-300">•</span>
                After donating, send a screenshot of your transaction to our official email or Facebook page.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-300">•</span>
                All donations are voluntary and will be used for organizational activities and member support.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-violet-300">•</span>
                A certificate of appreciation will be provided upon request for donations of ₱100 and above.
              </li>
            </ul>
          </GlassCard>
        </div>

        {/* Contact for Donations */}
        <div className="text-center">
          <GlassCard className="inline-block px-8 py-6">
            <p className="text-gray-400 mb-4">Have questions about donations?</p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href="#" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 4px 20px rgba(59, 130, 246, 0.3)',
                }}
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2} aria-hidden />
                Message Us
              </a>
              <a 
                href="mailto:comsoc@plpasig.edu.ph" 
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white/70 border border-white/20 hover:text-white hover:border-white/40 transition-all duration-300"
              >
                <Mail className="h-5 w-5" strokeWidth={2} aria-hidden />
                Email Us
              </a>
            </div>
          </GlassCard>
        </div>
      </div>
    </LandingLayout>
  );
}

