# 2. Index project categories instead of projects

Status: Accepted

## Context

Games are presented as single-thumbnail cards linking to itch.io, while CAD and construction projects are image-heavy and need a showcase viewer. A flat per-project index no longer fits both presentations.

## Decision

The overview lists categories only: "Games" plus every unique `category` in `src/data/constructions.js`. Each tile scrolls to its category section. Construction entries render as showcase cards with a large image viewer and a thumbnail rail, with thumbnails generated at build time by vite-imagetools.

## Consequences

New categories appear automatically once a construction entry uses them. Category anchors are derived from one shared helper, so overview links and section ids stay in sync. Individual projects are no longer linked from the overview.
