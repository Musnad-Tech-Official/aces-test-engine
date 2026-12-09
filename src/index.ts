/**
 * Non-executable foundation descriptor. This is not an authorization,
 * policy-enforcement mechanism, or claim of runtime qualification.
 */
export interface FoundationDescriptor {
  readonly project: "aces-test-engine";
  readonly schemaVersion: 1;
  readonly status: "foundation";
}

export function describeFoundation(): FoundationDescriptor {
  return Object.freeze({
    project: "aces-test-engine",
    schemaVersion: 1,
    status: "foundation",
  });
}
