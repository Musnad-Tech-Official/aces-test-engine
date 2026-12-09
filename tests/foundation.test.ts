import assert from "node:assert/strict";
import { test } from "node:test";
import { describeFoundation } from "../src/index.js";

test("foundation descriptor has the expected identity and schema", () => {
  assert.deepEqual(describeFoundation(), {
    project: "aces-test-engine",
    schemaVersion: 1,
    status: "foundation",
  });
});

test("foundation descriptor is immutable and deterministic", () => {
  const first = describeFoundation();
  const second = describeFoundation();
  assert.equal(Object.isFrozen(first), true);
  assert.deepEqual(first, second);
  assert.notStrictEqual(first, second);
});
