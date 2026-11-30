import { getTreatmentOrDefault } from './data/treatments';
import { TreatmentSlug } from './schemas';

export type ComplexityTier = 'standard' | 'complex';

export interface EstimatorLineItem {
  treatmentSlug: TreatmentSlug;
  quantity: number;
}

export interface InstallmentOption {
  months: 3 | 6 | 12;
  minThresholdIdr: number;
  eligible: boolean;
  monthlyMinIdr: number;
  monthlyMaxIdr: number;
}

export interface CostEstimateResult {
  rawMinIdr: number;
  rawMaxIdr: number;
  bundleDiscountPct: number;
  bundleDiscountMinIdr: number;
  bundleDiscountMaxIdr: number;
  estMinIdr: number;
  estMaxIdr: number;
  distinctProceduresCount: number;
  totalUnits: number;
  installments: InstallmentOption[];
}

export const BUNDLE_DISCOUNT_PCT = 0.08;
export const BUNDLE_DISCOUNT_CAP_IDR = 3000000;

export function calculateTreatmentEstimate(
  items: EstimatorLineItem[],
  complexity: ComplexityTier
): CostEstimateResult {
  const validItems = items.filter((item) => item.quantity > 0);
  const minMultiplier = complexity === 'complex' ? 1.15 : 1.0;
  const maxMultiplier = complexity === 'complex' ? 1.25 : 1.0;

  let rawMinIdr = 0;
  let rawMaxIdr = 0;
  let totalUnits = 0;

  for (const item of validItems) {
    const treatment = getTreatmentOrDefault(item.treatmentSlug);
    rawMinIdr += Math.round(treatment.priceMinIdr * item.quantity * minMultiplier);
    rawMaxIdr += Math.round(treatment.priceMaxIdr * item.quantity * maxMultiplier);
    totalUnits += item.quantity;
  }

  const distinctProceduresCount = validItems.length;
  const qualifiesForBundle = distinctProceduresCount >= 2 || totalUnits >= 4;
  const bundleDiscountPct = qualifiesForBundle ? BUNDLE_DISCOUNT_PCT : 0;

  const bundleDiscountMinIdr = qualifiesForBundle
    ? Math.min(BUNDLE_DISCOUNT_CAP_IDR, Math.round(rawMinIdr * BUNDLE_DISCOUNT_PCT))
    : 0;
  const bundleDiscountMaxIdr = qualifiesForBundle
    ? Math.min(BUNDLE_DISCOUNT_CAP_IDR, Math.round(rawMaxIdr * BUNDLE_DISCOUNT_PCT))
    : 0;

  const estMinIdr = Math.max(0, rawMinIdr - bundleDiscountMinIdr);
  const estMaxIdr = Math.max(0, rawMaxIdr - bundleDiscountMaxIdr);

  const tenors: Array<{ months: 3 | 6 | 12; minThresholdIdr: number }> = [
    { months: 3, minThresholdIdr: 3000000 },
    { months: 6, minThresholdIdr: 6000000 },
    { months: 12, minThresholdIdr: 12000000 },
  ];

  const installments: InstallmentOption[] = tenors.map(({ months, minThresholdIdr }) => {
    const eligible = estMaxIdr >= minThresholdIdr;
    return {
      months,
      minThresholdIdr,
      eligible,
      monthlyMinIdr: eligible ? Math.round(estMinIdr / months) : 0,
      monthlyMaxIdr: eligible ? Math.round(estMaxIdr / months) : 0,
    };
  });

  return {
    rawMinIdr,
    rawMaxIdr,
    bundleDiscountPct,
    bundleDiscountMinIdr,
    bundleDiscountMaxIdr,
    estMinIdr,
    estMaxIdr,
    distinctProceduresCount,
    totalUnits,
    installments,
  };
}
