# Portfolio content

All entries live in `items/*.md` and belong to the `items` collection defined in
`src/content.config.ts`. The filename supplies the entry ID, so keep filenames
stable to preserve card anchors. Markdown bodies are preserved for longer project
descriptions.

Every entry requires `title`, `type`, `date`, and `media`. All types use the
same schema, with component props inferred through `src/types/content.ts`.

Entries share the same expandable card, grouped in this order: Apps, Web,
Interactions, Games, Icons. Each group sorts by date, newest first. Entries sharing
a date are ordered by ID for a stable display order.

| Type | Group |
| --- | --- |
| `app` | Apps |
| `web` | Web |
| `interaction` | Interactions |
| `game` | Games |
| `icon` | Icons |

Every type accepts either a single image or a single video. Galleries and arrays
of media are not supported. Existing icon entries use their first variant as the
single image; the other image assets remain in `iconography/media`.

Apps includes standalone apps and utilities. Web contains websites and web
experiments. Games includes PotatO'Clock and The Cuckoo's Nest. Filenames remain
stable even when their category changes.

Titles must be nonempty. Shared optional metadata includes
`tagline`, `status` (`active`, `discontinued`, or `archived`), `stack`,
`responsibilities`, `links`, and `press`. Status defaults to `active`; all lists
default to `[]`. Dates use unquoted YAML dates, such as `2024-12-03`.
Tool and responsibility values are enumerated in the schema.

Links contain `label`, `url`, and an explicit `kind` (`site`, `github`, `download`,
or `article`). All links appear in the expanded card. Press entries use the same `label` and
`url` fields without a `kind`. URLs must be absolute.
Unknown fields are rejected, including legacy `name`, `variants`, and media
`image`/`video` fields.

## Media

Image paths and video posters resolve relative to the Markdown file through
Astro's image helper. Video sources must be MP4 files in `item-media`, matching the
asset import in `ProjectCard.astro`. Existing icon images live in
`iconography/media`; that directory is an asset folder, not a separate collection.

```yaml
media:
  type: image
  src: ../item-media/finbar.png
```

```yaml
media:
  type: video
  src: ../item-media/studio-now.mp4
  poster: ../item-media/studio-now-poster.jpg
```

The required app dates use the earliest releases listed in the official release
notes: [Finbar, 2022-12-05](https://www.finbarapp.com/release-notes) and
[Syphon, 2024-09-09](https://syphonapp.com/release-notes). These are the earliest
documented release dates, not confirmed initial launch dates.

Run `npx astro sync` after changing the schema to validate content and regenerate
types. Use `npm run build` and `npm run lint` to check the site.
