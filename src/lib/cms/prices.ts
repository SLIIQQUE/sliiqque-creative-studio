import type { PriceToken } from "./types";

/** The site publishes no prices, so every price token in a post reads as a quote invitation. */
export function resolvePrice(_token: PriceToken): string {
  return "a quote written to your brief";
}

export const PRICE_TOKEN_LABELS: Record<PriceToken, string> = {
  "ai-commercial-from": "AI commercial, starting price",
  "starter-retainer": "Starter retainer",
  "growth-retainer": "Growth retainer",
  "scale-retainer": "Scale retainer",
  "brand-launch": "Brand launch campaign",
  "photo-pack": "Product photo pack",
  "digital-human": "Custom digital human",
};
