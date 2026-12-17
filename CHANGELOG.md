# 3.5.0

- Add **2 years** and **3 years** to the dashboard Date range dropdown and opening range preferences. The new presets show 730 or 1,095 inclusive days and automatically group by month.

# 3.4.0

- Jump to the highest, lowest and latest daily score or largest comparable day-to-day change within the date range. Choose any visible metric.
- Use arrow keys or Home/End to explore recorded days and open their source notes.
- Distinguish dates with hidden scores or insufficient evidence from dates with no eligible record. Show scored-day coverage directly in the Trend heading.
- Keep the scoring-method filter when the dashboard refreshes.

# 3.3.0

- Add local-only days, analysis input previews, calibrated offline scoring and optional personal ratings. See [release notes](docs/RELEASE_NOTES_3.3.0.md).

# 3.2.6

- Use the available note pane width for dashboards in Reading view and Live Preview.

# 3.2.5

- Restore Trend hover tooltips and highlight the selected date.
- Open the original notes for the selected date from the Trend dashboard.

# 3.2.4

- Compact the Trend filters and chart controls into two responsive panels and remove their hover tooltips.

# 3.2.3

- Replace the Trend range buttons with a Date range dropdown and arrows that move by one selected period.

# 3.2.2

- Add a Year–month–day option for ambiguous numeric filenames.

# 3.2.0

- Organize settings by task and add chart, dashboard, and analysis preferences.
- Restore Automatic rolling averages by default. Automatic grouping and All methods remain the opening choices.

# 3.1.2

- Default the trend chart rolling average to Off.

# 3.1.1

- Make the recorded-day explorer more compact.

# 3.1.0

- Overlay all four trend series on one chart. Default to Mood and Energy while preserving saved visibility choices.

# 3.0.0

- Require Obsidian Desktop and remove the mobile lifecycle, styling, and verification code.
- Default every trend range to a shared detail scale with taller plots, an optional fixed 1–10 axis, and actual scores marked at their recorded dates.
- Constrain rolling statistics to the selected dates while preserving stored history and scoring.

# 2.3.0

## 2.4.1

First published release of calendar trend views. The desktop release check now explicitly selects daily grouping when checking that exempt days are omitted.

## 2.4.0

Daily scores appear for 7–30 days. The 60- and 90-day views add a trailing seven-calendar-day mean. The 180-day view shows Monday-based weekly means and the middle 50% of observed scores. The year view adds a trailing 30-calendar-day mean to weekly scores. All history uses calendar months with variability bands.


## 2.3.2

Clear saved mood entries and queued retries with **Reset and rescan** near the bottom of Settings. The full scan uses your existing folder scope and analysis settings. Source notes and Markdown exports are preserved.

Choose Groq, OpenAI, Anthropic Claude, Google Gemini, or DeepSeek in **Settings → Automatic Mood History → API provider**. Each has its own key and model. Switching providers turns off cloud analysis until you enable the selected service. Existing Groq configurations and saved scores carry forward.

# 2.2.2

- Catch up stale monthly notes from saved history on analysis. Recognize older generated exports by their own recovery data and preserve personal edits before refreshing a month.

# 2.2.1

- Default new setups to Scan all except excluded folders for manual and automatic analysis. Preserve saved scope, automatic analysis, and Groq preferences on upgrade.

# 2.2.0

- Score mood, energy, connection, and intensity from 1 to 10. Show earlier scores on the same scale without rerunning analysis or changing the stored values.
- Move full Groq reanalysis to the command palette. Require a key before starting it.
- Clarify what to do when the analysis scope has no eligible notes. Preserve saved scores while legacy Groq retries wait.

# 2.1.4

- Default note analysis to explicitly included folders, with a separate opt-in mode for vault-wide scanning and exclusions.

# 2.1.3

- Add a support message and a Buy Me a Coffee button at the bottom of Settings.

# 2.1.2

- Explain that monthly export writes already analyzed history, show progress and export results, and continue past edited months while preserving those files.
- Make the settings action clearer when no history has been analyzed yet.

# 2.1.0

- Show the emotions saved for the selected day in Explore a Recorded Day, updating with the date picker and chart selection.
- Make recorded-day cards approximately 30% smaller on wide desktop panes while keeping labels readable and layouts responsive.

# 2.0.0

