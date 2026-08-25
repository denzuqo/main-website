/**
 * Shared, reusable types for the Denzuqo portfolio.
 * Translation-shaped types live next to the translation data itself
 * (src/data/translations.ts) and are derived with `typeof`, so they are
 * not duplicated here.
 */

export type Language = "en" | "id";

export interface NavItem {
  /** Anchor target on the single page, e.g. "#about" */
  href: string;
  /** Key into translations.<lang>.nav */
  labelKey: "about" | "journey" | "web3" | "contact";
}

export interface JourneyItem {
  year: string;
  /** Key into translations.<lang>.journey, e.g. "item1" */
  itemKey: "item1" | "item2" | "item3" | "item4" | "item5";
}

export type Web3ProjectId =
  | "haqq"
  | "aptos"
  | "sui"
  | "overProtocol"
  | "blast"
  | "nillion"
  | "eigenlayer"
  | "supra"
  | "plume"
  | "octra"
  | "orbinum";

export type Web3TagId =
  | "testnet"
  | "validator"
  | "communityAccessSale"
  | "node"
  | "homeStaking"
  | "earlyAccess"
  | "communityRound"
  | "goerliTestnet"
  | "restaking"
  | "operator"
  | "stakedrop"
  | "learnToEarn"
  | "faucetIncentive"
  | "publicSale";

export interface Web3Project {
  id: Web3ProjectId;
  /** Display name — not translated in the source (proper nouns). */
  name: string;
  tags: Web3TagId[];
  /** Whether the card spans both grid columns on sm+ breakpoints. */
  fullWidth?: boolean;
}

export interface Web3YearGroup {
  year: string;
  projects: Web3Project[];
}

export type ExpertiseIconId = "branch" | "server" | "layers" | "clock";

export interface ExpertiseItem {
  /** Key into translations.<lang>.expertise, e.g. "card1" */
  itemKey: "card1" | "card2" | "card3" | "card4";
  icon: ExpertiseIconId;
}

export type MarqueeKey =
  | "software"
  | "openSource"
  | "linux"
  | "infrastructure"
  | "web3"
  | "systems";

export interface SocialLink {
  label: string;
  href: string;
  external: boolean;
}
