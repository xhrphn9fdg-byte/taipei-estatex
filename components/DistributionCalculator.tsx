"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import type { Property } from "@/lib/types";
import {
  calculateNetDistributableIncome,
  calculateOwnershipPercentage,
  calculatePlatformFee,
  calculateInvestorPayout
} from "@/lib/calculations";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";

type DistributionCalculatorProps = {
  property: Property;
};

export function DistributionCalculator({ property }: DistributionCalculatorProps) {
  const [tokenBalance, setTokenBalance] = useState(10_000);
  const [monthlyRent, setMonthlyRent] = useState(property.monthlyRent);

  const result = useMemo(() => {
    const ownership = calculateOwnershipPercentage(tokenBalance, property.totalTokenSupply);
    const platformFee = calculatePlatformFee(monthlyRent, property.platformFeeRate);
    const netIncome = calculateNetDistributableIncome(monthlyRent, property.platformFeeRate);
    const payout = calculateInvestorPayout(netIncome, ownership);

    return { ownership, platformFee, netIncome, payout };
  }, [monthlyRent, property.platformFeeRate, property.totalTokenSupply, tokenBalance]);

  return (
    <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-md bg-mint text-harbor">
          <Calculator size={20} aria-hidden="true" />
        </span>
        <div>
          <h2 className="text-xl font-black text-ink">Distribution Calculator</h2>
          <p className="text-sm text-muted">Adjust token balance and rent to preview payout logic.</p>
        </div>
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
        <label className="block">
          <span className="text-sm font-bold text-graphite">Gross monthly rental income</span>
          <input
            className="mt-2 w-full rounded-md border border-line bg-cloud px-4 py-3 font-semibold outline-none focus:border-harbor focus:bg-white"
            min={0}
            type="number"
            value={monthlyRent}
            onChange={(event) => setMonthlyRent(Number(event.target.value))}
          />
        </label>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <Output label="Ownership" value={formatPercent(result.ownership, 3)} />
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
