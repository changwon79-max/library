# A01 — The Tortoise and the Hare: design.md

## Theme (Aesop, fixed at A01)

Bright vivid 3D-rendered storybook illustration: saturated colours, blue sky and
green meadow, rounded forms, big-eyed cute animals, soft shading, clean bright
mood. This theme is fixed for all 50 Aesop stories (A01–A50).

## Characters

- **Hare** — brown rabbit, big long ears, long legs, cream belly, big friendly eyes.
- **Tortoise** — small tortoise, green patterned shell, big kind eyes, light green skin.
- **Crowd** — small woodland animals cheering: grey rabbit, red squirrel, blue bird, hedgehog.

## Files (12, guide total)

| File | Size (px) | Bytes | Cap |
| --- | --- | --- | --- |
| bg-01.webp | 1280 × 853 | 141,052 | 150 KB |
| bg-02.webp | 1280 × 853 | 133,298 | 150 KB |
| bg-03.webp | 1280 × 853 | 150,254 | 150 KB |
| hare_idle.webp | 300 × 640 | 29,078 | 30 KB |
| hare_run.webp | 448 × 427 | 30,664 | 30 KB |
| hare_sleep.webp | 640 × 402 | 30,062 | 30 KB |
| hare_boast.webp | 299 × 640 | 29,954 | 30 KB |
| hare_startled.webp | 250 × 640 | 29,912 | 30 KB |
| tortoise_idle.webp | 640 × 495 | 30,440 | 30 KB |
| tortoise_walk.webp | 640 × 577 | 29,896 | 30 KB |
| tortoise_win.webp | 531 × 640 | 30,238 | 30 KB |
| crowd_cheer.webp | 511 × 271 | 29,926 | 30 KB |

Backgrounds: sunny meadow (bg-01), race track through the field (bg-02),
shady oak tree (bg-03). Empty places, no animals, no text.

## Method

- Generated with Mu's image generation; actor references (hare-idle, tortoise-idle)
  used for pose consistency across the story.
- Backgrounds: resized to max width 1280, WebP, quality stepped down from 80
  until under the 150 KB cap.
- Actors/objects: background removed with rembg (u2netp model), transparent
  bounding box trimmed with 8 px padding, max side reduced (640 → 512 → 448 → 384)
  and WebP quality stepped down until under the 30 KB cap. All actor files are
  RGBA with a transparent background.
- No text in any image.

## Verification (2026-12-07)

- 12/12 files, all within caps (backgrounds ≤ 150 KB, actors ≤ 30 KB).
- All actor files have an alpha channel.
- Composite check: hare + tortoise on bg-01 and hare asleep on bg-03 — clean
  edges, no white halo, no clipped ears or fur.
- Processing note: the first run used the default u2net model and was killed by
  the VM running out of memory; the retry used the 4.5 MB u2netp model with
  images downscaled to 1024 px before segmentation, and passed 12/12.