- Give summary labels and values more space, keeping five equal cards across wide desktop panes and reflowing them as space or text size changes.
- Improve recorded-day cards and the date selector at larger text sizes, with room for complete labels and scores.

# 1.9.13

- Match the recorded-day panel to the supplied design and remove its slider.

# 1.9.12

- Redesign Explore a Recorded Day with a compact date picker, color-coded score cards, and a responsive grid.

# 1.9.11

- The five dashboard metric cards now fill the available width in equal columns with 12px gaps, aligned to the dashboard padding.

# 1.9.10

- Rank the Composition chart's emotions within the selected date range.
- Give each known emotion a stable color that matches across the chart, legend, and Common Emotions bars.

# 1.9.5

- Defer day cards until a month is expanded, keeping large histories compact while retaining entry counts and source links.
- Cache filename date parsing with a 20,000-entry bound and skip built-in date-format parsing for ordinary undated titles while honoring the configured Daily Notes format.
- Open an existing dashboard without rechecking or rewriting support files.

# 1.9.4

- Add space between composition bars in daily ranges, matching the 180-day chart.

# 1.9.3

- Recover pending monthly results in batches, restoring existing monthly history first and publishing already-computed scores to JSON without another provider call.
- Preserve edited monthly notes and show an export conflict while keeping their saved scores available in the dashboard.
- Skip unchanged note reads between periodic content checks and redraw the dashboard once after a scan.
- Leave saved fallback scores alone during ordinary scans unless a provider retry is already pending or the user explicitly requests one.
- Limit automatic provider retries to five per pass so an old backlog cannot monopolize Obsidian.
- Remove the separate Moodring classifier, model, settings and release asset; keep existing saved comparison sidecars inert.
- Fill the gaps between composition bars in daily ranges and allow a configured opening range or the last used range.

# 1.9.2

- Restore valid saved records from monthly recovery blocks when plugin history is empty, with a manual restore action for partial loss.
- Keep JSON as the authority, preserve existing records and monthly Markdown, and prevent hash-authorized exports from dropping recovered records.

# 1.9.1

- Preserve unchanged complete scores from any analyzer when a Groq retry fails.
- Reevaluate previously insufficient notes when `minimumCharacters` is lowered, including while Groq is enabled.

# 1.9.0

- Use bundled Morning Pages feelings and topics word lists for low-confidence offline scores when Groq is disabled or unavailable; retain Groq retries and preserve unchanged earlier results.
- Keep the selected dashboard preset or custom range across redraws, retain temporarily detached dashboards until unload, and add a 180-day range.
- Show gray composition periods when there are no scored records or no displayed top-ten emotions.

# 1.8.5

- Center summary cards and dashboard controls, with consistent compact button sizing.
- Remove moving-average controls, lines, markers and selected-day readouts; recorded score trends remain.

# 1.8.4

- Reduce summary card dimensions by about 30% while retaining responsive layout.
- Match Common Emotions bar colors to the composition chart for shared emotions.
- Make dashboard toolbar buttons more compact while preserving touch targets.
- Reduce trend range buttons by about 30% on desktop while retaining touch targets.

# 1.8.3

- Match Morning Pages Analytics' stacked composition chart, with calendar-aligned bars, percentage guides and a compact legend.
- Keep the ten most common emotions across all saved scored history fixed across date ranges, and assign each a distinct pastel color.
- Default to monthly Markdown history when no output preference is saved; preserve explicit choices and recover unfinished older writes in their original mode.

# 1.8.2

- Fix oversized settings rows on narrow panes and balance desktop text and controls.
- Preserve earlier edits and unrecognized entry content during daily exports and reanalysis; checkpoint daily exports for restart recovery.
- Avoid passing an empty path to Obsidian in monthly and dashboard-only modes.
- Detect multiple underscore-formatted dates in a single title as ambiguous.

# 1.8.1

- Expand settings tab to fill available modal pane width, preventing narrow constrained columns on wide screens.
- Make folder scope textareas span full card width and give inputs and dropdowns proportional space.
- Automatically export saved records into daily entry notes when switching back to Daily notes output.
- Treat underscore title separators as date token boundaries to detect ambiguous multi-date filenames.

# 1.8.0

- Add monthly Markdown exports with complete recovery records and dashboard-only storage; retain daily output for compatibility.
- Browse signals, confidence and source links directly in the dashboard. Compact output avoids missing daily-note and Base links.
- Preserve edited monthly files and recover interrupted exports without repeating analysis requests.
- Recognize duplicate import suffixes, dates in titles, unpadded numeric dates and written month names; add an explicit numeric-date convention setting.

