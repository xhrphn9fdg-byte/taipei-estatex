"use client";

import { useEffect, useMemo, useState } from "react";
import { BadgeDollarSign, BriefcaseBusiness, PieChart, TrendingUp } from "lucide-react";
import { distributions } from "@/data/distributions";
import { investors } from "@/data/investors";
import { property } from "@/data/property";
import {
  buildInvestorPayouts,
  calculateAnnualROI,
  calculateOwnershipPercentage
} from "@/lib/calculations";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import {
  calculateOracleGrossRent,
  createOracleSnapshot,
  defaultOracleScenarioId,
  getOracleScenario,
  readOracleSnapshot,
  type OracleSnapshot
} from "@/lib/oracle";

export default function PortfolioPage() {
  const demoInvestor = investors[0];
  const [snapshot, setSnapshot] = useState<OracleSnapshot>(() => ({
    scenarioId: defaultOracleScenarioId,
    updatedAt: ""
  }));

  useEffect(() => {
    setSnapshot(readOracleSnapshot() ?? createOracleSnapshot());
  }, []);

  const latestPayout = useMemo(() => {
    const grossRentalIncome = calculateOracleGrossRent(
      property.monthlyRent,
      snapshot.scenarioId
    );

    return buildInvestorPayouts(
      property,
      { month: "Current Oracle Snapshot", grossRentalIncome },
      investors
    ).find((payout) => payout.investorId === demoInvestor.id);
  }, [demoInvestor.id, snapshot.scenarioId]);
  const monthlyPayout = latestPayout?.payoutAmount ?? 0;
  const annualIncome = monthlyPayout * 12;
  const annualROI = calculateAnnualROI(annualIncome, demoInvestor.investmentAmount);
  const ownership = calculateOwnershipPercentage(
    demoInvestor.tokenBalance,
    property.totalTokenSupply
  );
  const activeScenario = getOracleScenario(snapshot.scenarioId);

  return (
    <main>
      <PageHeader
        eyebrow="Investor Portfolio"
        title="Track fractional ownership and rental cash flow"
        description="A portfolio view for ESTX balances, ownership percentage, rental income, and projected annual return."
      />

      <section className="page-shell space-y-8 py-10">
        <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-harbor">Investor Account</p>
          <h2 className="mt-2 text-3xl font-black text-ink">{demoInvestor.name}</h2>
          <p className="mt-2 text-muted">{demoInvestor.walletAddress}</p>
          <p className="mt-4 inline-flex rounded-md bg-mint px-3 py-2 text-sm font-black text-harbor">
            Oracle snapshot: {activeScenario.label}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <StatCard
            label="Token balance"
            value={`${formatNumber(demoInvestor.tokenBalance)} ESTX`}
            helper="ERC-20 style balance"
            icon={BriefcaseBusiness}
          />
          <StatCard
            label="Ownership"
            value={formatPercent(ownership, 2)}
            helper="Investor balance divided by supply"
            icon={PieChart}
          />
          <StatCard
            label="Monthly income"
            value={formatCurrency(monthlyPayout)}
            helper={`${activeScenario.label} oracle snapshot`}
            icon={BadgeDollarSign}
          />
          <StatCard
            label="Annual rental income"
            value={formatCurrency(annualIncome)}
            helper="Monthly income multiplied by 12"
            icon={BadgeDollarSign}
          />
          <StatCard
            label="Annual ROI"
            value={formatPercent(annualROI, 2)}
            helper="Annual rental income divided by investment"
            icon={TrendingUp}
          />
        </div>

        <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-harbor">
                ROI visualization
              </p>
              <h2 className="mt-2 text-2xl font-black text-ink">
                Rental return compared with initial investment
              </h2>
              <p className="mt-2 max-w-3xl leading-7 text-muted">
                This simple bar uses the formula annualROI = annualRentalIncome / investmentAmount.
              </p>
            </div>
            <div className="rounded-md bg-ink px-4 py-3 text-white">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-mint">Annual ROI</p>
              <p className="mt-1 text-2xl font-black">{formatPercent(annualROI, 2)}</p>
            </div>
          </div>

          <div className="mt-7 space-y-4">
            <RoiBar
              label="Initial investment"
              value={formatCurrency(demoInvestor.investmentAmount)}
              percent={100}
              tone="bg-graphite"
            />
            <RoiBar
              label="Annual rental income"
              value={formatCurrency(annualIncome)}
              percent={Math.min(100, annualROI * 100)}
              tone="bg-harbor"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
          <div className="border-b border-line p-5">
            <h2 className="text-xl font-black text-ink">Distribution history</h2>
            <p className="mt-2 text-sm font-medium text-muted">
              Historical mock records are not affected by the current oracle snapshot.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-cloud">
                <tr>
                  <Th>Month</Th>
                  <Th>Gross rent</Th>
                  <Th>Estimated payout</Th>
                  <Th>Status</Th>
                </tr>
              </thead>
              <tbody>
                {distributions.map((distribution) => {
                  const payout = buildInvestorPayouts(property, distribution, investors).find(
                    (item) => item.investorId === demoInvestor.id
                  );

                  return (
                    <tr key={distribution.month} className="border-t border-line">
                      <Td strong>{distribution.month}</Td>
                      <Td>{formatCurrency(distribution.grossRentalIncome)}</Td>
                      <Td strong>{formatCurrency(payout?.payoutAmount ?? 0)}</Td>
                      <Td>POC record</Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-4 text-sm font-bold text-muted">{children}</th>;
}

function Td({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <td className={`px-5 py-4 text-sm ${strong ? "font-black text-ink" : "font-medium text-muted"}`}>
      {children}
    </td>
  );
}

function RoiBar({
  label,
  value,
  percent,
  tone
}: {
  label: string;
  value: string;
  percent: number;
  tone: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-sm font-black text-ink">{label}</p>
        <p className="text-sm font-bold text-muted">{value}</p>
      </div>
      <div className="h-4 overflow-hidden rounded-md bg-cloud">
        <div
          className={`h-full rounded-md ${tone}`}
          style={{ width: `${Math.max(2, percent)}%` }}
        />
      </div>
    </div>
  );
}
