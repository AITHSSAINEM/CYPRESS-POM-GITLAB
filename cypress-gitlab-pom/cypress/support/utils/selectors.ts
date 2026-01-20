/**
 * Stable selector helper.
 * Convention: use data-cy="..." attributes in the AUT.
 */
export const byCy = (value: string) => `[data-cy="${value}"]`;
