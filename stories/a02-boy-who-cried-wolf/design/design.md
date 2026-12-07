# A02 — The Boy Who Cried Wolf: design.md

## Theme (Aesop, fixed at A01)

Bright vivid 3D-rendered storybook illustration: saturated colours, blue sky and
green meadow, rounded forms, big-eyed cute animals and people, soft shading,
clean bright mood. Same theme as A01 for all 50 Aesop stories (A01–A50).

## Characters

- **Boy** — young shepherd boy, short brown hair, big brown eyes, cream tunic
  with brown belt and brown sandals, wooden shepherd's crook.
- **Wolf** — grey wolf, shaggy fur, amber eyes, sly cautious expression.
  Softened cartoon look for young children: no bared fangs, no blood.
- **Villagers** — three village people: man in blue tunic, woman in red dress
  with white apron, older grey-bearded man in brown tunic.
- **Sheep** — four fluffy white sheep, small black legs, cute faces.

## Files (13, guide total)

| File | Size (px) | Bytes | Cap |
| --- | --- | --- | --- |
| bg-01.webp | 1280 × 853 | 149,552 | 150 KB |
| bg-02.webp | 1280 × 853 | 90,304 | 150 KB |
| boy_idle.webp | 302 × 640 | 29,920 | 30 KB |
| boy_shout.webp | 338 × 640 | 29,882 | 30 KB |
| boy_laugh.webp | 306 × 640 | 30,624 | 30 KB |
| boy_mischief.webp | 250 × 640 | 28,728 | 30 KB |
| boy_weep.webp | 294 × 640 | 30,396 | 30 KB |
| wolf_lurk.webp | 640 × 451 | 30,184 | 30 KB |
| wolf_prowl.webp | 512 × 385 | 30,610 | 30 KB |
| villagers_run.webp | 448 × 287 | 30,684 | 30 KB |
| villagers_warn.webp | 384 × 330 | 29,962 | 30 KB |
| sheep_graze.webp | 640 × 249 | 30,086 | 30 KB |
| sheep_scatter.webp | 448 × 279 | 30,558 | 30 KB |

Backgrounds: green hill pasture in daylight (bg-01), same hill at dusk (bg-02).
Empty places, no people, no animals, no text.

## Method

- Generated with Mu's image generation; actor references (boy-idle, wolf-lurk,
  sheep-graze) used for pose consistency across the story.
- Backgrounds: resized to max width 1280, WebP, quality stepped down from 80
  until under the 150 KB cap.
- Actors: background removed with rembg (u2netp model), transparent bounding
  box trimmed with 8 px padding, max side reduced (640 → 512 → 448 → 384)
  and WebP quality stepped down until under the 30 KB cap. All actor files are
  RGBA with a transparent background.
- No text in any image.

## Verification (2026-12-07)

- 13/13 files, all within caps (backgrounds ≤ 150 KB, actors ≤ 30 KB).
- All actor files have an alpha channel.
- Composite check: boy, wolf and sheep on bg-01 — clean edges, no white halo.
