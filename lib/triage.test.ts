import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateSymptomTriage } from './triage';

test('triage routes chipped/gaps aesthetic concern to porcelain veneers first', () => {
  const result = evaluateSymptomTriage({
    archZone: 'front-aesthetic',
    concern: 'chipped-gaps',
    painLevel: 1,
    hasSwellingOrTrauma: false,
    goal: 'aesthetic',
  });

  assert.equal(result.isEmergency, false);
  assert.equal(result.rankedTreatments.length, 2);
  assert.equal(result.rankedTreatments[0].treatmentSlug, 'porcelain-veneers');
  assert.ok(result.rankedTreatments[0].matchScore >= 85);
});

test('triage activates emergency override when painLevel >= 4 and prioritizes acute care', () => {
  const result = evaluateSymptomTriage({
    archZone: 'molars-chewing',
    concern: 'toothache',
    painLevel: 5,
    hasSwellingOrTrauma: false,
    goal: 'relief',
  });

  assert.equal(result.isEmergency, true);
  assert.ok(result.urgencyBannerId);
  assert.equal(result.rankedTreatments[0].treatmentSlug, 'root-canal');
  assert.equal(result.rankedTreatments[0].matchScore, 98);
});

test('triage activates emergency override on swelling even with cosmetic concern selected', () => {
  const result = evaluateSymptomTriage({
    archZone: 'jaw-bite',
    concern: 'wisdom-pain',
    painLevel: 2,
    hasSwellingOrTrauma: true,
    goal: 'relief',
  });

  assert.equal(result.isEmergency, true);
  assert.equal(result.rankedTreatments[0].treatmentSlug, 'wisdom-tooth-surgery');
  assert.equal(result.rankedTreatments[0].matchScore, 98);
});

test('triage routes kids checkup cleanly to pediatric dentistry', () => {
  const result = evaluateSymptomTriage({
    archZone: 'pediatric',
    concern: 'kids-checkup',
    painLevel: 1,
    hasSwellingOrTrauma: false,
    goal: 'pediatric',
  });

  assert.equal(result.isEmergency, false);
  assert.equal(result.rankedTreatments[0].treatmentSlug, 'pediatric-dentistry');
  assert.equal(result.rankedTreatments[0].matchedDoctorSlug, 'drg-clarissa-putri');
});
