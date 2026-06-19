import type { InvestorPayout } from "@/lib/types";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";

type InvestorTableProps = {
  payouts: InvestorPayout[];
};

export function InvestorTable({ payouts }: InvestorTableProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="bg-ink text-white">
            <tr>
              <Th>Investor</Th>
              <Th>Token balance</Th>
              <Th>Ownership</Th>
              <Th>Monthly payout</Th>
            </tr>
          </thead>
          <tbody>
            {payouts.map((payout) => (
              <tr key={payout.investorId} className="border-t border-line">
                <Td strong>{payout.investorName}</Td>
                <Td>{formatNumber(payout.tokenBalance)} ESTX</Td>
                <Td>{formatPercent(payout.ownershipPercentage, 3)}</Td>
                <Td strong>{formatCurrency(payout.payoutAmount)}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th className="px-5 py-4 text-sm font-bold">{children}</th>;
}

function Td({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  return (
    <td className={`px-5 py-4 text-sm ${strong ? "font-black text-ink" : "font-medium text-muted"}`}>
      {children}
    </td>
  );
}
