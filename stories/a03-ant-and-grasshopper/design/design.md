# A03 — The Ant and the Grasshopper: design.md

## Theme (Aesop, fixed at A01)

Bright vivid 3D-rendered storybook illustration: saturated colours, blue sky and
green meadow, rounded forms, big-eyed cute animals, soft shading, clean bright
mood. Same theme as A01/A02 for all 50 Aesop stories (A01–A50).

Dry-season adaptation (per Won, 2026-12-04): no winter or snow — the rains end,
the meadow turns dry and brown, dust rises in the hot wind.

## Characters

- **Ant** — small brown ant, big friendly eyes, warm smile, two curved antennae,
  six thin legs, shiny brown three-segment body.
- **Grasshopper** — green grasshopper, big friendly eyes, gentle smile, long bent
  hind legs, folded wings, two thin antennae, bright green body.
- **Grain** — golden wheat kernels: one large kernel carried, a stored heap,
  a shared bowl.

## Files (19, guide total)

| File | Size (px) | Bytes | Cap |
| --- | --- | --- | --- |
| bg-01.webp | 1280 × 960 | 133,040 | 150 KB |
| bg-02.webp | 1280 × 853 | 88,426 | 150 KB |
| bg-03.webp | 1280 × 853 | 109,114 | 150 KB |
| bg-04.webp | 1280 × 960 | 110,994 | 150 KB |
| ant_idle.webp | 497 × 512 | 30,432 | 30 KB |
| ant_carry.webp | 400 × 512 | 30,320 | 30 KB |
| ant_work.webp | 512 × 445 | 30,226 | 30 KB |
| ant_teach.webp | 307 × 512 | 30,522 | 30 KB |
| ant_share.webp | 479 × 512 | 30,280 | 30 KB |
| grasshopper_idle.webp | 512 × 468 | 30,238 | 30 KB |
| grasshopper_sing.webp | 511 × 486 | 30,466 | 30 KB |
| grasshopper_dance.webp | 512 × 492 | 30,594 | 30 KB |
| grasshopper_hungry.webp | 512 × 391 | 30,048 | 30 KB |
| grasshopper_knock.webp | 499 × 640 | 30,432 | 30 KB |
| grasshopper_eat.webp | 512 × 476 | 30,280 | 30 KB |
| grasshopper_promise.webp | 371 × 640 | 29,570 | 30 KB |
| grain_carried.webp | 294 × 640 | 18,950 | 30 KB |
| grain_stored.webp | 640 × 383 | 30,304 | 30 KB |
| grain_shared.webp | 640 × 341 | 30,642 | 30 KB |

Backgrounds: sunny meadow (bg-01), dry brown meadow (bg-02), ant nest entrance
(bg-03), cosy ant nest interior (bg-04). Empty places, no insects, no text.

## Method

- Generated with Mu's image generation; actor references (ant-idle,
  grasshopper-idle) used for pose consistency across the story.
- Backgrounds: resized to max width 1280, WebP, quality stepped down from 80
  until under the 150 KB cap.
- Actors/objects: background removed with rembg (u2netp model), transparent
  bounding box trimmed with 8 px padding, max side reduced (640 → 512 → 448 →
  384 → 320 → 256) and WebP quality stepped down until under the 30 KB cap.
  All actor/object files are RGBA with a transparent background.
- grasshopper-knock was regenerated without the wooden door in the first
  version, so the layer stays actor-only (the nest entrance is bg-03).
- No text in any image.

## Verification (2026-12-07)

- 19/19 files, all within caps (backgrounds ≤ 150 KB, actors/objects ≤ 30 KB).
- All actor/object files have an alpha channel.
- Composite checks: ant + grasshopper + grain on bg-01, and ant sharing with
  grasshopper eating on bg-04 — clean edges, no white halo.
- Processing note: the first A03 run was cut short by a VM restart after 10
  files; grasshopper-idle first came out at 37,022 bytes (over cap) and was
  redone at 512 px side, passing at 30,238 bytes.
