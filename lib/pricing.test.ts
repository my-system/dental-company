import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateTreatmentEstimate, BUNDLE_DISCOUNT_CAP_IDR } from './pricing';
import { formatCompactIdrRange } from './format';
import { BRANCHES } from './data/branches';

test('single preventive visit applies no bundle discount and marks 0% installments ineligible below Rp 3jt', () => {
  const res = calculateTreatmentEstimate(
    [{ treatmentSlug: 'airflow-scaling', quantity: 1 }],
    'standard'
  );

  assert.equal(res.rawMinIdr, 550000);
  assert.equal(res.rawMaxIdr, 850000);
  assert.equal(res.bundleDiscountPct, 0);
  assert.equal(res.estMinIdr, 550000);
  assert.equal(res.estMaxIdr, 850000);
  assert.equal(res.installments[0].eligible, false);
});

test('4 porcelain veneers unlock 8% Studio Care Bundle and 3/6/12-month 0% installment tiers', () => {
  // 4 * 4.5M = 18M min, 4 * 6.5M = 26M max
  // 8% of 18M = 1.44M -> estMin = 16.56M
  // 8% of 26M = 2.08M -> estMax = 23.92M
  const res = calculateTreatmentEstimate(
    [{ treatmentSlug: 'porcelain-veneers', quantity: 4 }],
    'standard'
  );

  assert.equal(res.bundleDiscountPct, 0.08);
  assert.equal(res.bundleDiscountMinIdr, 1440000);
  assert.equal(res.bundleDiscountMaxIdr, 2080000);
  assert.equal(res.estMinIdr, 16560000);
  assert.equal(res.estMaxIdr, 23920000);
  assert.equal(res.installments[2].months, 12);
  assert.equal(res.installments[2].eligible, true);
  assert.equal(res.installments[2].monthlyMinIdr, Math.round(16560000 / 12));
});

test('bundle discount caps cleanly at Rp 3.000.000 and complex tier scales 1.15x min / 1.25x max', () => {
  const res = calculateTreatmentEstimate(
    [
      { treatmentSlug: 'porcelain-veneers', quantity: 8 },
      { treatmentSlug: 'airflow-scaling', quantity: 1 },
    ],
    'complex'
  );

  assert.equal(res.bundleDiscountMinIdr, BUNDLE_DISCOUNT_CAP_IDR);
  assert.equal(res.bundleDiscountMaxIdr, BUNDLE_DISCOUNT_CAP_IDR);
  const expectedRawMin = Math.round(4500000 * 8 * 1.15) + Math.round(550000 * 1 * 1.15);
  assert.equal(res.rawMinIdr, expectedRawMin);
  assert.equal(res.estMinIdr, expectedRawMin - BUNDLE_DISCOUNT_CAP_IDR);
});

test('formatCompactIdrRange formats millions and thousands cleanly for ID and EN', () => {
  assert.equal(formatCompactIdrRange(4500000, 6500000, 'id'), 'Rp\u00A04,5jt – 6,5jt');
  assert.equal(formatCompactIdrRange(4500000, 6500000, 'en'), 'Rp\u00A04.5M – 6.5M');
  assert.equal(formatCompactIdrRange(550000, 850000, 'id'), 'Rp\u00A0550rb – 850rb');
  assert.equal(formatCompactIdrRange(14500000, 38000000, 'id'), 'Rp\u00A014,5jt – 38jt');
});

test('all 4 studio branches define valid Greater Jakarta / BSD City coordinates', () => {
  assert.equal(BRANCHES.length, 4);
  for (const branch of BRANCHES) {
    assert.ok(branch.coordinates.lat < -6.1 && branch.coordinates.lat > -6.4);
    assert.ok(branch.coordinates.lng > 106.5 && branch.coordinates.lng < 107.0);
  }
});
