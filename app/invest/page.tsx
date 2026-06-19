"use client";

import { useMemo, useState } from "react";
import { CreditCard, Landmark, Percent, Receipt, WalletCards } from "lucide-react";
import { property } from "@/data/property";
import { calculateAnnualROI, calculateOwnershipPercentage, calculateTokenPrice } from "@/lib/calculations";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";

export default function InvestPage() {
  const [investmentAmount, setInvestmentAmount] = useState(1_200_000);
  const tokenPrice = calculateTokenPrice(property);

  const result = useMemo(() => {
    const tokens = Math.floor(investmentAmount / tokenPrice);
    const ownership = calculateOwnershipPercentage(tokens, property.totalTokenSupply);
    const annualRentalIncome = property.monthlyRent * 12 * (1 - property.platformFeeRate) * ownership;
    const annualROI = calculateAnnualROI(annualRentalIncome, investmentAmount);

    return { tokens, ownership, annualRentalIncome, annualROI };
  }, [investmentAmount, tokenPrice]);

  return (
    <main>
      <PageHeader
        eyebrow="Invest"
        title="Acquire ESTX fractional ownership tokens"
        description="Enter an investment amount to estimate token allocation, ownership percentage, expected annual rental income, and annual ROI."
      />

      <section className="page-shell grid gap-6 py-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-mint text-harbor">
              <CreditCard size={20} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-black text-ink">Investment allocation</h2>
              <p className="text-sm text-muted">POC mode: mock data with simulated on-chain logic.</p>
            </div>
          </div>

          <label className="mt-6 block">
            <span className="text-sm font-bold text-graphite">Investment amount in NT dollars</span>
            <input
              className="mt-2 w-full rounded-md border border-line bg-cloud px-4 py-3 text-lg font-black outline-none focus:border-harbor focus:bg-white"
              min={0}
              step={1000}
              type="number"
              value={investmentAmount}
              onChange={(event) => setInvestmentAmount(Number(event.target.value))}
            />
          </label>

          <div className="mt-5 rounded-md bg-cloud p-4 text-sm leading-6 text-muted">
            Token price = appraised property value / total token supply ={" "}
            <strong className="text-ink">{formatCurrency(tokenPrice)}</strong>.
          </div>

          <div className="mt-5 rounded-md border border-harbor/20 bg-mint/40 p-4">
            <p className="text-sm font-black text-ink">Token allocation result</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              Investing <strong className="text-ink">{formatCurrency(investmentAmount)}</strong>{" "}
              issues <strong className="text-ink">{formatNumber(result.tokens)} ESTX</strong>,
              equal to <strong className="text-ink">{formatPercent(result.ownership, 3)}</strong>{" "}
              ownership of the tokenized property.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <ResultCard icon={WalletCards} label="ESTX received" value={`${formatNumber(result.tokens)} ESTX`} />
          <ResultCard icon={Percent} label="Ownership percentage" value={formatPercent(result.ownership, 3)} />
          <ResultCard
            icon={Landmark}
            label="Expected annual rental income"
            value={formatCurrency(result.annualRentalIncome)}
          />
          <ResultCard icon={Receipt} label="Annual ROI" value={formatPercent(result.annualROI, 2)} highlight />
        </div>
      </section>
    </main>
  );
}

function ResultCard({
  icon: Icon,
  label,
  value,
  highlight = false
}: {
  icon: typeof Receipt;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <article className={`rounded-lg border p-6 shadow-sm ${highlight ? "border-ink bg-ink text-white" : "border-line bg-white"}`}>
      <span className={`grid h-10 w-10 place-items-center rounded-md ${highlight ? "bg-mint text-ink" : "bg-mint text-harbor"}`}>
        <Icon size={20} aria-hidden="true" />
      </span>
      <p className={`mt-5 text-sm font-bold ${highlight ? "text-mint" : "text-muted"}`}>{label}</p>
      <p className="mt-2 text-2xl font-black tracking-normal">{value}</p>
    </article>
  );
}
