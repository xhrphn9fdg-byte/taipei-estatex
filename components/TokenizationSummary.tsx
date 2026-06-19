import { Coins, Landmark, Percent, ReceiptText } from "lucide-react";
import type { Property } from "@/lib/types";
import { calculateTokenPrice } from "@/lib/calculations";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { StatCard } from "@/components/StatCard";

type TokenizationSummaryProps = {
  property: Property;
};

export function TokenizationSummary({ property }: TokenizationSummaryProps) {
  const tokenPrice = calculateTokenPrice(property);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        label="Appraised property value"
        value={formatCurrency(property.appraisedValue)}
        helper="Reference appraisal value"
        icon={Landmark}
      />
      <StatCard
        label="Total token supply"
        value={`${formatNumber(property.totalTokenSupply)} ${property.tokenSymbol}`}
        helper="ERC-20 style fractional ownership"
        icon={Coins}
      />
      <StatCard
        label="Token price"
        value={formatCurrency(tokenPrice)}
        helper="Property value divided by token supply"
        icon={ReceiptText}
      />
      <StatCard
        label="Platform fee"
        value={formatPercent(property.platformFeeRate, 0)}
        helper="Deducted before income distribution"
        icon={Percent}
      />
    </div>
  );
}
