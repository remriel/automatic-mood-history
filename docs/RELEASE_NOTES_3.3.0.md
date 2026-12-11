## Local-only days and transparent scoring

- Hidden Obsidian and HTML comments are removed before paragraph deduplication and analysis. For older saved days with changed input containing comments, background replacement waits for a manual scan. Preview a day from **Notes & analysis** before running **Analyze changed**.
- Save **Local-only folders** or set the **mood-local-only** checkbox property to true. One matching included note keeps that entire day offline, including retries. Existing saved results remain until refreshed. These rules apply to this plugin only.
- Preview the filtered input, source paths and potential user prompt without sending anything. Optional sampling includes the beginning, middle and end of long notes. New results show character coverage.
- The local analyzer uses Morning Pages Analytics 0.7.0 rules, reduces the influence of repetition and leaves days without feeling cues unscored. Unsupported components on otherwise scored days use labeled midpoint estimates. Hide fallback scores from trends in settings.
- Set **My mood** under Signals and source notes to compare your rating with the original score. Ratings stay in plugin settings across reanalysis and are separate from monthly exports. Morning Pages Analytics 0.7.0 can compare the two histories locally.
