import { property } from "@/data/property";
import { distributions } from "@/data/distributions";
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

export default function DistributionsPage() {
  const latestDistribution = distributions[distributions.length - 1];
  const platformFee = calculatePlatformFee(
    latestDistribution.grossRentalIncome,
    property.platformFeeRate
  );
  const netIncome = calculateNetDistributableIncome(
    latestDistribution.grossRentalIncome,
    property.platformFeeRate
  );
  const payouts = buildInvestorPayouts(property, latestDistribution, investors);

  return (
    <main>
      <PageHeader
        eyebrow="Rental Income Distribution"
        title="Rental Income Distribution"
        description="Monthly rental income is allocated by ESTX token balance after platform fees are deducted."
      />

      <section className="page-shell space-y-8 py-10">
        <div className="grid gap-4 md:grid-cols-3">
          <Summary label="Gross rental income" value={formatCurrency(latestDistribution.grossRentalIncome)} />
          <Summary label={`Platform fee (${formatPercent(property.platformFeeRate, 0)})`} value={formatCurrency(platformFee)} />
          <Summary label="Net distributable income" value={formatCurrency(netIncome)} highlight />
        </div>

        <InvestorTable payouts={payouts} />
        <DistributionCalculator property={property} />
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