# 1.7.8

- Scale the moving-average window with the selected date range.
- Keep emotion colors stable across ranges and match chart segments to their legend under Obsidian themes.
- Refine the composition chart and legend styling.

# 1.7.7

- Add a toggleable 7-calendar-day moving average to each trend plot.
- Show the seven most common emotions in Composition over time without an aggregated category.
- Calculate each period?s percentages from the seven displayed emotions only.

# 1.7.6

- Filter Common Emotions by the selected preset or custom date range.
- Add a range-aware stacked Composition over time chart with exact period details.

# 1.7.5

- Add Custom trend range with inclusive date inputs, validation and empty state.

# 1.7.4

- Detect filename dates across included folders.
- Preserve previous creation-date history separately, with distinct new record identities and interrupted-write recovery.
- Exclude outdated source membership from current charts.

# Changelog

## 1.7.3

- Update the average-score and Days scored tiles above the chart to reflect the selected trend window; keep history unfiltered.

## 1.7.2

- Add 7-day, 14-day, and 60-day trend windows and open the chart at 14 days by default.

## 1.7.1

- Draw each metric as a solid line with a matching legend and clearer selected-day values.
- Reduce point clutter in dense histories and highlight the selected day in each plot.
- Break a metric's line at explicitly missing scores, while retaining calendar spacing and all recorded points.

## 1.7.0

- Separate the four series into aligned plots and add average intensity to the summary.
- Space trend points by calendar date and add 30-day, 90-day, 365-day and full-history windows.
- Explore exact recorded-day scores with a keyboard/touch slider or by selecting the chart.
- Preserve series visibility settings and explain that lines connect observations rather than estimate missing days.


## 1.6.0 — 2026-10-27

- Enable the plugin on Android and iPhone as well as desktop; local analysis works without Node.js or a network connection.
- Add a masked Groq key field backed by Obsidian secret storage (Obsidian 1.11.4+), keeping keys out of plugin data and preserving desktop environment keys.
- Resume opted-in automatic recovery after app foreground/online events, respecting retry pauses and opt-out; skip automatic analysis while the mobile app is hidden.
- Treat lost network connections as transport failures, without repeating structured-output retries.
- Improve touch targets and mobile settings inputs; verify Android Chromium and iPhone WebKit portrait/landscape layouts.
- Refresh the README banner, description and mobile installation guide. Existing records and analysis preferences are preserved.

## 1.5.5 — 2026-10-18

- Add optional offline trained Moodring classifier for text-only emotion comparisons, with clear abstention and source limits.
- Preserve all Groq scoring, consent and caches while enriching unchanged dates without remote reanalysis.
- Validate model inputs, bound saved metadata, document provenance and provide reproducible model release asset.

## 1.5.4 — 2026-10-18

- Add GoEmotions-guided Groq interpretation with contextual and attribution safeguards.
- Integrate offline VADER 1.1.3 for local mood polarity, preserving the existing auxiliary scores and low confidence.
- Version caches, bundle the Apache-2.0 notice, document limitations and add regressions.

## 1.5.3 — 2026-10-16

- Exempt dates when the assessment explicitly reports no emotional evidence or no text for analysis: no mood, energy, connection or intensity score, chart points, averages or emotion counts.
- Reclassify existing saved records without another Groq request and refresh generated entry files through the recoverable writer.
- Preserve low-confidence but valid emotional assessments. Add classification, Groq, history and chart regressions.


## 1.5.2 — 2026-10-16

- Revert the plugin implementation to the 1.2.9 release, removing all functional changes from 1.3.0–1.5.1.
- Keep the existing plugin identity; update release metadata to 1.5.2 and retain prior changelog entries.
- Warn that data and pending-job compatibility with later versions needs verification. See `docs/RELEASE_NOTES_1.5.2.md`.

## 1.5.1 — 2026-10-16

- Repair unique source quotations when Groq changes only spacing or typography; preserve exact source text in saved evidence.
- Fix trimmed quotation offsets and reject supported scores if normalized evidence disappears.
- Treat malformed analysis as a date-specific output issue, keep diagnostic codes visible on the dashboard, and preserve other completed chunks.
- Respect remaining daily requests when selecting three workers; remove a quadratic passage lookup during source preparation.

