# Project preview images

Static WebP screenshots for project cards and detail pages. If a file is missing, the site falls back to the illustrated `ProjectVisual` component.

## File format

| Setting | Recommendation |
|--------|------------------|
| Format | **WebP** |
| Aspect ratio | Any (preview **scales to fit** inside the 16∶10 frame; nothing is cropped) |
| Size | **1280×800** or your site’s natural size |
| Quality | ~80–85 |
| Target file size | ~40–120 KB |

## Naming

Place one file per project:

```text
public/assets/project-preview/{slug}.webp
```

The `{slug}` must match `slug` in `src/data/portfolio.ts` (not the display name).

## Asset map

| Project | Slug (filename) | Live demo | Preview file |
|---------|-----------------|-----------|--------------|
| AI Roast Motivator | `ai-roast-motivator` | Yes | `ai-roast-motivator.webp` |
| StudyNotion | `studynotion` | Yes | `studynotion.webp` |
| Interactive Trie Visualizer | `trie-visualizer` | Yes | `trie-visualizer.webp` |
| YT Study Buddy — Full-Stack Study Companion | `yt-study-buddy` | Yes | `yt-study-buddy.webp` |
| API Rate Limiter & LRU Cache Visualizer | `api-rate-limiter-lru-cache` | Yes | `api-rate-limiter-lru-cache.webp` |
| YT Study Buddy Extension | `yt-study-buddy-extension` | No | `yt-study-buddy-extension.webp` |
| Chess (React) | `chess-react` | Yes | `chess-react.webp` |
| Solution Edge | `solution-edge` | Yes | `solution-edge.webp` |
| Topological Sort Visualizer | `topological-sort-visualizer` | Yes | `topological-sort-visualizer.webp` |
| Connect 4 | `connect-four` | Yes | `connect-four.webp` |
| Huck Dunter | `huck-dunter` | Yes | `huck-dunter.webp` |
| DocDrive | `docdrive` | Yes | `docdrive.webp` |

Add or replace `.webp` files in this folder; no code changes are required when the slug already matches.
