# A04 — The Fox and the Grapes: design.md

## Theme (Aesop, fixed at A01)

Bright vivid 3D-rendered storybook illustration: saturated colours, blue sky and
green meadow, rounded forms, big-eyed cute animals, soft shading, clean bright
mood. Same theme as A01–A03 for all 50 Aesop stories (A01–A50).

## Characters

- **Fox** — young fox, orange fur, white chest and belly, big bushy tail with a
  white tip, big friendly eyes, pointed ears.
- **Grapes** — fat bunch of ripe purple grapes on a short green vine stem with
  two leaves and curling tendrils.

## Files (13, guide total)

| File | Size (px) | Bytes | Cap |
| --- | --- | --- | --- |
| bg-01.webp | 1280 × 853 | 147,974 | 150 KB |
| bg-02.webp | 1280 × 853 | 147,216 | 150 KB |
| fox_idle.webp | 640 × 588 | 30,128 | 30 KB |
| fox_walk.webp | 640 × 532 | 30,210 | 30 KB |
| fox_stretch.webp | 503 × 635 | 30,590 | 30 KB |
| fox_jump.webp | 512 × 418 | 30,130 | 30 KB |
| fox_tumble.webp | 640 × 418 | 30,074 | 30 KB |
| fox_sit.webp | 512 × 438 | 30,130 | 30 KB |
| fox_glare.webp | 640 × 615 | 30,504 | 30 KB |
| fox_march.webp | 640 × 546 | 30,426 | 30 KB |
| grapes_hanging.webp | 435 × 640 | 30,336 | 30 KB |
| grapes_swaying.webp | 448 × 430 | 30,614 | 30 KB |
| grapes_untouched.webp | 436 × 640 | 30,532 | 30 KB |

Backgrounds: sunny garden (bg-01), old tree with a grape vine (bg-02).
Empty places, no animals, no text. Note: the vine in bg-02 carries small green
(unripe) bunches as scenery; the story's ripe purple bunch is the separate
grapes object layer.

## Method

- Generated with Mu's image generation; actor references (fox-idle,
  grapes-hanging) used for pose consistency across the story.
- Backgrounds: resized to max width 1280, WebP, quality stepped down from 80
  until under the 150 KB cap.
- Actors/objects: background removed with rembg (u2netp model), transparent
  bounding box trimmed with 8 px padding, max side reduced (640 → 512 → 448 →
  384 → 320 → 256) and WebP quality stepped down until under the 30 KB cap.
  All actor/object files are RGBA with a transparent background.
- fox-tumble and fox-sit carry a small grass patch at their feet from the
  source image; it stays as part of the layer (same as earlier stories).
- No text in any image.

## Verification (2026-12-07)

- 13/13 files, all within caps (backgrounds ≤ 150 KB, actors/objects ≤ 30 KB).
- All actor/object files have an alpha channel.
- Composite checks: fox stretching toward the grapes on bg-02, and the marching
  and glaring fox on bg-01 — clean edges, no white halo, no visible compression
  artefacts at display size.
