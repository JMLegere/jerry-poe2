# Cache for patch line 1.0

Source material fetched by the agent, saved so later sessions don't fetch it again.

## File layout

`<source>/<slug>.md`, where `<source>` is `poe2db`, `poe2wiki`, `ggg` or another short source name. Each file starts with:

```yaml
---
source_url: https://poe2db.tw/us/...
title: <page title>
licence: CC BY-NC-SA 3.0
patch: 1.0.0
fetched: 2026-12-11
---
```

Then the page's relevant text, converted to Markdown. Leave out navigation, ads and unrelated sections.

## Licences

- **PoE2DB** content is licensed CC BY-NC-SA 3.0 (https://creativecommons.org/licenses/by-nc-sa/3.0/), per the poe2db.tw footer. Cached PoE2DB pages keep that licence and credit PoE2DB through `source_url`.
- **PoE2 Wiki:** its licence was not confirmed on 2026-12-11. Until it is confirmed and compatible, save only a short summary of the facts used, with the link, not the page text.
- **GGG** patch notes and other content not under an open licence: save only a short summary of the facts used, with the link and short quotes, not the full text.

Refetch a file only when the current patch is newer than its `patch`, or when Jeremy asks.
