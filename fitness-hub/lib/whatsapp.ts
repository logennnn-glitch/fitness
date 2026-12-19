import { PLANS, SITE, type PlanId } from "./site";

const BASE = `https://wa.me/${SITE.phoneIntl}`;

export function waLink(message: string): string {
  return `${BASE}?text=${encodeURIComponent(message)}`;
}

export const WA_GENERAL = waLink("Hi Fitness Hub! I'd like to know more about the Founding Member presale.");

export function waReserveLink(plan: PlanId, name?: string, phone?: string): string {
  const p = PLANS.find((x) => x.id === plan);
  const parts = [`Hi Fitness Hub! I'd like to reserve a Founding Member presale spot: ${p?.waLabel ?? plan}.`];
  if (name) parts.push(`Name: ${name}.`);
  if (phone) parts.push(`Phone: ${phone}.`);
  return waLink(parts.join(" "));
}
