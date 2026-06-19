import Image from "next/image";
import { MapPin } from "lucide-react";
import type { Property } from "@/lib/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { calculateTokenPrice } from "@/lib/calculations";

type PropertyCardProps = {
  property: Property;
};

export function PropertyCard({ property }: PropertyCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-line bg-white shadow-soft">
      <div className="relative h-72">
        <Image
          src={property.imageUrl}
          alt={`${property.name} concept image`}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/8 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <p className="flex items-center gap-2 text-sm font-semibold">
            <MapPin size={16} aria-hidden="true" />
            {property.location}
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-normal">{property.name}</h2>
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <Metric label="Appraised value" value={formatCurrency(property.appraisedValue)} />
        <Metric label="Monthly rent" value={formatCurrency(property.monthlyRent)} />
        <Metric label="Token supply" value={`${formatNumber(property.totalTokenSupply)} ${property.tokenSymbol}`} />
        <Metric label="Token price" value={formatCurrency(calculateTokenPrice(property))} />
        <Metric label="Platform fee" value={formatPercent(property.platformFeeRate, 0)} />
        <Metric label="Asset type" value="Luxury residential RWA" />
      </div>
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-cloud p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
      <p className="mt-2 text-lg font-black text-ink">{value}</p>
    </div>
  );
}