## 1.5.0 — 2026-10-16

- Replace verbose Groq chunk output with compact grounded evidence and low GPT-OSS reasoning; normally one request, at most one necessary correction.
- Run independent chunks with up to five workers, reserve estimated tokens against reported quota and preserve server retry pauses.
- Reuse validated pending chunks after exact fingerprint verification; reduce checkpoint writes and dashboard redraws.
- Continue productive Resume pending batches immediately within the saved per-batch character cap; add Stop analysis and request/token/quota telemetry.
- Measure a 92.4% wall-time reduction on a synthetic 10-chunk batch and about 77% on the small-entry median against 1.4.1. Pass all 57 score checks across three regression runs with zero unsupported scores.
- Preserve prior records, source scope, provider consent, current settings, strict quotation validation and serialized recoverable commits.

## 1.4.1 — 2026-10-16

- Continue independent chunks after invalid provider output or a cooling chunk; preserve validated work and existing results.
- Keep ordinary character-budget continuation at a one-minute delay and track failure backoff per chunk.
- Add pending-only resume, live checkpoint counts and retry/continuation times; preserve provider-wide pauses and source/data caps.
- Cover 68-chunk recovery across reloads, storage failures, rate limits and cancellation with regression tests.

## 1.3.2 — 2026-10-15

- Retain emotionally charged commentary, second-person address and clipped material as explicitly labeled textual intensity without assigning personal mood, energy or connection from that material.
- Recover misplaced evidence containers in JSON fallback without altering claims; give format retries validation guidance.
- Leave contradictory numeric axes unscored while preserving other grounded evidence and explaining the omission.
- Review every empty assessment once, including wording outside local English rules, and retain validated emotion labels omitted from the top-level list.
- Use medium reasoning effort for supported GPT-OSS models; keep the selected model and existing request limits.
- Add synthetic regressions, persistence/history isolation and responsive textual-evidence checks.

## 1.3.1 — 2026-10-15

- Fix false emotional exclusions for reflective writing, indirect expression, blockquotes and prose mindmaps.
- Remove positive-proof lexical gating of provider interpretations while retaining source matching.
- Add one bounded empty-evidence recheck and focused recall regressions.

## 1.3.0 — 2026-10-15

- Replace global lexical frequency scoring with contextual, concept-based evidence and independent nullable score axes.
- Distinguish personally experienced affect from quoted/attributed/negated/hypothetical feelings and intellectual discussion.
- Preserve mixed emotions, activation/depletion coexistence, explicit temporal change and unresolved contradictions; detect selected sarcasm conservatively.
- Anchor explicit needs, situational associations and self-reported recurrence to source quotations; add local, scope-compatible historical comparisons.
- Validate new provider evidence and direction, cap confidence, and generate bounded explanations from supported signals.
- Surface evidence/context in Markdown and dashboard, including unscored entries; document sensitive quotation storage.
- Add challenge/public-journal benchmarks, counterfactuals, persistence/provider/history regressions and browser coverage. Preserve consent, recovery, compatibility and source indexing.

## 1.2.9 — 2026-10-13

- Recover staged analysis results across Markdown/JSON storage interruptions; serialize plugin data saves and preserve concurrent user edits.
- Complete lifecycle and epoch cancellation, coordinate provider sample checks, and report cancelled scan work.
- Validate persisted settings and vault paths; invalid scope input now fails closed.
- Fingerprint analyzer semantics and index vault discovery once per full scan.
- Preserve legacy and creation-date histories together with additive identities.
- Bound provider narrative text and prevent Markdown links, embeds, images and HTML from becoming active content.
- Verify functional, responsive layout, synthetic interruption/restart and native Obsidian behavior. See `docs/RELEASE_NOTES_1.2.9.md`.

## 1.2.8

Add vault-relative include/exclude folder rules with exclusions taking precedence. Continue to group source notes by local creation timestamp and preserve earlier history. See `docs/RELEASE_NOTES_1.2.8.md`.

## 1.2.7

Add persistent keyboard-accessible show/hide controls for Mood, Energy, Connection, and Intensity in the chart legend.

## 1.2.6

Fix Groq emotion-label rejection, isolate unreadable/invalid date groups, and persist automatic retries with backoff and startup catch-up. Preserve prior results, global rate limits, and opt-in defaults. See `docs/RELEASE_NOTES_1.2.6.md`.

