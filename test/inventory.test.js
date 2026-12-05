'use strict';

var test = require('node:test');
var assert = require('node:assert/strict');
var inventory = require('../lib/inventory');
var orders = require('../lib/orders');

test('CURRENT BEHAVIOUR: check rejects quantities above sellable stock', function () {
  var products = [{ id: 1, name: 'Tea', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 2 }]), {
    ok: false,
    msg: 'Tea is out of stock (1 sellable available)'
  });
});

test('CURRENT BEHAVIOUR: check accepts a zero quantity against positive sellable stock', function () {
  var products = [{ id: 1, name: 'Tea', stock: 1, reserved: 0 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 0 }]), { ok: true });
});

test('CORRECT BEHAVIOUR: check allows exactly the sellable quantity and rejects more', function () {
  var products = [{ id: 1, name: 'Tea', stock: 4, reserved: 3 }];
  assert.deepEqual(inventory.check(products, [{ id: 1, qty: 1 }]), { ok: true });
  assert.equal(inventory.check(products, [{ id: 1, qty: 2 }]).ok, false);
});

test('CORRECT BEHAVIOUR: cancelling restores reserved order stock exactly once', function () {
  var product = { id: 7, sku: 'TEA-7', name: 'Tea', hsn: '0902', price: 12, stock: 5, reserved: 2 };
  var lineItem = { id: product.id, sku: product.sku, name: product.name, hsn: product.hsn, price: product.price, qty: 1 };
  var db = {
    products: [product],
    orders: [{ id: 1001, status: 'pending', paymentMode: 'cash', items: [lineItem] }]
  };
  inventory.reserve(db.products, db.orders[0].items);
  assert.equal(product.stock, 4);
  assert.equal(orders.cancel(db, 1001, 'test cancellation').ok, true);
  assert.equal(product.stock, 5);
  assert.equal(orders.cancel(db, 1001, 'repeat cancellation').ok, false);
  assert.equal(product.stock, 5);
});
