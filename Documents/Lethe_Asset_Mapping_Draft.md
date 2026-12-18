# LETHE - Preliminary Asset Mapping Draft

**Status:** Updated to reflect recovered Act 1 scenes and their implementation assignments. Character artwork and audio files remain unavailable.
**Source authority:** `Documents/Lethe_Formatted_Final.docx` remains authoritative for its original scenes. `Documents/Lethe_Act1_Recovered_Scenes_04-06.md` supplies the three recovered Act 1 bodies. The structured review and implementation plan are supporting inventories. Character artwork remains unavailable.
**Path note:** The filesystem reports the folder as `Assets/Backgrounds/` (capital B). Filename spelling/capitalization below is exact. Scene IDs and character IDs listed here match the current implementation; this document records asset assignments and availability, not proposed IDs.

## 1. Background inventory

Ten files were found under `Assets/Backgrounds/`. Each is a JPEG at 1680 x 945 pixels, a 16:9 aspect ratio (1.7778:1). Descriptions below report the actual previewed image content.

| Exact filename | Format | Resolution | Aspect ratio | Previewed visual content |
|---|---|---:|---:|---|
| `Bedroom_.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Unoccupied bedroom with bed, desk, window curtains and room furnishings. |
| `Cafeteria_.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Busy cafeteria with food counters, tables and seated people. |
| `Care ward.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Care room with a patient bed, bedside equipment and window. |
| `Classroom_.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Empty classroom with desks, board and warm light through windows. |
| `Deck.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Elevated outdoor overlook at night, with city lights and distant hills; no visible coast or water. |
| `Dining area.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Domestic kitchen and dining table with chairs. |
| `Hallway_.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Interior staircase/gallery with framed pictures and metal railing; school setting is not visually evident. |
| `Lab.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Laboratory/classroom with microscopes, work surfaces and board diagrams. |
| `Park.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Urban grassy open area with trees, buildings and a covered stage/pavilion. |
| `Train.jpg` | JPEG (.jpg) | 1680 x 945 | 16:9 (1.7778:1) | Train carriage interior with seats, windows and hanging straps; reflections/passengers are visible. |

No files in this inventory were renamed, converted, compressed, or modified. These are photographic backgrounds; the cafeteria image includes people in the photographed space.

## 2. Preliminary scene-to-background mapping

Status meanings: **CONFIRMED** means source metadata and previewed content align; **PROVISIONAL** means a plausible existing match with a visual or metadata uncertainty; **TBD** means no appropriate existing file was found. IDs use source order within the numeric Act, avoiding duplicate printed scene numbers.

| Scene ID | Source scene title | Source location / background metadata | Proposed background | Status and basis |
|---|---|---|---|---|
| `ACT01_SCENE01_THE_RECORDING` | SCENE 01 — THE RECORDING | Location: Adrian's Bedroom; background: Bedroom interior | `Assets/Backgrounds/Bedroom_.jpg` | **CONFIRMED.** DOCX background label is Bedroom interior; preview is a bedroom. |
| `ACT01_SCENE02_BREAKFAST` | SCENE 01.B — BREAKFAST | Location: Adrian's Dining room; background: Dining room | `Assets/Backgrounds/Dining area.jpg` | **PROVISIONAL.** DOCX says Dining room. Preview shows a domestic kitchen and dining table; the kitchen dominates the image. |
| `ACT01_SCENE03_THE_TRAIN` | SCENE 02 — THE TRAIN | Location: TRAIN; background: Train interior | `Assets/Backgrounds/Train.jpg` | **CONFIRMED.** DOCX background label is Train interior; preview is a train carriage. |
| `ACT01_SCENE04_SCHOOL_LOBBY` | SCENE 03 — SCHOOL LOBBY | Location: SCHOOL; background: School hallway | `Assets/Backgrounds/Hallway_.jpg` | **PROVISIONAL.** DOCX says School hallway. Preview is an ornate stair/gallery interior; a school setting is not evident. |
| `ACT01_SCENE05_CAFETERIA` | SCENE 04 — CAFETERIA | Location: SCHOOL; background: Cafeteria (recovered supplement L1-L376) | `Assets/Backgrounds/Cafeteria_.jpg` | **CONFIRMED.** Recovered source label and preview match. The original DOCX p.174-p.181 remains metadata-only. |
| `ACT01_SCENE06_THE_CLASSROOM` | SCENE 05 — THE CLASSROOM | Location: School; background: Classroom (supplement L384-L578) | `Assets/Backgrounds/Classroom_.jpg` | **CONFIRMED.** Recovered source names Classroom and the preview shows a classroom. |
| `ACT01_SCENE07_THE_LAST_ENTRY` | SCENE 06 — THE LAST ENTRY | Location: Main Character's Bedroom; background: Bedroom interior (supplement L586-L840) | `Assets/Backgrounds/Bedroom_.jpg` | **CONFIRMED.** Recovered source names a bedroom interior and the preview shows a bedroom. |
| `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` | SCENE 01 — THE COMMUNITY COURTYARD | Location: not specified; background: not specified | `Assets/Backgrounds/Park.jpg` | **PROVISIONAL.** Scene title is Community Courtyard; image is a grassy urban open area with a covered stage, not clearly a paved courtyard. |
| `ACT02_SCENE02_THE_TRAIN` | SCENE 02 — THE TRAIN | Location: Public Train; background: Train interior | `Assets/Backgrounds/Train.jpg` | **CONFIRMED.** DOCX background label is Train interior; preview is a train carriage. |
| `ACT02_SCENE03_THE_UNANSWERED` | SCENE 03 — THE UNANSWERED | Location: Adrian's Bedroom; background: Bedroom interior | `Assets/Backgrounds/Bedroom_.jpg` | **CONFIRMED.** DOCX background label is Bedroom interior; preview is a bedroom. |
| `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` | SCENE 01 — THE MONTHLY ALLOCATION | Location: Adrian's Residence; background: Dining room, residential interior | `Assets/Backgrounds/Dining area.jpg` | **PROVISIONAL.** DOCX background label is Dining room, residential interior. Preview shows a kitchen and dining table. |
| `ACT03_SCENE01_DR_NAVARRO` | SCENE 01 — DR. NAVARRO | Location: School Research Wing; background: School Research Laboratory | `Assets/Backgrounds/Lab.jpg` | **CONFIRMED.** DOCX background label is School Research Laboratory; preview is a laboratory with microscopes and board diagrams. |
| `ACT03_SCENE02_THE_SCHOOL_PARK` | SCENE 02 — THE SCHOOL PARK | Location: School Park; background: not specified | `Assets/Backgrounds/Park.jpg` | **PROVISIONAL.** DOCX location is School Park; preview is an outdoor grassy area and stage, but school identity is not visually certain. |
| `ACT03_SCENE03_THE_GUIDE` | SCENE 03 — THE GUIDE | Location: Adrian's Residence — Bedroom; background: not specified | `Assets/Backgrounds/Bedroom_.jpg` | **PROVISIONAL.** DOCX location is Adrian's residence bedroom; no Background field is supplied for this scene. |
| `ACT03_SCENE04_THE_DESCENT` | SCENE 01 — THE DESCENT | Location: Adrian's Residence — Bedroom; background: not specified | `Assets/Backgrounds/Bedroom_.jpg` | **PROVISIONAL.** DOCX location is Adrian's residence bedroom; no Background field is supplied for this scene. |
| `ACT03_SCENE05_THE_HOUSEHOLD` | SCENE 00 — THE HOUSEHOLD | Location: Adrian's Residence — Dining Area; background: not specified | `Assets/Backgrounds/Dining area.jpg` | **PROVISIONAL.** DOCX location is Adrian's residence dining area; no Background field is supplied for this scene. |
| `ACT04_SCENE01_THE_WARD` | SCENE 01 — THE WARD | Location: Civic Medical Centre — Restorative Care Ward; background: not specified | `Assets/Backgrounds/Care ward.jpg` | **PROVISIONAL.** DOCX location is a restorative care ward; image content is a patient-care room, but no Background field is supplied. |
| `ACT04_SCENE02_THE_COAST` | SCENE 01 — THE COAST | Location: not specified; background: not specified | TBD | **TBD.** No asset clearly matches the coast scene. Deck.jpg shows a night city overlook with no visible coast or water. |
| `ACT04_SCENE03_THE_RETURN` | SCENE 01 — THE RETURN | Location: Adrian's Residence — Bedroom; background: Bedroom interior | `Assets/Backgrounds/Bedroom_.jpg` | **CONFIRMED.** DOCX background label is Bedroom interior; preview is a bedroom. |

`Classroom_.jpg` is now assigned to the recovered Classroom scene from its explicit source label and matching preview. `Deck.jpg` remains unassigned; its preview does not clearly match the coast scene. A background choice supplies no new narration or environmental text.

## 3. Character registry

The character registry table below records original-DOCX appearances and speaker-label status only; recovered supplement appearances and normalization are documented in the addendum below. Sprite and expression references remain TBD.

| Character ID | Source character / role name | Source scene appearances | Dialogue speaker status in original DOCX | Sprite availability | Expression availability |
|---|---|---|---|---|---|
| `CHAR_ADRIAN` | Adrian | `ACT01_SCENE01_THE_RECORDING` (cast metadata); `ACT01_SCENE02_BREAKFAST` (cast metadata); `ACT01_SCENE03_THE_TRAIN` (cast metadata); `ACT01_SCENE04_SCHOOL_LOBBY` (cast metadata); `ACT01_SCENE05_CAFETERIA` (cast metadata); `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` (speaker label); `ACT02_SCENE02_THE_TRAIN` (cast metadata); `ACT02_SCENE03_THE_UNANSWERED` (cast metadata); `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (cast metadata); `ACT03_SCENE01_DR_NAVARRO` (cast metadata); `ACT03_SCENE02_THE_SCHOOL_PARK` (speaker label); `ACT03_SCENE03_THE_GUIDE` (speaker label); `ACT03_SCENE04_THE_DESCENT` (speaker label); `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label); `ACT04_SCENE01_THE_WARD` (speaker label); `ACT04_SCENE02_THE_COAST` (speaker label); `ACT04_SCENE03_THE_RETURN` (cast metadata) | Yes (709 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_ADRIANS_GUIDE` | Adrian's Guide | `ACT01_SCENE01_THE_RECORDING` (cast metadata); `ACT01_SCENE02_BREAKFAST` (cast metadata); `ACT01_SCENE03_THE_TRAIN` (cast metadata); `ACT01_SCENE04_SCHOOL_LOBBY` (cast metadata); `ACT02_SCENE02_THE_TRAIN` (cast metadata); `ACT02_SCENE03_THE_UNANSWERED` (cast metadata); `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (cast metadata); `ACT03_SCENE01_DR_NAVARRO` (cast metadata); `ACT03_SCENE03_THE_GUIDE` (speaker label); `ACT04_SCENE03_THE_RETURN` (cast metadata) | Yes (133 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_MOTHER` | Mother | `ACT01_SCENE02_BREAKFAST` (cast metadata); `ACT02_SCENE03_THE_UNANSWERED` (cast metadata); `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (cast metadata); `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label); `ACT04_SCENE01_THE_WARD` (speaker label); `ACT04_SCENE03_THE_RETURN` (cast metadata) | Yes (112 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_FATHER` | Father | `ACT01_SCENE02_BREAKFAST` (cast metadata); `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (cast metadata); `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label); `ACT04_SCENE01_THE_WARD` (speaker label); `ACT04_SCENE03_THE_RETURN` (cast metadata) | Yes (80 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_MOTHERS_GUIDE` | Mother's Guide | `ACT01_SCENE02_BREAKFAST` (cast metadata); `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (cast metadata); `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label) | Yes (7 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_FATHERS_GUIDE` | Father's Guide | `ACT01_SCENE02_BREAKFAST` (cast metadata); `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (cast metadata); `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label) | Yes (3 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_NICO` | Nico | `ACT01_SCENE03_THE_TRAIN` (cast metadata); `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` (speaker label) | Yes (16 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RANDO_1` | Rando 1 | `ACT01_SCENE03_THE_TRAIN` (cast metadata) | Yes (5 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RANDO_2` | Rando 2 | `ACT01_SCENE03_THE_TRAIN` (cast metadata) | Yes (4 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_NICOS_GUIDE` | Nico's Guide | `ACT01_SCENE03_THE_TRAIN` (cast metadata) | No explicit speaker label found | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RANDO_1S_GUIDE` | Rando 1's Guide | `ACT01_SCENE03_THE_TRAIN` (cast metadata) | No explicit speaker label found | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RANDO_2S_GUIDE` | Rando 2's Guide | `ACT01_SCENE03_THE_TRAIN` (cast metadata) | No explicit speaker label found | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RAPH` | Raph | `ACT01_SCENE04_SCHOOL_LOBBY` (cast metadata); `ACT01_SCENE05_CAFETERIA` (cast metadata) | Yes (5 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RAPHS_GUIDE` | Raph's Guide | `ACT01_SCENE04_SCHOOL_LOBBY` (cast metadata) | No explicit speaker label found | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_XYRA` | Xyra | `ACT01_SCENE05_CAFETERIA` (cast metadata); `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` (speaker label); `ACT02_SCENE02_THE_TRAIN` (cast metadata); `ACT03_SCENE02_THE_SCHOOL_PARK` (speaker label); `ACT04_SCENE01_THE_WARD` (speaker label); `ACT04_SCENE02_THE_COAST` (speaker label) | Yes (304 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_PASSENGERS` | Passengers | `ACT02_SCENE02_THE_TRAIN` (cast metadata) | No explicit speaker label found | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_DR_NAVARRO` | Dr. Navarro | `ACT03_SCENE01_DR_NAVARRO` (cast metadata); `ACT04_SCENE03_THE_RETURN` (message author only; not depicted) | Yes (123 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_DR_NAVARROS_GUIDE` | Dr. Navarro's Guide | `ACT03_SCENE01_DR_NAVARRO` (cast metadata) | Yes (1 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_STUDENTS` | Students | `ACT03_SCENE01_DR_NAVARRO` (cast metadata) | No explicit speaker label found | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_TEACHER` | Teacher | `ACT01_SCENE06_THE_CLASSROOM` (recovered supplement speaker label) | Yes (recovered supplement) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_PUBLIC_ANNOUNCEMENT` | Public Announcement | `ACT02_SCENE01_THE_COMMUNITY_COURTYARD` (speaker label); `ACT03_SCENE04_THE_DESCENT` (speaker label); `ACT04_SCENE02_THE_COAST` (speaker label) | Yes (3 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_HOUSEHOLD_GUIDE` | Household Guide | `ACT02_SCENE04_THE_MONTHLY_ALLOCATION` (speaker label) | Yes (1 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RESPONSE_OFFICER_1` | Response Officer 1 | `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label) | Yes (5 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RESPONSE_OFFICER_2` | Response Officer 2 | `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label) | Yes (1 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_RESPONSE_OFFICERS_GUIDE` | Response Officers' Guide | `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label) | Yes (1 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |
| `CHAR_DR_VON_DIM` | Dr. Von Dim | `ACT03_SCENE05_THE_HOUSEHOLD` (speaker label); `ACT04_SCENE01_THE_WARD` (speaker label) | Yes (49 source label anchor(s)) | **Unavailable** - artwork not supplied; filename TBD | TBD - no expression artwork/references supplied |

## Recovered supplement character mapping

**Source:** `Documents/Lethe_Act1_Recovered_Scenes_04-06.md`. The original DOCX remains unchanged at 17 scene headings. Cafeteria is completed from the supplement; Classroom and Last Entry add two scene IDs, for 19 implementation scenes total (7 in Act 1).

| Supplement speaker/role | Normalized character | Character ID | Recovered appearance/status |
|---|---|---|---|
| Main Character | Adrian | `CHAR_ADRIAN` | Cafeteria, Classroom, Last Entry; dialogue |
| Girlfriend | Xyra | `CHAR_XYRA` | Cafeteria and Classroom dialogue; Last Entry message interface |
| Friend 2 | Raph | `CHAR_RAPH` | Cafeteria dialogue; Classroom cast metadata only |
| AI Companion / Guide / Main Character's Guide | Adrian's Guide | `CHAR_ADRIANS_GUIDE` | Cafeteria and Classroom device text; Last Entry dialogue and notifications |
| Teacher | Teacher | `CHAR_TEACHER` | Classroom dialogue; unique role ID, portrait unavailable |
| Students / Student 1-4 | Students / Student 1-4 | `CHAR_STUDENTS` | Individual/group labels use existing group ID; no duplicate identities added |
| Friend 1 | TBD | TBD | Classroom cast metadata only; no dialogue label in recovered material |

All sprite and expression references remain TBD. The Classroom AI Companion passage after the device-light cue is represented as screen text; the source does not use a `[MESSAGE INTERFACE]` marker for that line. No expression is inferred from direction text.
## 4. Unavailable character assets

- No character sprite or expression artwork was found under `Assets/`; the supplied files are backgrounds only.
- Character art is still in development. Do not create placeholder image files or assign invented asset filenames.
- For every registry entry, sprite filename/path remains **TBD** and expression references remain **TBD**.
- No facial expression is inferred from dialogue. Explicit stage directions can be reviewed later as source-supported cues, once artwork exists.
- No audio files were found under `Assets/`; background music and sound-effect filenames remain TBD.

## 5. Required visual presentation features

The following are future engine requirements only. This document does not implement them.

| Capability | Required support |
|---|---|
| Background switching | Select the mapped background per scene and retain source order/cue points. |
| Background fade transitions | Support the source's fade-to/from-black and scene background transitions as visual cues. |
| Character sprite loading | Load approved sprite assets by character ID once delivered; paths remain TBD. |
| Multiple characters simultaneously | Allow several character sprites to appear in one scene. |
| Character positioning | Support configurable positions for each visible character. |
| Character entrance and exit | Show/hide sprites through explicit entrance/exit cues. |
| Expression switching | Switch only to approved, source-supported expression artwork; all current expression references TBD. |
| Character visibility toggling | Allow sprites to be present, hidden, or removed when scene directions require it. |
| Dialogue and internal monologue presentation | Separate speaker-labeled dialogue from source-marked internal monologue and narration/direction classifications. |
| Background music and sound effects | Play scene-level audio cues and music/SFX once audio assets and cue timings are supplied. |
| Scene-specific visual and audio cues | Represent source cue metadata such as recording-camera perspective, mic recording/processing, fades, notifications/on-screen messages, final visual/audio cues, and scene audio labels without turning them into invented prose. |

## 6. Unresolved asset assignments

1. **Coast scene:** no appropriate coast/water background is present. Keep `ACT04_SCENE02_THE_COAST` at TBD; `Deck.jpg` is a night city overlook and does not visually establish a coast.
2. **School hallway:** `Hallway_.jpg` is only provisional because it depicts a stair/gallery interior without clear school cues.
3. **Community Courtyard and School Park:** `Park.jpg` is provisional for both; it shows grass and a stage/pavilion but does not establish either specific location.
4. **Residence dining settings:** `Dining area.jpg` is a plausible kitchen/dining match, but final placement should be reviewed against the intended framing.
5. **Ward and bedroom scenes without explicit Background metadata:** assignments are provisional until approved.
6. **Cafeteria scene:** body recovered in supplement L1-L376; original DOCX p.174-p.181 remains metadata-only.
7. **Unassigned images:** `Deck.jpg` remains without a sufficiently supported scene assignment.
8. **Character sprites, expressions, music, and sound effects:** unavailable; filenames and references remain TBD.
9. **Scene ID alignment:** implementation retains existing IDs, including Act 2 IDs, and adds the two recovered scenes after the existing Cafeteria ID.

## Implementation status

The three recovered backgrounds are assigned from existing files. No image, audio asset, or character artwork was created or modified. Character sprites and expressions remain unavailable.
