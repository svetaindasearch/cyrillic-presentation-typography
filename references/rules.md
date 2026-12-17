# The 25 rules

Legend: **S** = supported by the cited source; **A** = adaptation for presentation or chosen digital house convention; **Q** = engineering/visual quality requirement. These labels describe provenance, not a hierarchy of scientific evidence. See sources.md for editions and accessible sections. Automatic = only within the explicitly typed and tested scope, not arbitrary text.

| ID | Rule and example | Basis | Execution |
|---|---|---|---|
| 01 | Use Russian outer quotation marks for Russian prose. | S: M §8.2.4; K Quotations | Typograf; review unmatched or ambiguous quotes. |
| 02 | Distinguish inner quotation marks from outer marks, e.g. «Проект „Ритм“». | S: M §8.2.4; K Quotations | Typograf + review. |
| 03 | Distinguish punctuation dash, spelling hyphen, and arithmetic sign. Set long punctuation dash by default; retain compound spelling. | S: K Hyphen, Dash, Arithmetic signs; A: exact dash style | Typograf for prose where safe; review. |
| 04 | Keep short Russian connectors attached to the next word when feasible. | S: K Nonbreaking space; A: Typograf shortlist | Typograf + inspect wrapped lines. |
| 05 | Keep initials with one another and surname. | S: K Nonbreaking space | Typograf + visual review. |
| 06 | Remove unwanted spaces before common punctuation and check spacing around punctuation; do not modify grammar or technical notation. | S: AK ch. 11; A: safe subset | Typograf deletes selected preceding blanks; review remaining. |
| 07 | Remove accidental repeat spaces in ordinary prose only; retain intentional alignment/code. | Q | Typograf; preserve literals. |
| 08 | Use decimal comma in explicitly identified Russian quantities; preserve precision. | S: K Numbers; M §6.1.3 | quantity; never guess decimals in text. |
| 09 | Group integer quantity digits by three using NBSP; do not group dates, years, or IDs. | S: K Numbers, Numbers/IDs; M §6.1.2; A: four-digit grouping per K | quantity only. |
| 10 | Keep number and unit together; genuine angular primes and degrees are outside wrapper scope. | S: M §6.1.7; K Units | quantity with unit; manual review otherwise. |
| 11 | Separate percent from its number; do not confuse percent and percentage points. | S: M §6.4.2; K Percent and percentage points | quantity with unit; never convert. |
| 12 | Use U+2212 for actual negative quantities, not a dash. | S: M §6.4.4; K Arithmetic signs | quantity only; preserve equations and literal codes. |
| 13 | Distinguish an interval from arithmetic or an identifier; use an unspaced interval dash for confirmed positive integers. | S: M §6.1.4; A: en dash selection, not universal norm | range only; signed ranges manual. |
| 14 | Separate № from the identifier with an NBSP; identifier digits remain unchanged. | S: M §6.4.2; K Number sign | Typograf and ordinary NBSP conversion in prose. |
| 15 | Preserve the chosen form of abbreviations; attach confirmed compound units without splitting. | S: M §4.4.6; K Units | quantity for allowlisted compound units, review others. |
| 16 | Confirm selected font has required Cyrillic letters, digits and signs in the actual font files/weights. | Q; AK ch. 11 is context, not a font-file specification | Technical / visual check. |
| 17 | Check Russian and Latin glyphs visually for coherent weight, proportions and baseline; keep agreed type system. | A; AK ch. 13–14 background; no verified universal pairing law | Visual. |
| 18 | Do not artificially stretch or condense characters to cure overflow; choose real font width or reflow. | Q; AK ch. 13 background | Check transforms/actual width and rendering. |
| 19 | Retain font kerning and avoid arbitrary tracking as a fit trick. | S: AK ch. 18, pp. 176–177; A: no mandatory tracking value | Visual and typography settings. |
| 20 | Use leading appropriate to actual glyph geometry and line width; prevent collisions. | S: AK ch. 18, pp. 184–185; A: applied to slides | Visual; no universal numeric ratio. |
| 21 | Break multi-line titles by grammatical/semantic groups rather than arbitrary character count. | A: presentation application; AK ch. 18–19 thematic background, not a verified headline prescription | Visual; preserve wording. |
| 22 | Avoid unnecessary word splits in headlines; when needed, verify Russian hyphenation and avoid broken meaningful chunks. | S: AK ch. 18, pp. 180–183; A: headline preference | Visual. |
| 23 | Align comparable values; use lining tabular figures when supported; choose consistent decimal alignment and preserve original precision. | S: K Digits, Numbers; A: table layout | Visual / renderer. |
| 24 | No meaningful text clipping, overflow, unintended overlap or truncated labels in rendered output. | Q | Render full frame and check. |
| 25 | No missing glyphs or unintended per-character fallback; confirm expected fonts where possible. | Q | Inspect actual font coverage and rendered slide. |

Rules 16–18, 21, 24–25 and 07 are not claims of experimentally proven norms. For 06, exact punctuation-spaces policy is an operational subset, not attributed wholesale to a particular page. Never impose house style where the user requires a different convention.

## Boundaries
For prose, Typograf has seven allowlisted rules, with defensive token protection and change guards. For numbers, explicit typed context is required; the small formatter changes only visual separators and sign, never parses via floating point. Four-digit grouping applies only to quantity, not year, ID or version. A returned unchanged string may mean protection won; review remaining violations. Font checks and visual QA are not automated by the wrapper.
