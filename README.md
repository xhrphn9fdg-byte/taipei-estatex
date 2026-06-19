# Taipei EstateX

Taipei EstateX is a beginner-friendly proof-of-concept website for a Bitcoin Systems and Decentralized Finance final project.

The project demonstrates how a Taipei luxury property can be represented as fractional ERC-20 style ownership tokens, and how monthly rental income can be distributed according to token holdings.

## Course Context

Course: Bitcoin Systems and Decentralized Finance

Topic: Real World Asset tokenization, fractional ownership, and rental income distribution

This is an educational simulation only. It does not require a wallet, database, real blockchain deployment, or real investment activity.

## Featured Property

- Name: Xinyi Sky Residence
- Location: Xinyi District, Taipei
- Appraised value: NT$120,000,000
- Monthly rent: NT$300,000
- Total token supply: 1,000,000 ESTX
- Token price: NT$120
- Platform fee rate: 5%
- Token symbol: ESTX

## Features

- Professional fintech-style dashboard
- Property tokenization page
- Simulated ESTX token purchase calculator
- Rental income distribution calculator
- Investor portfolio view
- Risk & Compliance page
- Mock investor and distribution data
- Simplified Solidity example in `contracts/EstateToken.sol`

## Core Calculations

```txt
tokenPrice = appraisedPropertyValue / totalTokenSupply
ownershipPercentage = investorTokenBalance / totalTokenSupply
platformFee = grossRentalIncome x platformFeeRate
netDistributableIncome = grossRentalIncome - platformFee
investorPayout = netDistributableIncome x ownershipPercentage
annualROI = annualRentalIncome / investmentAmount
```

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Mock data only

## Project Structure

```txt
app/                    Next.js pages
components/             Reusable UI components
data/                   Mock property, investor, and distribution data
lib/                    Types, formatting helpers, and calculations
contracts/              Simplified Solidity example
public/images/          Project visual assets
```

## Setup

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```txt
http://localhost:3000
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Push this project to GitHub.
2. Go to Vercel.
3. Import the GitHub repository.
4. Keep the default Next.js settings.
5. Deploy.

Vercel should automatically use:

```txt
Build command: npm run build
Development command: npm run dev
```

## Important Disclaimer

This project is a POC for classroom demonstration. It does not provide legal, financial, tax, or investment advice. A production RWA tokenization platform would require legal review, investor verification, audited smart contracts, custody controls, and regulatory compliance.
