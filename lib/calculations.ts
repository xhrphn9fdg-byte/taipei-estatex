import type { Distribution, Investor, InvestorPayout, Property } from "@/lib/types";

export function calculateTokenPrice(property: Property) {
  return property.appraisedValue / property.totalTokenSupply;
}

export function calculateOwnershipPercentage(tokenBalance: number, totalTokenSupply: number) {
  return tokenBalance / totalTokenSupply;
}

export function calculatePlatformFee(grossRentalIncome: number, platformFeeRate: number) {
  return grossRentalIncome * platformFeeRate;
}

export function calculateNetDistributableIncome(
  grossRentalIncome: number,
  platformFeeRate: number
) {
  return grossRentalIncome - calculatePlatformFee(grossRentalIncome, platformFeeRate);
}

export function calculateInvestorPayout(
  netDistributableIncome: number,
  ownershipPercentage: number
) {
  return netDistributableIncome * ownershipPercentage;
}

export function calculateAnnualROI(annualRentalIncome: number, investmentAmount: number) {
  if (investmentAmount <= 0) {
    return 0;
  }

  return annualRentalIncome / investmentAmount;
}

export function buildInvestorPayouts(
  property: Property,
  distribution: Distribution,
  investors: Investor[]
): InvestorPayout[] {
  const netIncome = calculateNetDistributableIncome(
    distribution.grossRentalIncome,
    property.platformFeeRate
  );

  return investors.map((investor) => {
    const ownershipPercentage = calculateOwnershipPercentage(
      investor.tokenBalance,
      property.totalTokenSupply
    );

    return {
      investorId: investor.id,
      investorName: investor.name,
      tokenBalance: investor.tokenBalance,
      ownershipPercentage,
      payoutAmount: calculateInvestorPayout(netIncome, ownershipPercentage)
    };
  });
}
