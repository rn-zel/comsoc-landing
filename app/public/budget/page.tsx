'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { LandingLayout, PageHeader, GlassCard } from '@/components/landing';
import {
  ArrowDownRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Download,
  FileText,
  Search,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatFullDate(dateString: string) {
  const date = new Date(dateString);
  return `${shortMonths[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

// Extended budget data with full transaction details
const budgetSummary = {
  totalBudget: 150000,
  totalExpenses: 89500,
  totalIncome: 165000,
  totalProposals: 72000,
  remainingBalance: 75500,
};

// Palette rules:
// - Keep UI mostly violet/neutral
// - Keep money meaning: green for income, red for expense
const budgetPalette = {
  income: 'from-emerald-500 to-teal-500',
  expense: 'from-rose-500 to-red-500',
  violet: 'from-violet-500 to-fuchsia-500',
  neutral: 'from-zinc-500 to-slate-500',
} as const;

const incomeBreakdown = [
  { category: 'Membership Fees', amount: 75000, percentage: 45, color: budgetPalette.income },
  { category: 'Event Collections', amount: 45000, percentage: 27, color: budgetPalette.income },
  { category: 'Sponsorships', amount: 30000, percentage: 18, color: budgetPalette.income },
  { category: 'Merchandise Sales', amount: 10000, percentage: 6, color: budgetPalette.neutral },
  { category: 'Other Income', amount: 5000, percentage: 4, color: budgetPalette.neutral },
];

const expenseBreakdown = [
  { category: 'Events & Activities', amount: 35000, percentage: 39, color: budgetPalette.expense },
  { category: 'Equipment & Supplies', amount: 20000, percentage: 22, color: budgetPalette.expense },
  { category: 'Marketing & Promotions', amount: 15000, percentage: 17, color: budgetPalette.expense },
  { category: 'Training & Development', amount: 12000, percentage: 13, color: budgetPalette.neutral },
  { category: 'Miscellaneous', amount: 7500, percentage: 9, color: budgetPalette.neutral },
];

const quarterlyData = [
  { quarter: 'Q1', income: 40000, expenses: 25000 },
  { quarter: 'Q2', income: 35000, expenses: 22000 },
  { quarter: 'Q3', income: 45000, expenses: 28000 },
  { quarter: 'Q4', income: 45000, expenses: 14500 },
];

// Full transaction list with details
const allTransactions = [
  {
    id: '1',
    title: 'Membership Fee Collection - Batch 2025',
    description: 'Q1 2026 membership fees collected from new members. This includes registration fees from 150 new members who joined this semester. All payments were processed through the official payment channels and recorded in our financial system.',
    amount: 15000,
    type: 'income' as const,
    date: '2026-01-10',
    completion_date: '2026-01-10',
    category: 'Membership Fees',
    status: 'approved' as const,
    files: 2,
    documents: [
      { id: '1', name: 'Payment Summary.pdf', url: '#', type: 'pdf' },
      { id: '2', name: 'Member List.xlsx', url: '#', type: 'excel' },
    ],
  },
  {
    id: '2',
    title: 'Tech Summit Venue Rental',
    description: 'Rental fee for event venue including setup and teardown. Booked the university auditorium for the annual Tech Summit event. Includes audio-visual equipment, seating arrangement, and venue cleanup services.',
    amount: 5000,
    type: 'expense' as const,
    date: '2026-01-15',
    completion_date: '2026-01-15',
    category: 'Events & Activities',
    status: 'approved' as const,
    files: 1,
    documents: [
      { id: '1', name: 'Venue Receipt.pdf', url: '#', type: 'pdf' },
    ],
  },
  {
    id: '3',
    title: 'Printing & Tarpaulin',
    description: 'Production of promotional materials including tarpaulins, posters, and event banners. All materials were used for the Tech Summit marketing campaign and are stored for future events.',
    amount: 2500,
    type: 'expense' as const,
    date: '2026-01-10',
    completion_date: '2026-01-10',
    category: 'Marketing & Promotions',
    status: 'approved' as const,
    files: 2,
    documents: [
      { id: '1', name: 'Invoice.pdf', url: '#', type: 'pdf' },
      { id: '2', name: 'Receipt.jpg', url: '#', type: 'image' },
    ],
  },
  {
    id: '4',
    title: 'Sponsorship - TechCorp',
    description: 'Corporate sponsorship received from TechCorp for the Tech Summit event. Funds will be used for event prizes, venue enhancement, and participant benefits. Partnership includes branding opportunities and networking sessions.',
    amount: 10000,
    type: 'income' as const,
    date: '2026-01-08',
    completion_date: '2026-01-08',
    category: 'Sponsorships',
    status: 'approved' as const,
    files: 1,
    documents: [
      { id: '1', name: 'Sponsorship Agreement.pdf', url: '#', type: 'pdf' },
    ],
  },
  {
    id: '5',
    title: 'Food & Refreshments',
    description: 'Catering services for workshop participants and volunteers. Includes lunch, snacks, and beverages for 50 attendees during the all-day coding workshop event.',
    amount: 3500,
    type: 'expense' as const,
    date: '2026-01-05',
    completion_date: '2026-01-05',
    category: 'Events & Activities',
    status: 'approved' as const,
    files: 1,
    documents: [
      { id: '1', name: 'Catering Receipt.pdf', url: '#', type: 'pdf' },
    ],
  },
  {
    id: '6',
    title: 'T-Shirt Sales',
    description: 'Revenue from organization merchandise sales. Sold 80 units of limited edition ComSoc t-shirts during the membership drive. All profits support future organization activities and events.',
    amount: 8000,
    type: 'income' as const,
    date: '2026-01-03',
    completion_date: '2026-01-03',
    category: 'Merchandise Sales',
    status: 'approved' as const,
    files: 2,
    documents: [
      { id: '1', name: 'Sales Report.xlsx', url: '#', type: 'excel' },
      { id: '2', name: 'Payment Records.pdf', url: '#', type: 'pdf' },
    ],
  },
  {
    id: '7',
    title: 'Annual Hackathon Event',
    description: 'Full day hackathon with prizes, catering, and venue setup. Planning to host a 12-hour hackathon event with 100+ participants. Budget includes venue rental, food and beverages for participants and judges, prize money for top 3 teams, and event materials.',
    amount: 25000,
    type: 'proposal' as const,
    date: '2026-01-20',
    completion_date: null,
    category: 'Events & Activities',
    status: 'pending' as const,
    files: 5,
    documents: [
      { id: '1', name: 'Event Proposal.pdf', url: '#', type: 'pdf' },
      { id: '2', name: 'Budget Breakdown.xlsx', url: '#', type: 'excel' },
      { id: '3', name: 'Timeline Schedule.docx', url: '#', type: 'doc' },
      { id: '4', name: 'Venue Quote.pdf', url: '#', type: 'pdf' },
      { id: '5', name: 'Sponsor Information.pdf', url: '#', type: 'pdf' },
    ],
  },
  {
    id: '8',
    title: 'New Equipment Purchase',
    description: 'Requesting funds for new presentation equipment including a high-quality projector and sound system. This will improve our technical capabilities for events and workshops, allowing better presentations and multimedia experiences.',
    amount: 15000,
    type: 'proposal' as const,
    date: '2026-01-18',
    completion_date: null,
    category: 'Equipment & Supplies',
    status: 'pending' as const,
    files: 3,
    documents: [
      { id: '1', name: 'Equipment Request Form.pdf', url: '#', type: 'pdf' },
      { id: '2', name: 'Price Comparison.xlsx', url: '#', type: 'excel' },
      { id: '3', name: 'Justification Letter.docx', url: '#', type: 'doc' },
    ],
  },
  {
    id: '9',
    title: 'Website Redesign Project',
    description: 'Hiring a web developer to modernize our organization website with improved UX/UI, mobile responsiveness, and better content management. Budget includes development costs and hosting fees for one year.',
    amount: 12000,
    type: 'proposal' as const,
    date: '2026-01-16',
    completion_date: null,
    category: 'Marketing & Promotions',
    status: 'pending' as const,
    files: 2,
    documents: [
      { id: '1', name: 'Website Proposal.pdf', url: '#', type: 'pdf' },
      { id: '2', name: 'Design Mockups.pdf', url: '#', type: 'pdf' },
    ],
  },
  {
    id: '10',
    title: 'Training & Development Workshop',
    description: 'Professional development workshop for officers focusing on leadership skills, project management, and team collaboration. Includes speaker fees, materials, and venue rental.',
    amount: 8000,
    type: 'expense' as const,
    date: '2025-12-28',
    completion_date: '2025-12-30',
    category: 'Training & Development',
    status: 'approved' as const,
    files: 2,
    documents: [
      { id: '1', name: 'Workshop Invoice.pdf', url: '#', type: 'pdf' },
      { id: '2', name: 'Attendance Sheet.pdf', url: '#', type: 'pdf' },
    ],
  },
];

type Transaction = typeof allTransactions[0];
type Document = { id: string; name: string; url: string; type: string };
type TabType = 'overview' | 'transactions' | 'proposals';
type FilterType = 'all' | 'income' | 'expense' | 'proposal';
type StatusFilter = 'all' | 'approved' | 'pending' | 'rejected';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function typeStyles(type: Transaction['type']) {
  switch (type) {
    case 'income':
      return {
        chip: 'border-emerald-400/20 bg-emerald-500/10 text-emerald-300',
        amount: 'text-emerald-300',
      };
    case 'expense':
      return {
        chip: 'border-rose-400/25 bg-rose-500/10 text-rose-200',
        amount: 'text-rose-200',
      };
    default:
      return {
        chip: 'border-violet-400/20 bg-violet-500/10 text-violet-200',
        amount: 'text-violet-200',
      };
  }
}

function StatCard({ 
  title, 
  value, 
  Icon, 
  gradient,
  subtitle 
}: { 
  title: string; 
  value: number; 
  Icon: LucideIcon;
  gradient: string;
  subtitle?: string;
}) {
  return (
    <GlassCard
      className="group relative overflow-hidden rounded-3xl p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
      hover={false}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br ${gradient} opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-25`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div className={`rounded-2xl bg-gradient-to-br ${gradient} p-[1.5px]`}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0a0a0f]">
              <Icon className="h-5 w-5 text-white/85" strokeWidth={1.9} aria-hidden />
            </div>
          </div>
          <span
            className={`text-[10px] font-semibold tracking-[0.35em] uppercase bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}
          >
            {title}
          </span>
        </div>

        <p className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {formatCurrency(value)}
        </p>
        {subtitle && <p className="mt-1 text-xs text-zinc-500">{subtitle}</p>}
      </div>
    </GlassCard>
  );
}

function BreakdownBar({ 
  item, 
  index 
}: { 
  item: { category: string; amount: number; percentage: number; color: string };
  index: number;
}) {
  return (
    <div 
      className="group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-300">{item.category}</span>
        <span className="text-sm font-semibold text-white">{formatCurrency(item.amount)}</span>
      </div>
      <div className="h-3 bg-white/5 rounded-full overflow-hidden">
        <div 
          className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${item.percentage}%` }}
        />
      </div>
      <p className="text-[10px] text-gray-500 mt-1 text-right">{item.percentage}%</p>
    </div>
  );
}

