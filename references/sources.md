# Sources and verification record — 17 Dec 2026

Only three methodology sources; Typograf is the implementation dependency, not a scholarly source.

## AK — Alexandra Korolkova, «Живая типографика»
Author's fourth-edition PDF URL https://nicetype.ru/LiveTypo4_small.pdf could not be opened in this research session. Instead consulted accessible earlier-edition OCR https://djvu.online/file/vkfdUVIn1vGMu (indexed as 2007) and cross-checked chapter/page ranges in the Ural State University of Architecture and Art catalogue, 3rd ed., 2011: https://irbis.usaaa.ru/Isapi/irbis64r_15/cgiirbis_64.exe?C21COM=S&I21DBN=BOOK&S21ALL=%28%3C.%3EK%3D%D0%B8%D0%B7%D0%B4%D0%B0%D1%82%D0%B5%D0%BB%D1%8C%D1%81%D0%BA%D0%BE%D0%B5+%D0%B4%D0%B5%D0%BB%D0%BE%3C.%3E%29&S21CNR=30&S21FMT=fullwebr&S21REF=10&S21STN=1

Checked ch. 11 (signs/quotes pp. 102–106), ch. 18 (letter spacing pp. 176–177, hyphenation pp. 180–183, leading pp. 184–185). Ch. 13–14 (font characteristics and combinations) and ch. 19 (text structure) are background, not exact source verification for new prescriptions. Treat presentation-specific constraints as adaptations. The author's latest/4th edition was not verified page-by-page.

## M — A. E. Milchin, L. K. Cheltsova, «Справочник издателя и автора»
Consulted the 1998 edition scanned PDF hosted by Novosibirsk State Pedagogical University:
https://prepod.nspu.ru/pluginfile.php/297652/mod_folder/content/0/%D0%9A%D0%9D%D0%98%D0%93%D0%98/Spravochnik_izdatelya_i_avtora.pdf?forcedownload=1
Checked §4.4.6 (abbreviations), §6.1.2–4 (numbers/decimals/intervals, pp. 109–110 for decimals/intervals), §6.1.7 (units, p. 111), §6.4.2–4 (special signs), §8.2.4 (nested quotation marks). Earlier edition, not the 2014 edition: current editions may differ. For digital spacing use the screen-oriented guide and explicit user conventions; do not claim the book prescribes a Unicode code point for each space.

## K — Контур.Гайды, «Экранная типографика»
https://guides.kontur.ru/principles/text/typography/
Read sections: traditions, nonbreaking space, symbols and units, number sign, currencies, percentages/percentage points, quotations, digits, arithmetic signs, hyphen, dash, number formatting and identifiers. The guide is professional digital practice for a particular design system, not a universal language law. Its normal-width NBSP is chosen as our default; narrow NBSP may be suitable in other typefaces. The guide prefers long dashes; en dash for numeric intervals in this skill is an explicit house-style choice, supported in principle by M's distinction of ranges from hyphens (not a claim that M mandates en dash). Do not impose Kontur's choice of ₽ instead of руб. on source data.

## Implementation
Typograf 7.9.1: https://github.com/typograf/typograf and https://www.npmjs.com/package/typograf. Installed exact release, inspected its shipped rule list/docs, bundled unmodified distribution with its MIT license. No network dependency at runtime with Node.
