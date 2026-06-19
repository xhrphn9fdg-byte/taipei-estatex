import { property } from "@/data/property";
import { PropertyCard } from "@/components/PropertyCard";
import { PageHeader } from "@/components/PageHeader";
import { TokenizationSummary } from "@/components/TokenizationSummary";
import { calculateTokenPrice } from "@/lib/calculations";
import { formatCurrency, formatPercent } from "@/lib/format";

export default function PropertyPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Property Tokenization"
        title="ERC-20 style ownership for a Taipei luxury residence"
        description="Xinyi Sky Residence is structured as a tokenized real world asset with fixed supply, transparent pricing, and fractional ownership accounting."
      />

      <section className="page-shell grid gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr]">
        <PropertyCard property={property} />

        <div className="space-y-5">
          <TokenizationSummary property={property} />
          <div className="rounded-lg border border-line bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-black text-ink">Token economics</h2>
            <div className="mt-5 space-y-4 text-sm leading-7 text-muted">
              <p>
                The appraised value is divided by the total token supply to get a fixed
                token price of <strong className="text-ink">{formatCurrency(calculateTokenPrice(property))}</strong>.
              </p>
              <p>
                Each <strong className="text-ink">{property.tokenSymbol}</strong> token represents
                a tiny claim on rental cash flow. A holder with 10,000 ESTX owns{" "}
                <strong className="text-ink">{formatPercent(10_000 / property.totalTokenSupply, 2)}</strong>{" "}
                of the tokenized asset.
              </p>
              <p>
                Course POC note: this screen uses mock data and simulated on-chain logic to
                demonstrate the workflow without requiring live blockchain deployment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
