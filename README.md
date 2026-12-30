# Prakriti Assessment

**Discover Your Ayurvedic Nature**

Developed by **Chinmayi.R & Koushik**

An interactive, frontend-only Ayurvedic educational assessment built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero frameworks, zero external dependencies, zero backend).

## Features

- **32 Numbered Questions**: Pairs the 32 numbered reference descriptions verbatim across **Vata**, **Pitta**, and **Kapha**.
- **Participant Details**: Collects only required **Name** and **Age** with inline validation.
- **Interactive Assessment Flow**: One question per screen, clickable radio cards, live progress bar (`X/32 completed`), Previous/Next/Submit navigation, quick 1–32 question navigator, and incomplete-submission prevention.
- **Exact Scoring & Educational Thresholds**:
  - Percentages computed using the **largest-remainder method** to two decimal places where needed so displayed totals equal **exactly 100%**.
  - Mutually exclusive educational classification thresholds applied to exact unrounded percentages:
    1. **Single Prakriti**: Highest Dosha ≥ 50% and exceeds the second-highest by ≥ 15 percentage points.
    2. **Dual Prakriti**: Two highest Doshas each ≥ 25%, difference ≤ 15 percentage points, and third Dosha < 25%.
    3. **Tridoshic / Sama Pattern**: All three Doshas ≥ 25%, and highest minus lowest ≤ 15 percentage points.
    4. **Mixed Prakriti – No clear dominance**: When none of the above thresholds is satisfied.
- **Result Dashboard**: Animated SVG doughnut chart, large percentage figures, animated bars, collapsible 32-response review, **Retake Assessment**, **Print Result**, and **Save as PDF** (dedicated print stylesheet).

## Project Structure

- `index.html` — Application structure and views
- `style.css` — Ayurvedic theme styling, responsive layout, and print stylesheet
- `script.js` — Question dataset, validation, scoring/classification engine, and UI logic

## Disclaimer

> "This assessment is an educational tool based on the supplied Prakriti characteristics. It is not a clinically validated diagnostic instrument and should not replace assessment by a qualified Ayurveda practitioner."

The scoring thresholds used in this project are **educational scoring thresholds** and not clinically validated diagnostic criteria.
