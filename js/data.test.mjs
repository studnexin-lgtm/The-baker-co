import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SIGNATURE_PASTRIES,
  filterPastries,
  formatINR,
  calculateOrderTotals,
  getOpenStatus,
  validateNewsletterForm,
  validateOrderForm,
  buildWhatsAppOrderMessage,
  generateOrderReference,
} from './data.js';

test('filterPastries returns all items for "all" and filters by category accurately', () => {
  const all = filterPastries(SIGNATURE_PASTRIES, 'all');
  assert.equal(all.length, SIGNATURE_PASTRIES.length);

  const slices = filterPastries(SIGNATURE_PASTRIES, 'signature-slices');
  assert.ok(slices.length >= 2);
  assert.ok(slices.every((item) => item.category === 'signature-slices'));

  const tarts = filterPastries(SIGNATURE_PASTRIES, 'cheesecakes-tarts');
  assert.ok(tarts.length >= 2);
  assert.ok(tarts.every((item) => item.category === 'cheesecakes-tarts'));
});

test('formatINR formats Indian Rupee figures cleanly', () => {
  assert.equal(formatINR(240), '₹240');
  assert.equal(formatINR(1200), '₹1,200');
  assert.equal(formatINR(0), '₹0');
});

test('calculateOrderTotals applies pickup free and delivery fee below ₹800 threshold', () => {
  const smallCart = [
    {
      id: 'brownie-au-chocolat',
      name: 'Brownie Au Chocolat',
      priceInr: 240,
      quantity: 2,
    },
  ];
  const deliverySmall = calculateOrderTotals(smallCart, 'delivery');
  assert.equal(deliverySmall.itemCount, 2);
  assert.equal(deliverySmall.subtotalInr, 480);
  assert.equal(deliverySmall.deliveryFeeInr, 60);
  assert.equal(deliverySmall.totalInr, 540);
  assert.equal(deliverySmall.qualifiesForFreeDelivery, false);
  assert.equal(deliverySmall.amountToFreeDeliveryInr, 320);

  const pickupSmall = calculateOrderTotals(smallCart, 'pickup');
  assert.equal(pickupSmall.deliveryFeeInr, 0);
  assert.equal(pickupSmall.totalInr, 480);

  const largeCart = [
    {
      id: 'trio-chocolate-celebration',
      name: 'Trio Chocolate Entremets',
      priceInr: 1150,
      quantity: 1,
    },
  ];
  const deliveryLarge = calculateOrderTotals(largeCart, 'delivery');
  assert.equal(deliveryLarge.deliveryFeeInr, 0);
  assert.equal(deliveryLarge.totalInr, 1150);
  assert.equal(deliveryLarge.qualifiesForFreeDelivery, true);
});

test('getOpenStatus evaluates IST opening hours (10:00 AM to 10:45 PM) and evening peak', () => {
  const morningClosed = getOpenStatus(new Date(Date.UTC(2026, 5, 1, 3, 30)));
  assert.equal(morningClosed.isOpen, false);
  assert.equal(morningClosed.isEveningPeak, false);

  const afternoonOpen = getOpenStatus(new Date(Date.UTC(2026, 5, 1, 8, 30)));
  assert.equal(afternoonOpen.isOpen, true);
  assert.equal(afternoonOpen.isEveningPeak, false);

  const eveningPeak = getOpenStatus(new Date(Date.UTC(2026, 5, 1, 14, 30)));
  assert.equal(eveningPeak.isOpen, true);
  assert.equal(eveningPeak.isEveningPeak, true);

  const lateClosed = getOpenStatus(new Date(Date.UTC(2026, 5, 1, 17, 30)));
  assert.equal(lateClosed.isOpen, false);
});

test('newsletter and order form validations catch missing or invalid fields', () => {
  assert.equal(
    validateNewsletterForm({ firstName: 'Asha', email: '' }).valid,
    false
  );
  assert.equal(
    validateNewsletterForm({ firstName: 'Asha', email: 'not-an-email' }).valid,
    false
  );
  assert.equal(
    validateNewsletterForm({ firstName: 'Asha', email: 'asha@example.com' })
      .valid,
    true
  );

  assert.equal(
    validateOrderForm({
      customerName: 'Rohan',
      phone: '9876543210',
      address: '',
      fulfillment: 'delivery',
      itemCount: 1,
    }).valid,
    false
  );
  assert.equal(
    validateOrderForm({
      customerName: 'Rohan',
      phone: '9876543210',
      address: '',
      fulfillment: 'pickup',
      itemCount: 1,
    }).valid,
    true
  );
});

test('buildWhatsAppOrderMessage and generateOrderReference format accurately', () => {
  const message = buildWhatsAppOrderMessage({
    entries: [
      {
        id: 'brownie-au-chocolat',
        name: 'Brownie Au Chocolat',
        priceInr: 240,
        quantity: 2,
      },
    ],
    fulfillment: 'pickup',
    customerName: 'Maya',
    phone: '+91 98470 11223',
    notes: 'Happy Birthday message card',
  });
  assert.ok(message.includes('2× Brownie Au Chocolat (₹480)'));
  assert.ok(message.includes('Counter Pickup'));
  assert.ok(message.includes('Total: ₹480'));
  assert.ok(message.includes('Happy Birthday message card'));
  assert.equal(generateOrderReference('+91 98470 11223', 480), 'BC-2380');
});