## 1.2.5 — 2026-10-07

- Plot intensity alongside mood, energy, and connection on the trend chart using saved 1–5 scores.
- Add a purple intensity trace with a distinct dash-dot pattern, legend, tooltips, and accessible chart description.
- Verify missing scores, plotted values, light/dark themes, and responsive layouts.

## 1.2.4 — 2026-10-06

- Make Groq-enabled analysis provider-only; failures and pauses leave records pending instead of generating new local-fallback scores.
- Include every saved legacy-date record in Groq scans and analyze it from its original saved notes while preserving its legacy date.
- Keep existing records unchanged when Groq fails and clearly report groups still pending.

## 1.2.3 — 2026-10-05

- Retry saved legacy local-fallback entries instead of limiting recovery to current creation-date groups.
- Read each legacy entry's original saved source notes and retain its legacy date basis and stored entry path.
- Add a focused Retry fallback entries command/button so successful Groq results need not be rerun.
- Distinguish Groq connectivity from cached fallback history awaiting reanalysis.
- Preserve existing results when sources are missing/empty or Groq retries fail; honor new provider pauses.
- Add focused legacy-recovery and responsive-button regressions.

## 1.2.2 — 2026-10-03

- Remove horizontal scrolling from the dashboard: replace the wide daily table with wrapping, source-linked history cards.
- Fit trend charts to the actual Obsidian pane, keep readable labels, and redraw automatically on pane resize.
- Use pane-width container queries for controls, statistics, emotion bars, and plugin settings, including long text.
- Replace only the exact Base embed in plugin-owned dashboards with an optional link; preserve all other writing and the Base itself.
- Add narrow-pane, enlarged-text, dense-history, empty-state, interaction, observer-cleanup, and safe-migration regressions.
- Include the previously staged 1.2.1 Groq recovery fixes below.

## 1.2.1 — 2026-10-03

- Remove the JSON-schema field rejected by Groq strict output and use supported GPT-OSS reasoning settings.
- Retry completion-limit exhaustion with a larger response budget and reject incomplete analysis objects.
- Fix explicit retries, honor provider Retry-After, serialize date analysis, and retry unchanged local results when Groq can recover.
- Report the current scan's results, distinguish intentional local analysis from provider fallback, and avoid saving provider response bodies.
- Add a sample-text Groq connection check and a dark-mode status panel.

## 1.2.0 — 2026-10-02

- Group every Markdown note by the local calendar day of Obsidian's file-creation timestamp, across all folders and filenames.
- Reanalyze changed notes within their creation-date group and exclude generated history and trash files.
- Preserve records from previous filename/frontmatter date grouping and label them as legacy.
- Remove the obsolete Daily-folder scope settings and explain timestamp grouping in the dashboard and methodology.

## 1.1.2 — 2026-10-02

- Prevent startup load failures when Obsidian has not indexed existing output folders yet.
- Defer generated-file setup until the vault layout is ready and safely handle confirmed folder-creation races.

## 1.1.1 — 2026-10-02

- Improve dark-mode contrast and adapt surfaces, borders, and chart grids to the active Obsidian theme.
- Make Groq opt-in and off by default; pin key lookup to GROQ_API_KEY.
- Default to manual, local analysis and limit dated-note discovery to the configured Daily folder.
- Add an explicit setting for including date-named notes and date aliases outside that folder.
- Protect unrelated notes at generated entry paths with an ownership marker and a conflict-safe filename.
- Migrate the older reviewed-backfill source label and replace private-derived test data with synthetic fixtures.

## 1.1.0 — 2026-10-01

- Add automatic analysis for created, edited, renamed, and deleted dated notes.
- Add Groq structured-output analysis with JSON-mode and plain-JSON recovery.
- Add deterministic, clearly labeled local fallback analysis.
- Add native Obsidian mood-entry notes, Base table, and trend dashboard.
- Add mood, energy, connection, intensity, emotions, confidence, and provenance.
- Add source hashing and duplicate-date consolidation.
- Add a complete dark theme, responsive layout, sticky table navigation, keyboard focus states, and non-color chart line patterns.
- Delay vault event registration until Obsidian's layout is ready.
- Bundle the complete runtime into one release `main.js`.
## 2.3.1

When a day exceeds the character limit, analysis now shares the available space across source notes. Generated Markdown lists the folder in each source link.

