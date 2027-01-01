---
title: Settings
description: The tabs in Studio's Settings, interface themes, languages and language packs.
sourceHash: "5917e94927"
---

# Settings

Click the **Settings** icon in the Studio title bar. The dialog has seven tabs.

| Tab | Contents |
|---|---|
| **Language** | Interface language, language packs |
| **Output** | List of projection screens, frames, physical displays; see [Outputs](/guide/outputs) |
| **Screen Flow** | The script for secondary outputs; see [Screen Flow](/guide/outputs#luong-man-hinh) |
| **Default settings** | Settings for the project and for the computer (below) |
| **Bible** | Import, check and delete translations; see [Bible translations](/guide/bible-data) |
| **Account** | A feature under development |
| **About** | Version, author, contact, font licenses |

## Default settings

| Item | Saved with | Meaning |
|---|---|---|
| **Default theme** | Project | The theme for newly generated slides |
| **Session slide transition** | Project | The transition for every slide without its own |
| **Session timers** | Project | Timers for the Live bar, clock Overlays and automatic actions |
| **Default layouts per slide kind** | Project | Designs and layouts for each type of content |
| **Slide creation** | Project | Settings for newly created slides |
| **Text overflow check** | Computer | Off (default): measure only when slides are generated and when you click Check all. On: measure the slide you are editing after every change |
| **Animated backgrounds** | Computer | Quality (Auto, High, Saver, Off) and the performance meter |

## Interface theme

The theme button in the Studio title bar (and on the Reader toolbar) cycles through light and dark color schemes. Tech booths are usually dark, so a dark theme is easier on the eyes and spills less light.

## Languages and language packs {#ngon-ngu-va-goi-ngon-ngu}

The interface comes in Vietnamese and English. Add other languages with a language pack:

1. Use **Export EN translation template** to get the English JSON file.
2. Fill in the language code and name in the `manifest` section, translate the values and leave the keys as they are.
3. Click **+ Import Language Pack…** and choose the translated file.

You can remove packs you added, but not the two built-in languages.

## Main keyboard shortcuts

| Key | Where | What it does |
|---|---|---|
| Ctrl+Z / Ctrl+Shift+Z | Studio | Undo / Redo |
| Ctrl + scroll, Ctrl + `=` / `−` | Canvas | Zoom |
| Ctrl + 0 | Canvas | Fit to window |
| V / H / hold Space | Canvas | Select tool / Hand tool / temporary Hand |
| Shift while dragging | Canvas | Keep proportions when resizing, 15° steps when rotating |
| Alt while dragging | Canvas | Turn off guides |
| Space, M | Group script dialog | Listen / stop listening, mark a cue |
| ← / → | Script bar, Controller window | Seek the music by 5 seconds |
