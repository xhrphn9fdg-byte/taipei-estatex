export type Property = {
  id: string;
  name: string;
  location: string;
  appraisedValue: number;
  monthlyRent: number;
  totalTokenSupply: number;
  tokenSymbol: string;
  platformFeeRate: number;
  imageUrl: string;
};

export type Investor = {
  id: string;
  name: string;
  walletAddress: string;
  tokenBalance: number;
  investmentAmount: number;
};

export type Distribution = {
  month: string;
  grossRentalIncome: number;
};

export type InvestorPayout = {
  investorId: string;
  investorName: string;
  tokenBalance: number;
  ownershipPercentage: number;
  payoutAmount: number;
};