function QuarterlyChart() {
  const maxValue = Math.max(...quarterlyData.flatMap(d => [d.income, d.expenses]));
  
  return (
    <div className="flex items-end justify-between gap-4 h-48">
      {quarterlyData.map((data, index) => (
        <div key={data.quarter} className="flex-1 flex flex-col items-center gap-2">
          <div className="flex-1 w-full flex items-end justify-center gap-1">
            <div 
              className="w-6 bg-gradient-to-t from-emerald-600 to-teal-500 rounded-t-md transition-all duration-1000"
              style={{ 
                height: `${(data.income / maxValue) * 100}%`,
                animationDelay: `${index * 200}ms`
              }}
            />
            <div 
              className="w-6 bg-gradient-to-t from-rose-600 to-red-500 rounded-t-md transition-all duration-1000"
              style={{ 
                height: `${(data.expenses / maxValue) * 100}%`,
                animationDelay: `${index * 200 + 100}ms`
              }}
            />
          </div>
          <span className="text-xs text-gray-400 font-medium">{data.quarter}</span>
        </div>
      ))}
    </div>
  );
}

export default function BudgetPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [documentPreview, setDocumentPreview] = useState<Document | null>(null);

  const proposalsCount = allTransactions.filter(t => t.type === 'proposal').length;

  // Filter transactions
  const filteredTransactions = useMemo(() => {
    let filtered = allTransactions;

    // Filter by tab
    if (activeTab === 'transactions') {
      filtered = filtered.filter(t => t.type !== 'proposal');
    } else if (activeTab === 'proposals') {
      filtered = filtered.filter(t => t.type === 'proposal');
    }

    // Filter by type
    if (typeFilter !== 'all') {
      filtered = filtered.filter(t => t.type === typeFilter);
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(t => t.status === statusFilter);
    }

    // Filter by category
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.category === categoryFilter);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        t =>
          t.title.toLowerCase().includes(query) ||
          t.description.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [activeTab, typeFilter, statusFilter, categoryFilter, searchQuery]);

  const categories = ['all', ...Array.from(new Set(allTransactions.map(t => t.category)))];

  const getStatusBadge = (status: string) => {
    const styles = {
      approved: 'bg-green-500/10 text-green-400 border-green-500/30',
      pending: 'bg-violet-500/10 text-violet-200 border-violet-400/25',
      rejected: 'bg-red-500/10 text-red-400 border-red-500/30',
    };
    return (
      <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${styles[status as keyof typeof styles]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  // Recent transactions for overview tab (first 6)
  const recentTransactions = allTransactions
    .filter(t => t.type !== 'proposal')
    .slice(0, 6);

  return (
    <LandingLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <PageHeader 
          subtitle="Financial Transparency"
          title="Organization Budget"
          description="We believe in complete transparency. Here's a detailed breakdown of how ComSoc manages and allocates funds for the benefit of all members."
        />

        {/* Transparency Badge */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2">
            <BadgeCheck className="h-5 w-5 text-emerald-300" strokeWidth={2} aria-hidden />
            <span className="text-sm font-semibold text-emerald-300">Verified & Audited</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 landing-stagger">
          <StatCard 
            title="Total Budget" 
            value={budgetSummary.totalBudget} 
            Icon={Wallet}
            gradient={budgetPalette.violet}
            subtitle="Academic Year 2025-2026"
          />
          <StatCard 
            title="Total Income" 
            value={budgetSummary.totalIncome} 
            Icon={ArrowUpRight}
            gradient={budgetPalette.income}
            subtitle="All sources combined"
          />
          <StatCard 
            title="Total Expenses" 
            value={budgetSummary.totalExpenses} 
            Icon={ArrowDownRight}
            gradient={budgetPalette.expense}
            subtitle="Year to date"
          />
          <StatCard 
            title="Balance" 
            value={budgetSummary.remainingBalance} 
            Icon={BarChart3}
            gradient={budgetPalette.violet}
            subtitle="Available funds"
          />
        </div>

        {/* Tabs */}
        <div className="mb-7 flex justify-center">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-2">
            <button
              onClick={() => setActiveTab('overview')}
              className={[
                'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                activeTab === 'overview'
                  ? 'bg-white/[0.06] text-white shadow-[0_10px_26px_-20px_rgba(139,92,246,0.30)]'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]',
              ].join(' ')}
            >
              <Wallet className="h-4 w-4 text-violet-300" strokeWidth={2} aria-hidden />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={[
                'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                activeTab === 'transactions'
                  ? 'bg-white/[0.06] text-white shadow-[0_10px_26px_-20px_rgba(139,92,246,0.30)]'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]',
              ].join(' ')}
            >
              <FileText className="h-4 w-4 text-violet-300" strokeWidth={2} aria-hidden />
              Transactions
            </button>
            <button
              onClick={() => setActiveTab('proposals')}
              className={[
                'relative inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
                activeTab === 'proposals'
                  ? 'bg-white/[0.06] text-white shadow-[0_10px_26px_-20px_rgba(139,92,246,0.30)]'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.05]',
              ].join(' ')}
            >
              <BarChart3 className="h-4 w-4 text-violet-300" strokeWidth={2} aria-hidden />
              Proposals
              {proposalsCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-500 px-1 text-[10px] font-bold text-white">
                  {proposalsCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'overview' ? (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              {/* Income Breakdown */}
              <div>
                <GlassCard className="p-6" hover={false}>
                  <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-green-400 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                    Income Sources
                  </h3>
                  <div className="space-y-5">
                    {incomeBreakdown.map((item, index) => (
                      <BreakdownBar key={item.category} item={item} index={index} />
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Expense Breakdown */}
              <div>
                <GlassCard className="p-6" hover={false}>
                  <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-rose-300 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    Expense Allocation
                  </h3>
                  <div className="space-y-5">
                    {expenseBreakdown.map((item, index) => (
                      <BreakdownBar key={item.category} item={item} index={index} />
                    ))}
                  </div>
                </GlassCard>
              </div>

              {/* Quarterly Overview */}
              <div>
                <GlassCard className="p-6 h-full" hover={false}>
                  <h3 className="text-xs font-semibold tracking-[0.3em] uppercase text-violet-300 mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-violet-400" />
                    Quarterly Overview
                  </h3>
                  <QuarterlyChart />
                  <div className="flex items-center justify-center gap-6 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-emerald-600 to-teal-500" />
                      <span className="text-xs text-gray-400">Income</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-sm bg-gradient-to-r from-rose-600 to-red-500" />
                      <span className="text-xs text-gray-400">Expenses</span>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="mb-12">
              <h2 className="text-xs font-semibold tracking-[0.3em] uppercase text-gray-400 mb-6 text-center">
                Recent Transactions
              </h2>
              <GlassCard className="p-6" hover={false}>
                <div className="divide-y divide-white/5">
                  {recentTransactions.map((transaction) => (
                    <button
                      key={transaction.id}
                      onClick={() => setSelectedTransaction(transaction)}
                      className="w-full text-left flex items-center gap-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div 
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          transaction.type === 'income' 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {transaction.type === 'income' ? (
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
                          </svg>
                        ) : (
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{transaction.title}</p>
                        <p className="text-xs text-gray-500">{formatFullDate(transaction.date)}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className={`text-sm font-semibold ${transaction.type === 'income' ? 'text-green-400' : 'text-red-400'}`}>
                          {transaction.type === 'income' ? '+' : ''}{formatCurrency(Math.abs(transaction.amount))}
                        </p>
                        {transaction.files > 0 && (
                          <p className="text-xs text-gray-500 mt-1">{transaction.files} file{transaction.files !== 1 ? 's' : ''}</p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
                <button 
                  onClick={() => setActiveTab('transactions')}
                  className="w-full mt-4 py-3 text-sm text-gray-400 hover:text-white transition-colors border-t border-white/5"
                >
                  View All Transactions →
                </button>
              </GlassCard>
            </div>
          </>
        ) : (
          <>
            {/* Filters */}
            <GlassCard className="p-6 mb-6" hover={false}>
              <div className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                    strokeWidth={2}
                    aria-hidden
                  />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.04] py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-sky-400/35 focus:bg-white/[0.06]"
                  />
                </div>

                {/* Filter Row */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {/* Type Filter */}
                  <select
                    value={typeFilter}
                    onChange={e => setTypeFilter(e.target.value as FilterType)}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value="all">All Types</option>
                    {activeTab === 'transactions' && (
                      <>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                      </>
                    )}
                    {activeTab === 'proposals' && <option value="proposal">Proposals</option>}
                  </select>

                  {/* Status Filter */}
                  <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value as StatusFilter)}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                  >
                    <option value="all">All Status</option>
                    <option value="approved">Approved</option>
                    <option value="pending">Pending</option>
                    <option value="rejected">Rejected</option>
                  </select>

                  {/* Category Filter */}
                  <select
                    value={categoryFilter}
                    onChange={e => setCategoryFilter(e.target.value)}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 col-span-2 md:col-span-1"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'All Categories' : cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Clear Filters */}
                {(typeFilter !== 'all' || statusFilter !== 'all' || categoryFilter !== 'all' || searchQuery) && (
                  <button
                    onClick={() => {
                      setTypeFilter('all');
                      setStatusFilter('all');
                      setCategoryFilter('all');
                      setSearchQuery('');
                    }}
                    className="w-full py-2 text-xs text-gray-400 hover:text-white transition-colors"
                  >
                    Clear all filters
                  </button>
                )}
              </div>
            </GlassCard>

            {/* Transaction List */}
            <div className="mb-12">
              {filteredTransactions.length === 0 ? (
                <GlassCard className="p-10 text-center" hover={false}>
                  <FileText className="mx-auto h-12 w-12 text-white/20" strokeWidth={1.6} aria-hidden />
                  <p className="mt-4 text-sm font-semibold text-white">No results</p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Try changing filters or clearing your search.
                  </p>
                  {(typeFilter !== 'all' || statusFilter !== 'all' || categoryFilter !== 'all' || searchQuery) && (
                    <button
                      onClick={() => {
                        setTypeFilter('all');
                        setStatusFilter('all');
                        setCategoryFilter('all');
                        setSearchQuery('');
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/[0.07] hover:text-white transition-colors"
                      type="button"
                    >
                      Clear filters
                    </button>
                  )}
                </GlassCard>
              ) : (
                <GlassCard className="overflow-hidden p-0" hover={false}>
                  <div className="relative overflow-x-auto">
                    <div className="min-w-[820px]">
                      <div className="sticky top-0 z-10 border-b border-white/10 bg-[#0a0a0f]/75 backdrop-blur-md">
                        <div className="grid grid-cols-[10rem_1.6fr_1fr_0.7fr_0.7fr] gap-3 px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/45">
                          <div>Date</div>
                          <div>Title</div>
                          <div>Category</div>
                          <div>Status</div>
                          <div className="text-right">Amount</div>
                        </div>
                      </div>

                      <div className="divide-y divide-white/10">
                        {filteredTransactions.map((transaction) => {
                          const styles = typeStyles(transaction.type);
                          return (
                            <button
                              key={transaction.id}
                              onClick={() => setSelectedTransaction(transaction)}
                              className="grid w-full grid-cols-[10rem_1.6fr_1fr_0.7fr_0.7fr] items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.04]"
                              type="button"
                            >
                              <div className="text-sm font-medium text-white/75">
                                {formatFullDate(transaction.date)}
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="truncate text-sm font-semibold text-white">
                                    {transaction.title}
                                  </span>
                                  <span
                                    className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${styles.chip}`}
                                  >
                                    {transaction.type}
                                  </span>
                                </div>
                                <p className="mt-1 line-clamp-1 text-xs text-zinc-500">
                                  {transaction.description}
                                </p>
                              </div>
                              <div className="text-sm text-white/75">{transaction.category}</div>
                              <div className="text-sm">{getStatusBadge(transaction.status)}</div>
                              <div className={`text-right text-sm font-semibold ${styles.amount}`}>
                                {transaction.type === 'income' ? '+' : ''}
                                {formatCurrency(Math.abs(transaction.amount))}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              )}
            </div>
          </>
        )}

        {/* Financial Report Download */}
        <div className="text-center mb-12">
          <GlassCard className="inline-block px-8 py-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl border border-violet-400/20 bg-violet-500/10 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-white">Detailed Financial Report</h3>
                <p className="text-sm text-gray-400">Download the complete audit report</p>
              </div>
            </div>
            <button
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
              style={{
                background: 'linear-gradient(135deg, rgba(139,92,246,0.95), rgba(217,70,239,0.85))',
                boxShadow: '0 10px 30px rgba(139, 92, 246, 0.22)',
              }}
            >
              <Download className="h-4 w-4" strokeWidth={2} aria-hidden />
              Download report
            </button>
          </GlassCard>
        </div>
      </div>

      {/* Budget Details Overlay Modal */}
      {selectedTransaction && (
        <>
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-in fade-in"
            onClick={() => setSelectedTransaction(null)}
          />
          
          <div className="fixed inset-4 md:inset-8 lg:inset-16 z-[60] glass-card rounded-2xl shadow-2xl max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-300 overflow-hidden">
            {/* Header */}
            <div className="px-6 py-5 border-b border-white/10 flex items-start justify-between flex-shrink-0">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-3 mb-3">
                  {getStatusBadge(selectedTransaction.status)}
                  <span className="text-xs text-gray-400 uppercase tracking-wide">
                    {selectedTransaction.type}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{selectedTransaction.title}</h2>
                <p className="text-2xl font-bold text-white">
                  {selectedTransaction.type === 'income' ? '+' : ''}
                  {formatCurrency(selectedTransaction.amount)}
                </p>
              </div>
              <div className="flex gap-2">
                {/* Share Button */}
                <button
                  onClick={async () => {
                    const shareData = {
                      title: selectedTransaction.title,
                      text: `${selectedTransaction.title} - ${formatCurrency(selectedTransaction.amount)}`,
                      url: window.location.href,
                    };
                    try {
                      await navigator.share(shareData);
                    } catch {
                      navigator.clipboard.writeText(
                        `${selectedTransaction.title}\n${formatCurrency(selectedTransaction.amount)}\n${selectedTransaction.description}`
                      );
                    }
                  }}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
                {/* Close Button */}
                <button
                  onClick={() => setSelectedTransaction(null)}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wide">Description</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{selectedTransaction.description}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <div className="glass-card rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2 uppercase">Category</p>
                  <p className="text-sm font-medium text-white">{selectedTransaction.category}</p>
                </div>
                <div className="glass-card rounded-xl p-4">
                  <p className="text-xs text-gray-500 mb-2 uppercase">Date</p>
                  <p className="text-sm font-medium text-white">{formatFullDate(selectedTransaction.date)}</p>
                </div>
                {selectedTransaction.completion_date && (
                  <div className="glass-card rounded-xl p-4">
                    <p className="text-xs text-gray-500 mb-2 uppercase">Completion Date</p>
                    <p className="text-sm font-medium text-white">
                      {formatFullDate(selectedTransaction.completion_date)}
                    </p>
                  </div>
                )}
                <div className="glass-card rounded-xl p-4 col-span-2 md:col-span-1">
                  <p className="text-xs text-gray-500 mb-2 uppercase">Status</p>
                  <div className="mt-1">{getStatusBadge(selectedTransaction.status)}</div>
                </div>
              </div>

              {/* Documents Section */}
              {selectedTransaction.documents && selectedTransaction.documents.length > 0 ? (
                <div>
                  <h3 className="text-sm font-semibold text-gray-300 mb-4 uppercase tracking-wide">
                    Documents ({selectedTransaction.documents.length})
                  </h3>
                  <div className="space-y-3">
                    {selectedTransaction.documents.map(doc => (
                      <button
                        key={doc.id}
                        onClick={() => setDocumentPreview(doc)}
                        className="w-full glass-card rounded-xl p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                      >
                        <div className="flex items-center gap-4 flex-1 min-w-0">
                          <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                            {doc.type === 'pdf' ? (
                              <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
                                <path fill="#fff" d="M14 2v6h6" />
                              </svg>
                            ) : doc.type === 'image' ? (
                              <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            ) : (
                              <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{doc.name}</p>
                            <p className="text-xs text-gray-500 uppercase mt-1">{doc.type}</p>
                          </div>
                        </div>
                        <svg
                          className="w-5 h-5 text-gray-500 flex-shrink-0 ml-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="glass-card rounded-xl p-8 text-center">
                  <svg
                    className="w-12 h-12 mx-auto mb-3 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm text-gray-400">No documents available</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Document Preview Modal */}
      {documentPreview && (
        <>
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] animate-in fade-in"
            onClick={() => setDocumentPreview(null)}
          />
          <div className="fixed inset-4 md:inset-16 z-[80] glass-card rounded-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h3 className="text-lg font-semibold text-white truncate">{documentPreview.name}</h3>
              <button
                onClick={() => setDocumentPreview(null)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors flex-shrink-0"
              >
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-hidden flex items-center justify-center p-4 bg-black/20">
              {documentPreview.type === 'image' ? (
                <div className="relative h-full w-full">
                  <Image
                    src={documentPreview.url}
                    alt={documentPreview.name}
                    fill
                    className="object-contain rounded-lg"
                    sizes="(max-width: 768px) 100vw, 80vw"
                    unoptimized
                  />
                </div>
              ) : (
                <div className="text-center max-w-md">
                  <svg className="w-20 h-20 mx-auto mb-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-400 mb-4">Preview not available for {documentPreview.type.toUpperCase()} files</p>
                  <a
                    href={documentPreview.url}
                    download
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white hover:scale-105 transition-transform"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download File
                  </a>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </LandingLayout>
  );
}
