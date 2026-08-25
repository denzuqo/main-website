import type { NavItem } from "@/types";

/**
 * Primary navigation items, shared by the desktop nav and the mobile menu.
 * Order and anchor targets are preserved exactly from the source markup.
 */
export const NAVIGATION_ITEMS: NavItem[] = [
  { href: "#about", labelKey: "about" },
  { href: "#experience", labelKey: "journey" },
  { href: "#web3", labelKey: "web3" },
  { href: "#contact", labelKey: "contact" },
];
