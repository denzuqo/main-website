import type { Web3YearGroup } from "@/types";

/**
 * Web3 ecosystem participation, grouped by year exactly as laid out in the
 * source markup (including which cards span the full grid width).
 */
export const WEB3_TIMELINE: Web3YearGroup[] = [
  {
    year: "2022",
    projects: [
      { id: "haqq", name: "HAQQ", tags: ["testnet", "validator"] },
      { id: "aptos", name: "Aptos", tags: ["validator"] },
    ],
  },
  {
    year: "2023",
    projects: [
      { id: "sui", name: "Sui", tags: ["validator", "communityAccessSale"] },
      {
        id: "overProtocol",
        name: "Over Protocol",
        tags: ["testnet", "node", "homeStaking"],
      },
    ],
  },
  {
    year: "2024",
    projects: [
      { id: "blast", name: "Blast", tags: ["earlyAccess"] },
      { id: "nillion", name: "Nillion", tags: ["testnet", "communityRound"] },
      {
        id: "eigenlayer",
        name: "EigenLayer",
        tags: ["goerliTestnet", "restaking", "operator", "stakedrop"],
      },
      { id: "supra", name: "Supra", tags: ["testnet", "learnToEarn"] },
      { id: "plume", name: "Plume", tags: ["testnet"], fullWidth: true },
    ],
  },
  {
    year: "2025",
    projects: [
      {
        id: "octra",
        name: "Octra",
        tags: ["testnet", "faucetIncentive", "publicSale"],
        fullWidth: true,
      },
    ],
  },
  {
    year: "2026",
    projects: [
      { id: "orbinum", name: "Orbinum Network", tags: ["testnet"], fullWidth: true },
    ],
  },
];
