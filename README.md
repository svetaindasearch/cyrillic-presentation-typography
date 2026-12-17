# Cyrillic Presentation Typography — Claude Skill for Russian Presentation Design

**A source-based Claude skill for Russian and mixed Russian–English typography in presentation slides, PowerPoint (PPTX), HTML decks and PDF presentations.** It helps an AI presentation designer produce professional Cyrillic typesetting, consistent numerical labels and readable layouts without altering content, metrics or the chosen design system.

> **Русская типографика для презентаций:** скилл для Claude, который помогает профессионально набирать и проверять кириллицу, русские и смешанные русско-английские тексты, числа, таблицы и графики. Работает самостоятельно и в сочетании с Power Design.

![Version](https://img.shields.io/badge/version-1.0.0-245c4c)
![Text regression tests](https://img.shields.io/badge/text%20tests-86%2F86%20passed-245c4c)
![Language](https://img.shields.io/badge/language-Russian%20%7C%20English-555555)
![Runtime](https://img.shields.io/badge/runtime-Node.js-555555)

[Install the skill](#installation) · [25 typography rules](references/rules.md) · [Methodological sources](references/sources.md) · [Verification report](tests/verification.md) · [Описание на русском](#описание-на-русском)

## Why this skill exists

Most AI presentation design tools focus on composition, visual hierarchy, color and layout. Those principles are valuable, but do not fully address Russian typesetting: Cyrillic glyph coverage, appropriate quotation marks, nonbreaking spaces, semantic line breaks, mixed-script typography, or the precise presentation of numerical information.

Cyrillic Presentation Typography fills this gap. It separates deterministic text normalization from contextual editorial decisions and visual quality assurance. Its purpose is **typographic correctness, not copywriting or slide composition**.

Designed for business, product, strategy, research and analytical presentations, it is especially useful when slides contain OKRs, KPIs, dates, financial figures, tables, charts and technical identifiers.

## What it does

- **Russian microtypography:** outer and nested quotation marks, punctuation dashes and hyphens, spacing, initials and nonbreaking spaces.
- **Numeric typography:** decimal commas, digit grouping, units of measurement, percentages, true minus signs and explicitly identified ranges.
- **Cyrillic typesetting:** guidance for font and glyph coverage, Russian–English text consistency, kerning, tracking, leading and meaningful line breaks.
- **Analytical presentations:** guidance for aligned numerical columns, tabular figures and readable figure labels.
- **Content preservation:** protects URLs, technical identifiers, product terminology, literal quotations, dates, formulas and ambiguous numeric strings through explicit classification and defensive checks.
- **Visual QA:** instructions for inspecting rendered slides for overflow, missing glyphs, unwanted font fallback and illegible text.

The skill contains **25 documented rules**, distinguished as source-supported conventions, presentation-specific adaptations or technical QA requirements. Not all 25 rules are automated.

### Before and after

| Input | Typographic output |
| --- | --- |
| Проект "Вектор" | Проект «Вектор» |
| Цель - рост | Цель — рост |
| В продукте | В&nbsp;продукте |
| 10000000 (quantity) | 10&nbsp;000&nbsp;000 |
| 10.70 (unit: млрд руб.) | 10,70&nbsp;млрд&nbsp;руб. |
| -15 (unit: %) | −15&nbsp;% |
| 2026-2028 (confirmed range) | 2026–2028 |
| №15496 | №&nbsp;15496 |
| EPIC-12345 | EPIC-12345 |
| Q1'27 | Q1'27 |

Numeric conversions require confirmed context. The normalizer never guesses whether a string is a value, version, date, identifier or formula.

## Methodology and sources

The framework deliberately draws on three complementary professional references rather than an extensive collection of conflicting rules.

| Source | Contribution |
| --- | --- |
| Alexandra Korolkova — *Живая типографика (Living Typography)* | Typography, type spacing, letterforms, hyphenation, line length and leading. |
| Arkady Milchin and Lyudmila Cheltsova — *Справочник издателя и автора (Publisher's and Author's Handbook)* | Russian editorial and publishing conventions, numerical notation, abbreviations, symbols and quotations. |
| [Kontur Guides — Экранная типографика (Screen Typography)](https://guides.kontur.ru/principles/text/typography/) | Digital typesetting, nonbreaking spaces, percentages, units and numerical data on screen. |

The [source verification record](references/sources.md) documents the editions and sections consulted. Available earlier-edition passages were checked; the latest book editions were not verified in full. The skill does not present its slide-specific adaptations or design choices as academically established universal rules.

The software uses [Typograf](https://github.com/typograf/typograf), an open-source JavaScript typography library by Denis Seleznev, as its deterministic text-normalization engine. A pinned, unmodified distribution of Typograf **7.9.1** is bundled with its [MIT license](scripts/vendor/LICENSE-Typograf.md). Only seven selected rules are enabled, with a separate conservative formatter for explicitly identified quantities and ranges.

## How it works

1. **Classify** — distinguish Russian prose, confirmed quantities and intervals, and literal strings.
2. **Normalize** — apply the bounded Typograf profile and, where appropriate, explicit numeric formatting.
3. **Typeset** — follow the user's existing design system and review Cyrillic typography.
4. **Validate** — render the final slides, check the visible result and preserve the original facts and values.

The bundled script works with extracted plain-text records, not raw HTML, XML, Markdown or PPTX archives. Visual layout checks are performed by the presentation workflow, not the JavaScript text normalizer.

## Installation

### Claude.ai / Claude Desktop

1. [Download the repository ZIP](https://github.com/svetaindasearch/cyrillic-presentation-typography/archive/refs/heads/main.zip).
2. In Claude, open the skills management area under Plugins or Customize.
3. Upload the ZIP as a custom skill and enable it.
4. Ensure code execution is available if you want the automatic text-normalization script to run.

See [Anthropic's guide to creating custom skills](https://support.claude.com/en/articles/12512198-how-to-create-custom-skills). Interface labels may vary by Claude version.

### Claude Code

Install as a personal skill:

```bash
mkdir -p ~/.claude/skills
git clone https://github.com/svetaindasearch/cyrillic-presentation-typography.git ~/.claude/skills/cyrillic-presentation-typography
```

Example prompt:

> Use Cyrillic Presentation Typography to typeset and review this Russian-language PowerPoint presentation. Preserve all wording, data and technical identifiers. Render the slides and inspect typography and overflow.

### Combine with Power Design

Use [Power Design](https://github.com/ItsssssJack/power-design) or another presentation designer for visual composition and art direction, and Cyrillic Presentation Typography for language-specific typesetting and quality assurance.

> Use Power Design for the slide design and Cyrillic Presentation Typography for Russian typography. Keep my existing design system. Validate the final rendered slides without changing the figures or content.

Power Design is an independent project, not a required dependency.

## Run independently with Node.js

No npm install is needed: the pinned dependency is bundled. Install Node.js if it is not available. The tested runtime is Node.js 24.24.0.

Create `input.json`:

```json
[
  {"kind":"ru-text","text":"В продукте \"Вектор\""},
  {"kind":"quantity","text":"10.70","unit":"млрд руб."},
  {"kind":"range","text":"2026-2028"},
  {"kind":"literal","text":"EPIC-12345"}
]
```

Run the normalizer:

```bash
node scripts/typography.cjs input.json > normalized.json
```

The output contains the original record and an additional `output` field. Use the output only for the corresponding visible text and retain the source data.

## Verification

**86 text regression tests passed** in the v1.0.0 verification run on December 17, 2026. The suite also includes a test covering 200 exact decimal-string values.

It checks expected typographic output, preservation of protected strings and numbers, ambiguous-input rejection, repeatability and CLI behavior. The tests were rerun after extracting the original skill archive.

```bash
node --test tests/typography.test.cjs
```

See [test results](tests/results.txt) and [verification details](tests/verification.md).

**Scope and limitations:** the script is not a general-purpose Russian grammar checker, automatic font validator or slide renderer. End-to-end visual validation in Claude, PowerPoint, PDF and HTML remains to be tested. The skill describes how to perform those checks and requires honest reporting of unverified results.

## Repository structure

```text
cyrillic-presentation-typography/
├── README.md
├── SKILL.md
├── references/
│   ├── rules.md
│   └── sources.md
├── scripts/
│   ├── typography.cjs
│   └── vendor/
│       ├── typograf.cjs
│       └── LICENSE-Typograf.md
└── tests/
    ├── typography.test.cjs
    ├── results.txt
    └── verification.md
```

## Author and credits

Created and maintained by **Svetlana — [@svetaindasearch](https://github.com/svetaindasearch)**, as an initiative to improve Russian-language AI-generated presentation design for product, strategy and analytical work. Developed with AI assistance from ChatGPT, including source research, implementation and regression testing.

The methodology credits Alexandra Korolkova, Arkady Milchin, Lyudmila Cheltsova and the Kontur Guides team. The bundled Typograf library is credited to its authors and contributors and remains subject to its included MIT license. The project is independent and is not affiliated with Anthropic, Power Design, Kontur or the referenced authors.

## Описание на русском

**Cyrillic Presentation Typography** — самостоятельный скилл для Claude и Claude Code, предназначенный для русскоязычной и смешанной русско-английской типографики в презентациях. Подходит для корпоративных презентаций, аналитических отчётов, продуктовых стратегий, OKR, KPI, таблиц и графиков.

Скилл объединяет профессиональную русскую издательскую и экранную типографику с автоматизацией на основе Typograf. Он не меняет смысл текста, значения показателей, терминологию и выбранную дизайн-систему.

Методологическая основа — «Живая типографика» Александры Корольковой, «Справочник издателя и автора» Мильчина и Чельцовой, «Экранная типографика» Контур.Гайдов. В [реестре правил](references/rules.md) отдельно обозначены подтверждённые положения, авторские адаптации для презентаций и технические требования.

**Автор и инициатор проекта:** Светлана ([@svetaindasearch](https://github.com/svetaindasearch)). Разработано при помощи ChatGPT.

### Зачем использовать вместе с Power Design

Power Design отвечает за композицию, визуальную иерархию, стилистику и дизайн слайдов. Cyrillic Presentation Typography отвечает за корректный набор кириллицы, числовую типографику, переносы и проверку вёрстки. Скиллы дополняют друг друга, но могут использоваться независимо.

[Скачать ZIP для Claude](https://github.com/svetaindasearch/cyrillic-presentation-typography/archive/refs/heads/main.zip) · [Инструкция скилла](SKILL.md) · [Источники](references/sources.md) · [Результаты тестирования](tests/results.txt)

## Feedback

Found a problematic Russian typesetting case, an ambiguous number, or a visual layout defect? Open a [GitHub issue](https://github.com/svetaindasearch/cyrillic-presentation-typography/issues) with the original text, expected output and relevant context. Reproducible examples help improve the next version.
