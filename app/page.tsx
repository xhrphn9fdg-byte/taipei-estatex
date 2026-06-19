import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Coins,
  FileText,
  LineChart,
  PieChart,
  ReceiptText,
  ShieldCheck,
  TrendingUp
} from "lucide-react";
import { property } from "@/data/property";
import { distributions } from "@/data/distributions";
import { investors } from "@/data/investors";
import {
  buildInvestorPayouts,
  calculateNetDistributableIncome,
  calculateTokenPrice
} from "@/lib/calculations";
import { formatCurrency, formatNumber } from "@/lib/format";
import { StatCard } from "@/components/StatCard";

export default function HomePage() {
  const latestDistribution = distributions[distributions.length - 1];
  const netMonthlyIncome = calculateNetDistributableIncome(
    latestDistribution.grossRentalIncome,
    property.platformFeeRate
  );
  const payouts = buildInvestorPayouts(property, latestDistribution, investors);
  const totalDemoPayout = payouts.reduce((sum, payout) => sum + payout.payoutAmount, 0);

  return (
    <main>
      <section className="relative overflow-hidden bg-ink text-white">
        <Image
          src={property.imageUrl}
          alt={`${property.name} concept image`}
          fill
          priority
          className="object-cover opacity-44"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/82 to-ink/36" />
        <div className="page-shell relative grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-mint">
              Bitcoin Systems and DeFi Final Project
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-black tracking-normal md:text-6xl">
              Taipei EstateX
            </h1>
            <p className="mt-5 max-w-2xl text-xl leading-8 text-white/82">
              Real estate fractional ownership, rental income distribution, and ROI tracking
              through RWA tokenization.
            </p>
            <p className="mt-3 text-sm font-semibold text-mint">
              Course Final Project POC · Mock data and simulated on-chain logic
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/property"
                className="inline-flex items-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-black text-ink transition hover:bg-white"
              >
                Start Tokenization <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link
                href="/distributions"
                className="inline-flex items-center gap-2 rounded-md border border-white/35 px-5 py-3 text-sm font-black text-white transition hover:bg-white/12"
              >
                View Rental Distribution
              </Link>
            </div>
          </div>

          <div className="rounded-lg border border-white/18 bg-white/12 p-6 backdrop-blur">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-mint">Featured RWA</p>
            <h2 className="mt-3 text-3xl font-black">{property.name}</h2>
            <p className="mt-2 text-white/72">{property.location}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <HeroMetric label="Property value" value={formatCurrency(property.appraisedValue)} />
              <HeroMetric label="Token price" value={formatCurrency(calculateTokenPrice(property))} />
              <HeroMetric label="Token supply" value={`${formatNumber(property.totalTokenSupply)} ESTX`} />
              <HeroMetric label="Net monthly rent" value={formatCurrency(netMonthlyIncome)} />
            </div>
          </div>
        </div>
      </section>

      <section className="page-shell py-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Tokenized asset"
            value={property.name}
            helper={property.location}
            icon={Building2}
          />
          <StatCard
            label="Sample token holders"
            value={String(investors.length)}
            helper="Preloaded token holders"
            icon={Coins}
          />
          <StatCard
            label="Monthly rental payout"
            value={formatCurrency(totalDemoPayout)}
            helper="Paid to listed sample holders"
            icon={Banknote}
          />
          <StatCard
            label="Compliance mode"
            value="POC"
            helper="POC mode: mock data with simulated on-chain logic."
            icon={ShieldCheck}
          />
        </div>
      </section>

      <section className="page-shell pb-14">
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="section-title">How the POC works</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              This project demonstrates the core workflow of real estate RWA tokenization,
              from token issuance to rental income distribution and investor ROI tracking.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Step number="01" title="Tokenize" text="Split NT$120M property value into 1,000,000 ESTX tokens." />
            <Step number="02" title="Hold" text="Investors receive ESTX balances representing fractional ownership." />
            <Step number="03" title="Distribute" text="Rental income is allocated automatically by token balance." />
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="page-shell">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-harbor">
              Course final presentation
            </p>
            <h2 className="section-title mt-3">Final Project Requirements Coverage</h2>
            <p className="mt-4 text-lg leading-8 text-muted">
              Each required DeFi/RWA concept is represented as a clear product workflow using
              course POC data, transparent formulas, and beginner-friendly page flows.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <CoverageCard
              icon={Building2}
              title="Real estate RWA tokenization"
              text="Xinyi Sky Residence is modeled as a real world asset with appraised value, rent, and token supply."
            />
            <CoverageCard
              icon={Coins}
              title="ERC-20 style fractional ownership"
              text="ESTX balances represent proportional ownership, calculated from token balance divided by total supply."
            />
            <CoverageCard
              icon={ReceiptText}
              title="Token issuance workflow"
              text="The Invest page converts NT dollar investment amount into ESTX tokens at the calculated token price."
            />
            <CoverageCard
              icon={Banknote}
              title="Rental income distribution"
              text="The Distribution page deducts platform fees and allocates net rent by token balance."
            />
            <CoverageCard
              icon={TrendingUp}
              title="ROI visualization"
              text="The Portfolio page shows monthly income, annual income, annual ROI, and a simple visual ROI bar."
            />
            <CoverageCard
              icon={FileText}
              title="Risk and compliance discussion"
              text="The Risk & Compliance page covers KYC/AML, oracle, smart contract, custody, legal, and reserve risks."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-white/12 p-4">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/60">{label}</p>
      <p className="mt-2 text-xl font-black text-white">{value}</p>
    </div>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <LineChart className="text-harbor" size={24} aria-hidden="true" />
      <p className="mt-5 text-sm font-black text-gold">{number}</p>
      <h3 className="mt-1 text-xl font-black text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
    </article>
  );
}

function CoverageCard({
  icon: Icon,
  title,
  text
}: {
  icon: typeof BadgeCheck;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-lg border border-line bg-cloud p-5">
      <div className="flex items-start gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-ink text-white">
          <Icon size={21} aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-black text-ink">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
        </div>
      </div>
    </article>
  );
}
