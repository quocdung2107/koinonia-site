---
title: Settings
description: Settings for this computer, Session settings, Basic and Full modes, languages, Connections (API) and shortcuts.
sourceHash: "f5fdd659ac"
---

# Settings

There are two places:

- ⚙ in the title bar opens **Settings** for this computer, shared by every session.
- **Session settings** in Studio apply only to the open session.

## Settings for this computer

| Tab | Contents |
|---|---|
| **General** | Language, language packs, light or dark appearance, **Basic** or **Full** mode |
| **Bible** | Import, check and delete translations, see [Bible translations](/guide/bible-data) |
| **Account** | Google sign-in and your church, needed only to [publish songs](/guide/songs#bai-hat-chia-se) |
| **Connections (API)** | Let other devices and software change slides (Full mode) |
| **About** | Version, contact, font licenses, **Export error report…** |

## Session settings

**Output** and **Screen Flow**: see [Outputs & Screen Flow](/guide/outputs).

**Default settings:**

| Item | Meaning |
|---|---|
| **Session Template** | Applies a Template's setup to the open session |
| **Default theme** | The theme for new slides |
| **Default layouts per page kind** | The design set and layouts for each type of content |
| **Session slide transition** | For every slide without its own choice; the default is **Instant** |
| **Session timers** | Timers used in Show control, overlays and automatic actions |
| **Text overflow check** | Per computer. Off (the default): measures only when slides are generated and when you click Check all |
| **Animated backgrounds** | Per computer. Quality (Auto, High, Saver, Off) and the performance meter |

## Languages and language packs

Vietnamese and English are built in. To add another language:

1. Use the export button in the language section to get the English JSON template.
2. Fill in the language code and name in `manifest`, translate the values and keep the keys.
3. Import the translated file as a language pack.

A language pack also applies to the phone page. Right-to-left languages mirror the interface automatically.

## Connections (API) {#ket-noi-api}

This lets another device or program, such as a control keypad or your own script, change slides on the Main output. It is off by default.

1. Click **Turn on connections**.
2. If the device is on another machine, also turn on **Let other machines on the network control**.
3. Copy the **Address** and **Key** to the device. Every request needs the header `Authorization: Bearer <key>`.

| Request | What it does |
|---|---|
| `GET /api/v1/state` | Whether you are presenting, the current slide and the next one |
| `GET /api/v1/slides` | The slides on the Main output |
| `POST /api/v1/next`, `/prev` | Next, previous |
| `POST /api/v1/blank` with `{"on": true}` | Blank; `false` brings the picture back |
| `POST /api/v1/goto` with `{"index": 5}` | Goes to slide 5 |

Connections cannot start or end a show or edit content. Anyone with the key can change slides, so never post it in public.

## Keyboard shortcuts

Click **?** in Studio, or press F1 in Show control, for the full list.

| Key | Where | What it does |
|---|---|---|
| Ctrl+1 to Ctrl+4 | Main window | Switch tabs |
| Ctrl+Z / Ctrl+Shift+Z | Studio | Undo / Redo |
| Ctrl+Enter | Studio | Show the selected slide |
| Ctrl+X, C, V | Slide tree, canvas | Cut, copy, paste slides, Groups or layers |
| Ctrl + scroll, Ctrl + 0 | Canvas | Zoom, fit to window |
| V / H / hold Space | Canvas | Select tool / Hand tool / temporary Hand tool |
| Shift while dragging | Canvas | Keeps proportions when resizing, rotates in 15° steps |
| Alt while dragging | Canvas | Turns off the guides |

Show control has [its own list](/guide/controller#phim-tat).
