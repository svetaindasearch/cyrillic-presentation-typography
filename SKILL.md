---
name: cyrillic-presentation-typography
description: Normalize and validate Russian and mixed Russian-English presentation typography, including quotes, hyphens, nonbreaking spaces, verified numerical expressions, Cyrillic font coverage and layout defects. Use when creating, editing, translating or checking Russian-language slides in HTML, PowerPoint, PDF or other presentation formats. Works independently or alongside Power Design. Does not rewrite content.
---

# Cyrillic Presentation Typography v1.0.0

Apply this skill to the visible text of slides, tables, charts and notes. Preserve the user's words, figures, names, abbreviations, units, links, identifiers, source quotations and design system. Never alter a numeric value, change percent into percentage points, change a unit, or invent a source.

## Workflow

1. **Classify.** Identify visible Russian prose, explicit quantitative values and ranges; separate English-only text, technical strings, identifiers, dates, formulas, code, links, literal quotations and raw markup. Preserve the latter as literals. Read [the 25 rules](references/rules.md). Where source or context is ambiguous, leave the original intact and flag it for review.
2. **Normalize.** Use the bundled offline Typograf wrapper on JSON records (one complete plain text run per record, after extracting it from the slide source). Never run on the raw HTML, XML, Markdown, PPTX package or chart data. The numeric formatter is separate because no typography engine knows whether an unlabelled string is an amount, date, version or identifier.

   - `{"kind":"ru-text","text":"В продукте \"Вектор\"","protect":["Вектор"]}`
   - `{"kind":"quantity","text":"10.70","unit":"млрд руб."}` — only when confirmed as a numeric quantity. Numeric text must be a string. Explicit unit and optional prefix (≥, ≤, >, <, ≈, ~) preserve meaning.
   - `{"kind":"range","text":"2026-2028"}` — only when confirmed as an interval of positive integers, not subtraction or identifier.
   - `{"kind":"literal","text":"Q1'27, EPIC-12345, https://example.com"}`

   Save records as a JSON array and run:
   ```sh
   node scripts/typography.cjs input.json > normalized.json
   node --test tests/typography.test.cjs
   ```
   The CLI returns records with an additional `output` field; apply that field only to the matching visible text, never to source data. Use literal for exact strings, including English passages in mixed-language content, bare identifiers, source quotations that must remain exact, URLs and code. Protect any project-specific custom token in `protect`. For nonstandard units or ambiguous numeric notation, keep literal and review manually. Do not assume all 25 rules are automated.

   If Node is unavailable, follow the selected rules manually and explicitly report that the automatic tests were not run. Do not download dependencies or run untrusted external scripts: Typograf 7.9.1 is included with its MIT license.
3. **Typeset.** Use the user's existing style tokens, fonts, sizes, margins, layouts and presentation mode. Check the selected typeface has Cyrillic and required punctuation and symbols in the actual weights. Preserve case and Ё; do not enforce a house font. Check Latin/Cyrillic coherence, kerning, spacing, semantic breaks, line height and tabular figures. When a title overflows, reflow or adjust its box first; never condense glyphs or remove meaningful content. On HTML use language tags, proper Unicode and tabular figures where supported; in PPTX use real text runs and native table alignment, not screenshots of text.
4. **Validate.** Render every final slide at its target size using the renderer available for that format. Inspect visual line breaks, glyph coverage, fallback, clipping, overlaps, and column/decimal alignment. Compare final words, figures, signs, units and identifiers against the source. If you can inspect font metadata, check complete character coverage per chosen weight; otherwise clearly distinguish visual inspection from a verified font-file check. Fix defects and rerender. No claim of a render or test that was not performed.

## Precedence

Preserve facts and exact technical strings > explicit user/style requirements > verified Russian typesetting conventions > reasonable presentation adaptations. Use Power Design or other slide design skill for composition, aesthetics and sizing; this skill owns language-specific typography only. For English-only fields use their existing language convention, not Russian replacement rules.

## References
- [Rules](references/rules.md): original concise 25-rule checklist, sources and implementation boundaries.
- [Sources](references/sources.md): precise checked sections and limitations.
- [Tests](tests/typography.test.cjs): reproducible regression test suite for the script.
