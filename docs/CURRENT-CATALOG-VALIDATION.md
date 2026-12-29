# Historical Catalog Validation Snapshot

> **Historical report — not a current validation result.**
>
> This document preserves the results recorded when the Phase 2 validator was introduced. Its counts describe the 12 product records in that earlier working package and must not be used to characterize the current catalog.

## Historical result

- Product records inspected: 12
- Structural errors: 0
- Editorial warnings: 56
- Overall structural validity at that time: valid

## Historical warning breakdown

| Diagnostic | Count | Meaning recorded at the time |
|---|---:|---|
| `TRANSLATION_MISSING` | 12 | English content was not supplied for those records. |
| `COMPATIBILITY_PENDING` | 12 | Compatibility had not been documented. |
| `COVER_MISSING` | 12 | No cover image was configured. |
| `RESOURCES_MISSING` | 12 | No public resources were listed. |
| `TECHNOLOGIES_PENDING` | 8 | Technologies were not listed for those records. |

## Interpretation

These figures are retained as a historical snapshot only. They do not describe the present inventory, current public selection, current warning counts, or functional state of the products.

The validator intentionally distinguishes structural errors from editorial warnings. A historical successful structural result did not independently test the source projects or prove their current behavior.

## Current validation

A new report should be generated from the current working tree by running the current validator and recording its actual output. Do not copy the historical counts into a current report.
