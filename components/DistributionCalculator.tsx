"use client";

import { useMemo, useState } from "react";
import { Calculator, CircleCheck, Radio } from "lucide-react";
import type { Property } from "@/lib/types";
import {
  calculateNetDistributableIncome,
  calculateOwnershipPercentage,
  calculatePlatformFee,
  calculateInvestorPayout
} from "@/lib/calculations";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import {
  calculateOracleGrossRent,
  getOracleScenario,
  oracleScenarios,
  type OracleSnapshot
} from "@/lib/oracle";

type DistributionCalculatorProps = {
  property: Property;
  snapshot: OracleSnapshot;
  onScenarioChange: (scenarioId: OracleSnapshot["scenarioId"]) => void;
};

export function DistributionCalculator({
  property,
  snapshot,
  onScenarioChange
}: DistributionCalculatorProps) {
  const [tokenBalance, setTokenBalance] = useState(10_000);
  const scenario = getOracleScenario(snapshot.scenarioId);
  const grossRent = calculateOracleGrossRent(property.monthlyRent, snapshot.scenarioId);

  const result = useMemo(() => {
    const validBalance = Math.min(
      property.totalTokenSupply,
      Math.max(0, Number.isFinite(tokenBalance) ? tokenBalance : 0)
    );
    const ownership = calculateOwnershipPercentage(validBalance, property.totalTokenSupply);
    const platformFee = calculatePlatformFee(grossRent, property.platformFeeRate);
    const netIncome = calculateNetDistributableIncome(grossRent, property.platformFeeRate);
    const payout = calculateInvestorPayout(netIncome, ownership);

    return { ownership, platformFee, netIncome, payout };
  }, [grossRent, property.platformFeeRate, property.totalTokenSupply, tokenBalance]);

  return (
    <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-md bg-mint text-harbor">
          <Calculator size={20} aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-black text-ink">Distribution Calculator</h2>
          <p className="text-sm text-muted">Select an oracle scenario and enter a token balance to preview the payout.</p>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-line bg-cloud p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Radio size={18} className="text-harbor" aria-hidden="true" />
              <h3 className="font-black text-ink">Simulated Oracle</h3>
            </div>
            <p className="mt-1 text-sm text-muted">
              Scenario inputs represent property operations data for this course POC.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-md bg-mint px-3 py-2 text-sm font-black text-harbor">
            <CircleCheck size={16} aria-hidden="true" />
            Simulation Active
          </span>
        </div>

        <div className="mt-5 grid gap-2 md:grid-cols-3" aria-label="Oracle scenario">
          {oracleScenarios.map((option) => {
            const selected = option.id === snapshot.scenarioId;

            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onScenarioChange(option.id)}
                className={`rounded-md border px-4 py-3 text-left transition ${
                  selected
                    ? "border-harbor bg-white text-ink shadow-sm"
                    : "border-line bg-transparent text-muted hover:border-harbor hover:text-ink"
                }`}
              >
                <span className="block text-sm font-black">{option.label}</span>
                <span className="mt-1 block text-xs font-semibold">
                  {formatPercent(option.occupancyRate, 0)} occupancy · {formatPercent(option.marketAdjustment, 0)} market
                </span>
              </button>
            );
          })}
        </div>

        <dl className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-5">
          <OracleDetail label="Data Source" value="Simulated Property Manager Feed" />
          <OracleDetail label="Occupancy Rate" value={formatPercent(scenario.occupancyRate, 0)} />
          <OracleDetail label="Market Adjustment" value={formatPercent(scenario.marketAdjustment, 0)} />
          <OracleDetail
            label="Last Updated"
            value={
              snapshot.updatedAt
                ? new Date(snapshot.updatedAt).toLocaleString("en-TW", {
                    dateStyle: "medium",
                    timeStyle: "short"
                  })
                : "Loading snapshot"
            }
          />
          <OracleDetail label="Oracle Status" value="Simulation Active" />
        </dl>

        <p className="mt-5 rounded-md border border-line bg-white px-4 py-3 text-xs font-semibold leading-5 text-muted">
          Simulated oracle data only. No external API, Chainlink feed, or on-chain data is connected.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-bold text-graphite">Investor token balance</span>
          <input
            className="mt-2 w-full rounded-md border border-line bg-cloud px-4 py-3 font-semibold outline-none focus:border-harbor focus:bg-white"
            min={0}
            max={property.totalTokenSupply}
            type="number"
            value={tokenBalance}
            onChange={(event) => setTokenBalance(Number(event.target.value))}
          />
        </label>
        <div className="rounded-md border border-line bg-cloud px-4 py-3">
          <p className="text-sm font-bold text-graphite">Base monthly rent</p>
          <p className="mt-2 text-xl font-black text-ink">{formatCurrency(property.monthlyRent)}</p>
          <p className="mt-1 text-xs font-semibold text-muted">Fixed reference rent</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <Output label="Ownership" value={formatPercent(result.ownership, 3)} />
        <Output label="Gross rent" value={formatCurrency(grossRent)} />
        <Output label="Platform fee" value={formatCurrency(result.platformFee)} />
        <Output label="Net income" value={formatCurrency(result.netIncome)} />
        <Output label="Investor payout" value={formatCurrency(result.payout)} highlight />
      </div>

      <p className="mt-5 rounded-md bg-cloud p-4 text-sm font-medium leading-6 text-muted">
        Formula: payout = (gross rental income - platform fee) x investor ownership percentage.
      </p>
    </section>
  );
}

function OracleDetail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-[0.12em] text-muted">{label}</dt>
      <dd className="mt-1 text-sm font-black text-ink">{value}</dd>
    </div>
  );
}

function Output({
  label,
  value,
  highlight = false
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className={`rounded-md p-4 ${highlight ? "bg-ink text-white" : "bg-cloud text-ink"}`}>
      <p className={`text-xs font-bold uppercase tracking-[0.14em] ${highlight ? "text-mint" : "text-muted"}`}>
        {label}
      </p>
      <p className="mt-2 text-lg font-black">{value}</p>
    </div>
  );
}
