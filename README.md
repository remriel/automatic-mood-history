# Automatic Mood History

**See how your mood changes across the notes you already write.**

Automatic Mood History turns dated Markdown notes into a mood dashboard inside Obsidian Desktop. Compare mood, energy, connection, and intensity over time, then open a recorded day to see the scores and emotions behind the trend.

**[Download for Obsidian Desktop](https://github.com/remriel/automatic-mood-history/releases/latest)** · [Installation](#requirements-and-installation) · [Privacy](PRIVACY.md)

![Obsidian Desktop with journal folders for 2022–2025 beside monthly Mood and Energy trends](assets/plugin-trend.png)

- **Spot patterns at your own pace.** Start with two weeks, zoom out to a year, or choose your own dates. Show only the metrics you care about.
- **Keep your journal in your vault.** Local analysis works offline without an API key. Cloud analysis is optional and runs only after you enable it.
- **Choose what gets analyzed and saved.** Set folder rules, configure automatic scans, and use the dashboard alone or keep daily or monthly Markdown notes.

*Captured in Obsidian Desktop with a demo vault of 1,414 fictional journal notes dated 2022–2025.*

## Requirements and installation

Use the Obsidian desktop app on Windows, macOS, or Linux, version 1.5.0 or later. Saving an API key in Obsidian requires version 1.11.4 or later.

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/remriel/automatic-mood-history/releases/latest).
2. Copy all three files into `.obsidian/plugins/automatic-mood-history/` inside your desktop vault.
3. Restart Obsidian Desktop and enable **Automatic Mood History** under **Settings → Community plugins**.

## Explore your history

1. Open **Notes & analysis** in plugin settings and choose which folders to scan. Choose **Include specific folders** to restrict analysis to folders you list.
2. Run **Automatic Mood History: Open mood history dashboard** from the command palette and select **Analyze changed**.
3. Choose a chart range, then select a day to see its recorded scores and emotions. Expand a month under **Day by day** to read summaries and open the source notes.

![Daily Mood and Energy scores over 30 days, with a break on the missing day](assets/plugin-month.png)

Folder rules include subfolders. Enter one vault-relative folder per line and use / for notes in the vault root. A blank include list pauses analysis. Notes with the same detected date contribute to one daily result. Undated filenames use the local creation date. Use **Ambiguous numeric dates** to set a filename convention. **Year–month–day** reads `24-03-04` as March 4, 2024, with two-digit years in the 1969–2068 window. Four-digit year-first dates work automatically.

## Customize the plugin

Use the shortcuts at the top of Settings to jump to Notes & analysis, Dashboard, Cloud provider, or History & storage. Dashboard preferences set the opening range, scale, grouping, and rolling average. You can choose the chart height, visible series, and dashboard sections. Chart controls let you change the current view during use.

Notes & analysis controls the scan scope, filename dates, startup behavior, and analysis limits. Cloud provider groups credentials, consent, connection testing, and fallback retries. History & storage groups output, export, recovery, and reset.

## Reading the trend chart

Mood, Energy, Connection, and Intensity overlap on one chart. Mood and Energy are visible by default. Use the series buttons to show or hide each metric. **Shared Detail** scales the shared Y-axis to the visible scores within the selected dates. The labels are scores out of 10. Select **Full scale (1–10)** for fixed bounds. A ring marks the latest actual score when it falls inside the selected range. Selecting another day updates the explorer.

Automatic grouping shows daily scores for 7 to 90 days, Monday-based weekly groups for 180 days and 1 year, and calendar months for 2 years, 3 years, and All. The 2-year and 3-year options show 730 and 1,095 inclusive days, ending at the existing latest-history anchor. Rolling average starts on Automatic. With Automatic, the 60- and 90-day views add a 7-calendar-day mean and the 1-year view adds a 30-calendar-day mean. Use **Custom** for your own dates, or set **Group by** and **Rolling average** independently.

Rolling means use only scores within the selected dates. An aggregated rolling point ends on the last scored day for its metric in that period. Empty periods break the lines. Shaded bands show the middle 50% of grouped scores. Small dots preserve recorded extremes at their actual dates.

Earlier 1–5 scores display on the 1–10 chart while their original values stay in saved history and recovery data. Days with insufficient evidence can appear in history without a chart point.

Filter by **Scoring method** to compare the same analyzer, model, and original scale. Use **Explore period** and **Recorded date** for coverage, recorded scores, and emotions.

### Find a day without scanning the whole chart

