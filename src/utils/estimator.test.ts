import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  calculateEstimate,
  convertToSqFt,
  formatINR,
  validateInquiry,
} from './estimator';

test('convertToSqFt handles sq ft, gaj, and marla accurately', () => {
  assert.equal(convertToSqFt(1800, 'sqft'), 1800);
  assert.equal(convertToSqFt(200, 'gaj'), 1800);
  assert.equal(convertToSqFt(8, 'marla'), 1800);
  assert.equal(convertToSqFt(0, 'gaj'), 0);
  assert.equal(convertToSqFt(-10, 'sqft'), 0);
});

test('calculateEstimate scales built-up area and budget with floors and tier', () => {
  const singleFloor = calculateEstimate({
    plotArea: 200,
    unit: 'gaj',
    floors: 1,
    scope: 'full_turnkey',
    tier: 'classic',
  });
  const twoFloorLuxury = calculateEstimate({
    plotArea: 200,
    unit: 'gaj',
    floors: 2,
    scope: 'full_turnkey',
    tier: 'signature',
  });

  assert.equal(singleFloor.plotSqFt, 1800);
  assert.equal(singleFloor.plotGaj, 200);
  assert.ok(twoFloorLuxury.builtUpSqFt > singleFloor.builtUpSqFt);
  assert.ok(twoFloorLuxury.minTotalINR > singleFloor.maxTotalINR);
  assert.equal(singleFloor.label, 'Projected Execution Budget');
});

test('calculateEstimate marks architectural planning as indicative fee', () => {
  const res = calculateEstimate({
    plotArea: 250,
    unit: 'gaj',
    floors: 2,
    scope: 'elevation_3d',
    tier: 'premium',
  });
  assert.equal(res.label, 'Indicative Architectural Fee');
  assert.ok(res.minTotalINR > 0 && res.maxTotalINR > res.minTotalINR);
  assert.equal(res.deliverables.length, 4);
});

test('formatINR formats rupees, lakhs, and crores cleanly', () => {
  assert.equal(formatINR(0), '₹0');
  assert.equal(formatINR(45000), '₹45,000');
  assert.equal(formatINR(250000), '₹2.50 L');
  assert.equal(formatINR(1850000), '₹18.5 L');
  assert.equal(formatINR(14500000), '₹1.45 Cr');
});

test('validateInquiry catches missing and invalid fields', () => {
  const emptyErrors = validateInquiry({
    fullName: '',
    phone: '123',
    location: '',
    service: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.location);
  assert.ok(emptyErrors.service);

  const validErrors = validateInquiry({
    fullName: 'Harpreet Gill',
    phone: '+91 98765 43210',
    location: 'Ludhiana, Punjab',
    service: 'Map Planning',
  });
  assert.deepEqual(validErrors, {});
});

test('buildWhatsAppUrl encodes phone and message correctly', () => {
  const url = buildWhatsAppUrl('Sat Sri Akal, need 200 Gaj house map.');
  assert.ok(url.startsWith('https://wa.me/918837730862?text='));
  assert.ok(url.includes('200%20Gaj'));
});
