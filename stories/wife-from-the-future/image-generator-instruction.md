# Wife from the Future Image Creation

These instructions apply to creating or editing character references, locations, and illustrated scenes for *Wife from the Future*. Paths below are relative to this story directory.

> **Required asset destinations — workspace-relative paths**
>
> - **Character references:** `stories/wife-from-the-future/images/characters/`
> - **Chapter scenes and static location references:** `images/scenes`
> - **Standard chapter-scene size:** **1460 × 1095 pixels** (4:3 landscape)
>
> Always save the final project asset in one of these exact folders. Do not place Wife from the Future assets in the similarly named Dark Lord Reincarnation folders, in a generic `images/` folder, or only in the image generator's default output location.

Unless the user explicitly requests a different size, every new chapter-scene illustration must be delivered as a PNG at exactly **1460 × 1095 pixels** (4:3 landscape). Preserve the 4:3 composition when resampling a generated output to this final size.

## Read and inspect before generating

1. Read the requested chapter, including its existing image links, to establish the exact story moment, cast, location, clothing, props, time of day, and emotional tone.
2. Read the relevant `misc/character-*.md` files. The prose is the source of truth for character identity and scene-specific continuity.
3. Visually open each relevant character or location reference. Filenames alone are not sufficient evidence of appearance, proportions, clothing, or setting.
4. When editing or extending an established image, supply it to the image-generation tool as a reference. Do not rely only on a textual description or remembered appearance.
5. Use the available image-generation skill and supported raster-image tool. Follow its requirements for local reference images, prompt structure, saving, and visual inspection.

## Reference map

| Subject                | Canonical reference                             | Notes                                                                                                                                                                                                                                                                |
|------------------------|-------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Leon                   | `images/characters/leon-anime-portrait.png`     | 27, Asian, 1.73 m, slim build, short black hair, black T-shirt and knee-length black sports shorts.                                                                                                                                                                  |
| Nina (Future)          | `images/characters/nina-anime-portrait.png`     | Physically 24, Asian, 1.60 m, smooth medium dark-brown hair, large rounded glasses, black U-neck shirt and ankle-length black dress.                                                                                                                                 |
| Nina (Past)            | `images/characters/nina-past-self.png`          | Physically 24, Asian, 1.60 m, smooth medium dark-brown hair, large rounded glasses, white hairband, and a modest white sleeveless ankle-length dress with wide straps and a simple U-neckline; younger, fresher, and more reserved in presentation than Future Nina. |
| Leon and Nina together | `images/characters/leon-nina-together.png`      | Use for their relative scale: Leon is 13 cm taller than Nina; place both on the same ground plane unless the scene itself explains a difference.                                                                                                                     |
| Leon's apartment       | `images/characters/leon-apartment-interior.png` | Unoccupied morning interior reference: bedroom-to-kitchen view, desk chair, compact open kitchen, small dining table, practical clutter.                                                                                                                             |

`images/scenes` registers `images/scenes` as the story's scene category. Use it for chapter illustrations and static location references created going forward. Preserve existing asset paths unless the user asks to reorganize them.

## Visual style and world

- The story is a grounded contemporary time-travel drama. Render modern apartment interiors, streets, cafés, cars, and university settings as believable everyday places.
- Use the existing Leon and Nina portraits as the primary style reference: detailed textured anime illustration, natural human proportions, painterly linework, subdued cinematic lighting, blue-hour ambience, and warm practical indoor light.
- The user may explicitly request a shared style reference from another story. In that case, use that image only for the stated style or compositional aspects; do not import its characters, costumes, fantasy elements, locations, or continuity.
- Avoid glossy fashion-editorial polish, exaggerated anatomy, generic fantasy motifs, and science-fiction set dressing. Temporal devices and blue-white displacement light appear only when the chapter or user specifically calls for them.

## Character consistency

- Leon is grounded, observant, quietly responsible, and reserved without being cold. Keep his clothing understated and practical; he is slim, not muscular or physically imposing.
- Future Nina is warm, composed, playful, scientifically precise, and emotionally mature. Preserve her defining glasses, smooth dark-brown hair, pale oval face, dark alert eyes, modest black outfit, and quietly attractive rather than model-like presentation.
- Future Nina is chronologically 34 but physically about 24 after temporal transit. Do not depict her as middle-aged or as a teenage character.
- Past Nina has not appeared on-page. Do not substitute Future Nina for Past Nina without clear user or chapter direction; if Past Nina is requested, read the dedicated section in `misc/character-nina.md` and identify any unresolved appearance decision.
- Keep Leon and Nina visually distinct and at the established heights: Leon 1.73 m, Nina 1.60 m. Do not distort this relationship through forced perspective, mismatched footwear, stairs, or inconsistent baselines unless the narrative requires it.
- Current user instructions govern deliberate changes. Otherwise, use the chapter for events and temporary details, character files for identity, and image references for visual continuity.

## Compose the image

- Build each scene around one precise story moment. State every visible character's identity, position, pose, gaze, expression, clothing, props, and action separately to prevent traits from transferring between them.
- Specify framing, camera angle, time of day, lighting, setting, and atmosphere. Match an existing asset's dimensions or aspect ratio when replacing it unless the user requests a change.
- Keep faces, hands, contacts with objects, and spatial relationships readable. For paired full-body images, show both feet on a shared ground plane when height comparison matters.
- Preserve the apartment's established compact layout when it is visible: bedroom doorway and desk area leading toward the open kitchen and small dining table. Include only chapter-supported additions to the room.
- Do not add unrequested people, text, watermarks, logos, luxury décor, supernatural effects, revealing clothing, or decorative technology. The temporal controller is a compact matte-black handheld device; depict it only when present in the requested moment.
- For edits, explicitly list the requested change plus every identity, composition, lighting, setting, and continuity detail that must remain unchanged.

## Missing or conflicting information

- If a required visual detail is missing or sources materially conflict, do not silently establish a new canonical design. Identify the conflict and ask the user for direction when it would materially affect the image.
- If a gap is not material, make the smallest reasonable assumption and state it when delivering the asset.
- A user-selected reference takes precedence for the aspect it explicitly specifies, but does not override unrelated chapter continuity unless the user says so.

## Save and verify

- Save character references under `stories/wife-from-the-future/images/characters/` and chapter scenes or static location references under `images/scenes`. Deliver new chapter scenes at exactly **1460 × 1095 pixels** (4:3) unless the user overrides this. Use descriptive lowercase hyphenated PNG filenames.
- Preserve existing references and scenes unless replacement is explicitly requested. Save distinct variants for exploratory work; do not declare a variant canonical without user direction.
- Open the generated image before delivery. Check identity, age presentation, hair, glasses, clothing, character count, anatomy, hands, object ownership, apartment continuity, lighting, framing, height relationship, and unintended text.
- Confirm that the final file exists at the reported path. If chapter integration is requested, follow the story's existing Markdown image-link convention and ensure the target exists.
- Keep unrelated prose, app code, and user edits intact. An image request alone does not authorize website changes or deployment.
- Report the saved path, final prompt or prompt set, image-generation method, and any material unresolved mismatch. Do not claim successful visual inspection without actually opening the output.
