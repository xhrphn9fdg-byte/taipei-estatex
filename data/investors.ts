import type { Investor } from "@/lib/types";

export const investors: Investor[] = [
  {
    id: "inv-001",
    name: "Sample Investor Account",
    walletAddress: "0xA18E...91F2",
    tokenBalance: 10_000,
    investmentAmount: 1_200_000
  },
  {
    id: "inv-002",
    name: "Taipei Fintech Club",
    walletAddress: "0x771B...04CC",
    tokenBalance: 40_000,
    investmentAmount: 4_800_000
  },
  {
    id: "inv-003",
    name: "Global RWA Fund",
    walletAddress: "0x42C9...88D1",
    tokenBalance: 125_000,
    investmentAmount: 15_000_000
  },
  {
    id: "inv-004",
    name: "University DAO Lab",
    walletAddress: "0x19EA...7B21",
    tokenBalance: 5_000,
    investmentAmount: 600_000
  }
];
