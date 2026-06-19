import {
  AlertTriangle,
  Banknote,
  DatabaseZap,
  FileCheck2,
  Home,
  LockKeyhole,
  PlugZap,
  Scale
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

const items = [
  {
    icon: FileCheck2,
    title: "KYC/AML",
    text: "A production platform would need identity verification, sanctions screening, anti-money laundering checks, and investor eligibility rules."
  },
  {
    icon: DatabaseZap,
    title: "Oracle risk",
    text: "Rental income, property valuation, occupancy, and fee data would need trustworthy off-chain sources before being used on-chain."
  },
  {
    icon: LockKeyhole,
    title: "Smart contract risk",
    text: "Real deployments require audits, safe upgrade controls, treasury protection, and careful handling of payout logic."
  },
  {
    icon: Home,
    title: "Real estate custody risk",
    text: "Token holders need clear legal rights to the underlying property, rental bank account, property manager, and asset custodian."
  },
  {
    icon: Scale,
    title: "Legal uncertainty",
    text: "Fractionalized real estate tokens may be treated as securities or regulated investment products depending on jurisdiction."
  },
  {
    icon: Banknote,
    title: "Reserve verification",
    text: "Investors need transparent proof that rent was collected, fees were deducted correctly, and reserves match reported balances."
  }
];

const futureIntegrations = [
  "MetaMask wallet connection",
  "ERC-20 ESTX token contract deployment",
  "Rental distribution smart contract",
  "Oracle-based property valuation and rental data",
  "KYC/AML whitelist before token transfers",
  "On-chain payout history"
];

export default function RiskCompliancePage() {
  return (
    <main>
      <PageHeader
        eyebrow="Risk & Compliance"
        title="A realistic RWA platform needs more than token math"
        description="A production real estate tokenization platform would need legal review, investor protection, audited contracts, and operational controls."
      />

      <section className="page-shell py-10">
        <div className="grid gap-5 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.title} className="rounded-lg border border-line bg-white p-6 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-md bg-mint text-harbor">
                <item.icon size={22} aria-hidden="true" />
              </span>
              <h2 className="mt-5 text-xl font-black text-ink">{item.title}</h2>
              <p className="mt-3 leading-7 text-muted">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-gold/45 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-black text-ink">POC disclaimer</h2>
          <p className="mt-3 max-w-4xl leading-8 text-muted">
            This course POC focuses on demonstrating the core product workflow. In a production
            environment, Taipei EstateX would require licensed partners, audited smart contracts,
            legal review, custody verification, banking integration, and investor protection
            procedures.
          </p>
          <div className="mt-5 flex items-start gap-3 rounded-md bg-cloud p-4 text-sm leading-6 text-muted">
            <AlertTriangle className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden="true" />
            <p>
              For a real product, these controls would need legal counsel, audited smart contracts,
              banking partners, property management records, and investor protection procedures.
            </p>
          </div>
        </div>

        <div className="mt-8 rounded-lg border border-line bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-mint text-harbor">
              <PlugZap size={22} aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-2xl font-black text-ink">Future On-Chain Integration</h2>
              <p className="mt-3 max-w-4xl leading-8 text-muted">
                The current course POC uses mock data and simulated on-chain logic to present
                the product workflow. A production version could extend this concept with
                regulated wallet access, deployed contracts, trusted data feeds, and transparent
                on-chain records.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {futureIntegrations.map((item) => (
              <div key={item} className="rounded-md bg-cloud p-4 text-sm font-bold text-graphite">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
