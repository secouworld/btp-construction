"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { calculatePaint, toCsv } = require("../src/paint-estimator.js");

test("calculates net area and theoretical paint volume from entered assumptions", () => {
  assert.deepEqual(
    calculatePaint({ width: 4, height: 2.5, wallCount: 2, openingArea: 3, coverage: 10, coats: 2 }),
    { grossArea: 20, netArea: 17, totalPaintLitres: 3.4, coats: 2 },
  );
});

test("rejects invalid counts, non-positive values and impossible opening area", () => {
  assert.throws(
    () => calculatePaint({ width: 4, height: 2, wallCount: 1.5, openingArea: 0, coverage: 10, coats: 2 }),
    /doit être entier/,
  );
  assert.throws(
    () => calculatePaint({ width: 4, height: 2, wallCount: 1, openingArea: 8, coverage: 10, coats: 2 }),
    /inférieure/,
  );
});

test("exports a UTF-8 CSV using provided coverage assumptions", () => {
  const csv = toCsv({ grossArea: 20, netArea: 17, totalPaintLitres: 3.4, coats: 2, coverage: 10 });
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"17\.00"/);
  assert.match(csv, /"10\.00"/);
});