The Trend heading counts scored days in the current window. **Filtered** days have scores hidden by your scoring method or fallback settings. **Insufficient evidence** means the notes did not support a score. **Missing** means there is no eligible result for that date.

Under the chart, choose a visible metric in **Jump to a day**. Select **High**, **Low**, **Biggest shift** or **Latest** to see the individual day and open its source notes. Grouping and smoothing do not change these shortcuts. High and low use displayed daily scores, which can include multiple methods if you choose All methods. Biggest shift selects the later of two consecutive dates with the largest nonzero score change for the same analyzer, model and original scale. Ties select the most recent date. Shortcuts without enough data disappear. The scores describe signals in notes, not a diagnosis or an explanation of what caused a change.

Focus the chart and use Left/Right to step through scored days, skipping gaps. Home and End select the first and last scored days in the range. The shortcuts follow the day explorer visibility setting.

## Monthly notes

With **Monthly notes** selected, each saved analysis updates its month. A completed scan also checks every month against saved history, even if the analysis found no changed notes. If a generated monthly note contains edits, the plugin saves and verifies an exact copy in **Preserved monthly notes** before refreshing the regular month. An unrelated file, an unreadable recovery block, or an export with newer or missing history stays in place for review.

## Choose an API provider

In **Settings → Automatic Mood History**, choose **API provider** and the matching key method:

- Set that provider's environment variable from the table before launching Obsidian. The environment key takes precedence over a saved key.
- On Obsidian 1.11.4 or later, enter the key in the masked provider key field and select **Save key**. Obsidian keeps keys in its secret storage. Configure a key on each desktop installation where you use cloud analysis.

Saving a key does not send notes or enable cloud analysis. Confirm that the model ID is available to your API account, then enable analysis for the selected provider. Switching providers turns analysis off until you enable it again. On the dashboard, **Check** followed by the provider name sends a fictional sample. **Analyze changed** sends eligible journal text.

| Provider | Default model | Desktop environment key |
| --- | --- | --- |
| Groq | `openai/gpt-oss-20b` | `GROQ_API_KEY` |
| OpenAI | `gpt-5.4-mini` | `OPENAI_API_KEY` |
| Anthropic Claude | `claude-haiku-5-5` | `ANTHROPIC_API_KEY` |
| Google Gemini | `gemini-3.5-flash-lite` | `GEMINI_API_KEY` |
| DeepSeek | `deepseek-flash` | `DEEPSEEK_API_KEY` |

Switching providers turns cloud analysis off. Each provider remembers its model and uses its own key. Existing Groq installations keep their configuration. Offline analysis uses Morning Pages word lists. If a cloud request fails, the plugin uses its existing local fallback and retry rules. It only contacts the selected service.

- Hidden Obsidian and HTML comments are removed before paragraph deduplication and analysis. For older saved days with changed input containing comments, background replacement waits for a manual scan. Preview a day from **Notes & analysis** before running **Analyze changed**.
- Save **Local-only folders** or set the **mood-local-only** checkbox property to true. One matching included note keeps that entire day offline, including retries. Existing saved results remain until refreshed. These rules apply to this plugin only.
- Preview the filtered input, source paths and potential user prompt without sending anything. Optional sampling includes the beginning, middle and end of long notes. New results show character coverage.
- The local analyzer uses Morning Pages Analytics 0.7.0 rules, reduces the influence of repetition and leaves days without feeling cues unscored. Unsupported components on otherwise scored days use labeled midpoint estimates. Hide fallback scores from trends in settings.
- Set **My mood** under Signals and source notes to compare your rating with the original score. Ratings stay in plugin settings across reanalysis and are separate from monthly exports. Morning Pages Analytics 0.7.0 can compare the two histories locally.

Past results keep their original analyzer. Use **Retry fallback entries** to revisit locally scored days or **Reanalyze all notes with selected provider** for a deliberate full rescan.

## Verify a source build

From the repository checkout with Node.js 20 or newer, run:

```
npm ci
npx playwright install chromium
npm test
npm run test:layout
npm run audit:release
```

On Linux, use `npx playwright install --with-deps chromium` when system browser dependencies are missing. The layout suite uses fictional data in desktop Chromium, including narrow panes, light and dark themes, keyboard controls, and 200% text. See [native desktop QA](docs/NATIVE_QA.md) for checks in a disposable Obsidian vault.

[Privacy and data handling](PRIVACY.md) · [Release history](https://github.com/remriel/automatic-mood-history/releases) · [MIT license](LICENSE)
