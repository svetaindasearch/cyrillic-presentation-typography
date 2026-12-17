# Verification — 2026-12-17

- Node.js v24.24.0, Typograf 7.9.1 (the exact npm distribution is vendored; MIT license copied; compared byte for byte with installed package).
- Run: node --test tests/typography.test.cjs
- 86 tests passed, 0 failed, including direct expected typography, explicit and automatic protection, invalid input rejection, CLI repeat invocation, and one test covering 200 exact decimal-string values. The output of test run is in results.txt.
- This suite verifies only the bounded text wrapper; it does not validate all linguistic situations or measure design quality. Visual QA, actual font coverage, layout in PowerPoint/HTML/PDF and behavior inside Claude are workflows in SKILL.md, not completed integration tests.
- The package is self-contained with Node; no npm installation is required. The user's Claude environment must support code execution.
- The selected number representation must follow a known quantitative context. Ambiguous numerical notation, complex formulas, technical tokens, multilingual quotations, and unsupported units should remain literal or be manually reviewed.
- For source verification, see references/sources.md. The exact nominated newer editions of both books were not verified in full; available earlier-edition sections were checked. Presentation-only and technical checks are marked as adaptations/QA rather than scholarly norms.
