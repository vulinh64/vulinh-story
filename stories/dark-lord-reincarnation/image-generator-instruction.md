# Dark Lord Reincarnation Image Creation

These instructions apply to creating or editing character references and illustrated scenes for Dark Lord Reincarnation. Paths below are relative to this story directory.

## Read and inspect before generating

1. Read the requested chapter, including its existing image links, to establish the exact moment, cast, setting, clothing, props, and emotional tone.
2. Read the relevant `misc/char_*.md` files. Use `misc/characters_index.md` to locate references, and consult personality and lore documents when relevant. This support material is reference-only and is not rendering input. The index describes itself as current through chapter 14; check the actual chapter for later developments.
3. Visually open each relevant character reference and any required weapon reference. Filenames alone are not sufficient evidence of appearance.
4. Inspect the existing scene when editing it or matching its continuity. Supply the selected images to the image-generation tool as references; do not rely solely on a text description or remembered appearance.
5. Use the available image-generation skill and supported image tool for raster generation or edits. Follow its reference-input requirements.

## Reference map

| Character         | Reference images under `images/characters/`                                            |
|-------------------|---------------------------------------------------------------------------------------|
| Matthias          | `matthias-anime-portrait.png`                                                         |
| Belial            | `belial-anime-portrait.png`, `belial-full-front.png`, `belial-full-back.png`          |
| Astreal           | `astreal-anime-portrait.png`, `astreal-full-front.png`, `astreal-full-back.png`       |
| Aki               | `aki-anime-portrait.png`, `aki-gungnir-pose.png`                                      |
| Yuki              | `yuki-anime-portrait.png`, `yuki-holy-sword-pose.png`                                 |
| Joseph            | `joseph-anime-portrait.png`                                                           |
| Sylvia            | `sylvia-anime-portrait.png`                                                           |
| Rungon            | `rungon-full-body.png`                                                                |
| Elizabeth Bathory | `elizabeth-bathory-full-body.png`                                                     |

Weapon references are in `images/characters/`:

| Weapon | Wielder | Canonical reference |
|--------|---------|---------------------|
| Sun Blade | Matthias, Joseph | `sun-blade-reference.png` |
| Strauss Holy Sword | Yuki | `strauss-holy-sword-reference.png` |
| Gungnir | Aki | `gungnir-reference.png` |
| Cross-tipped staff | Belial | `belial-crossed-tipped-staff.png` |
| Golden tomahawk | Astreal | `astreal-golden-tomahawk.png` |

Use the canonical weapon reference whenever that weapon is visible. Preserve its silhouette, material, distinctive detailing, and intended wielder; do not substitute a generic weapon. Check chapter context and lore for whether a weapon is present at all.

Scene illustrations are in `images/scenes/`, named `chapter-NN-description.png`. Discover current files instead of assuming this inventory is exhaustive.

## Image style

- Use `images/scenes/chapter-04-sofa.png` as the primary rendering-style reference. Open it and supply it alongside the relevant character references when generating images.
- Match its textured anime illustration: fine, slightly irregular linework, detailed hair strands, angular painterly folds and shading, and richly textured surroundings. A little noise and a somewhat pixelated finish are acceptable parts of the established look; preserve that texture instead of polishing everything into smooth gradients.
- Keep characters and backgrounds consistent in texture, detail, and lighting. Avoid the glossy, airbrushed smoothness of the `v2` sheets. Do not exaggerate the texture into heavy noise or deliberate pixel art.
- Adapt the lighting and palette to the requested scene. The sofa image establishes rendering style, not a requirement for warm indoor lighting or its composition in every image.

## Character consistency

- Preserve the established anime illustration style, facial identity, apparent age, proportions, hair shape and color, eye color, and identifying costume details.
- For Belial and Astreal, use the `v2` front/back sheets for body proportions and dress construction only; their smooth rendering is not the target style. Use portraits for supporting facial identity and `images/scenes/chapter-04-sofa.png` for rendering style. An explicit user-selected reference takes precedence.
- Belial and Astreal are identical twins: match their facial structure, height, and proportions. Belial has long blonde hair, emerald-green eyes, and a white dress. Astreal has a silver bob just below the jaw, ruby-red eyes, and a black dress of the same cut. Both are pale and were 19 at immortality; depict them as young adults.
- Belial's warmth and expressiveness and Astreal's straight posture, restraint, and dry humor should inform expressions and gestures without overriding the depicted moment.
- Use the chapter to determine temporary changes such as tied-back hair, alternate clothing, injuries, and carried items. Reference-sheet poses and bare feet are not requirements for every scene.
- Keep present-day Matthias distinct from his former incarnation. Do not import later powers, equipment, relationships, or training into earlier chapters.
- Current user instructions govern deliberate changes. Otherwise, use chapter text for events and scene-specific details, character documents for identity, and character images for visual continuity. If sources materially conflict, identify the conflict instead of silently blending incompatible designs.
- If information necessary for a canonical image is missing (for example, an unreferenced weapon design, unclear cast, costume, setting, or moment), do not silently establish it as continuity. Ask the user for direction when the choice would materially affect the asset. For non-material gaps, state the reasonable assumption used.

## Compose the image

- Build the prompt around one specific story moment. State the visible cast, each person's appearance, position, action, gaze, and expression separately to prevent traits or props from transferring between characters.
- Specify framing, camera angle, setting, time of day, lighting, and atmosphere. Match an existing image's dimensions or aspect ratio when replacing it unless the user requests a change.
- Keep faces and important interactions readable. Use perspective appropriate to the established relative heights.
- Preserve weapon silhouette, materials, and distinctive details from its reference. Check hand placement and grip.
- Do not add unrequested characters, text, watermarks, costumes, supernatural features, or decorative equipment unsupported by the scene.
- For edits, state both the requested change and the identity, composition, or setting details that need to remain consistent.

## Chapter 02 example

`chapters/chapter-02.md` already embeds `/img/scene/chapter-02-astreal-arrival.png`. That illustration depicts Astreal alone at the building gate at night, wearing her black dress with her hands held in front of her.

For an arrival illustration, read the opening passage and use Astreal's references. Add Matthias and Belial only if the intended framing includes their approach. Keep Astreal's silver bob, ruby eyes, identical-twin facial structure, and composed sentry-like bearing. The existing illustration's environmental details are visual precedent; do not assume every background detail is established by the prose.

## Save and verify

- Save character and weapon references under `images/characters/`, and chapter scenes under `images/scenes/`. Use descriptive lowercase hyphenated PNG filenames consistent with existing files.
- Preserve existing references and scenes unless replacement is requested. Save a distinct variant for exploratory work; do not declare a new variant canonical without user direction.
- Open the generated image before delivery. Check identity, twin distinctions, cast count, anatomy, hands, prop ownership, clothing, scene accuracy, framing, and unintended text. Compare its rendering with the sofa style reference, including texture and whether characters blend naturally with the background. Correct visible failures before calling the image complete.
- Confirm the final file exists at the reported path. If chapter integration is requested, use the existing Markdown convention `![Descriptive alt text](/img/scene/filename.png)`; the reader resolves this legacy URL into the story's `images/scenes/` directory, and its target must exist there.
- Keep unrelated prose, application code, and user edits intact. An image request alone does not require website changes or deployment.
- Report the saved path and any material unresolved mismatch. Do not claim visual inspection or successful generation without actually performing it.
