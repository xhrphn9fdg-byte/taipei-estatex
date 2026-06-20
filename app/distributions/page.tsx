"use client";

import { useEffect, useMemo, useState } from "react";
import { property } from "@/data/property";
import { investors } from "@/data/investors";
import {
  buildInvestorPayouts,
  calculateNetDistributableIncome,
  calculatePlatformFee
} from "@/lib/calculations";
import { formatCurrency, formatPercent } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { InvestorTable } from "@/components/InvestorTable";
import { DistributionCalculator } from "@/components/DistributionCalculator";
import {
  calculateOracleGrossRent,
  createOracleSnapshot,
  defaultOracleScenarioId,
  readOracleSnapshot,
  saveOracleSnapshot,
  type OracleScenarioId,
  type OracleSnapshot
} from "@/lib/oracle";

export default function DistributionsPage() {
  const [snapshot, setSnapshot] = useState<OracleSnapshot>(() => ({
    scenarioId: defaultOracleScenarioId,
    updatedAt: ""
  }));

  useEffect(() => {
    const activeSnapshot = readOracleSnapshot() ?? createOracleSnapshot();
    saveOracleSnapshot(activeSnapshot);
    setSnapshot(activeSnapshot);
  }, []);

  const result = useMemo(() => {
    const grossRentalIncome = calculateOracleGrossRent(
      property.monthlyRent,
      snapshot.scenarioId
    );
    const platformFee = calculatePlatformFee(grossRentalIncome, property.platformFeeRate);
    const netIncome = calculateNetDistributableIncome(
      grossRentalIncome,
      property.platformFeeRate
    );
    const payouts = buildInvestorPayouts(
      property,
      { month: "Current Oracle Snapshot", grossRentalIncome },
      investors
    );

    return { grossRentalIncome, platformFee, netIncome, payouts };
  }, [snapshot.scenarioId]);

  function handleScenarioChange(scenarioId: OracleScenarioId) {
    const nextSnapshot = createOracleSnapshot(scenarioId);
    saveOracleSnapshot(nextSnapshot);
    setSnapshot(nextSnapshot);
  }

  return (
    <main>
      <PageHeader
        eyebrow="Rental Income Distribution"
        title="Rental Income Distribution"
        description="Monthly rental income is allocated by ESTX token balance after platform fees are deducted."
      />

      <section className="page-shell space-y-8 py-10">
        <div className="grid gap-4 md:grid-cols-3">
          <Summary label="Gross rental income" value={formatCurrency(result.grossRentalIncome)} />
          <Summary label={`Platform fee (${formatPercent(property.platformFeeRate, 0)})`} value={formatCurrency(result.platformFee)} />
          <Summary label="Net distributable income" value={formatCurrency(result.netIncome)} highlight />
        </div>

        <InvestorTable payouts={result.payouts} />
        <DistributionCalculator
          property={property}
          snapshot={snapshot}
          onScenarioChange={handleScenarioChange}
        />
      </section>
    </main>
  );
}

function Summary({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <article className={`rounded-lg border p-5 shadow-sm ${highlight ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>
      <p className={`text-sm font-bold ${highlight ? "text-mint" : "text-muted"}`}>{label}</p>
      <p className="mt-2 text-2xl font-black">{value}</p>
    </article>
  );
}
