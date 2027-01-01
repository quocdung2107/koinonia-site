---
title: Settings
description: Change the language, switch to Full mode, add a language pack, connect other devices and see the shortcuts.
sourceHash: "9f047ccdfe"
---

# Settings

The ⚙ button in the title bar opens the settings of this computer. **Session settings** in Studio changes only the open session.

## Settings for this computer

- **General:** language, light or dark appearance, **Basic** or **Full** mode.
- **Bible:** add, check and delete [translations](/guide/bible-data).
- **Account:** needed only if your church wants to [share songs](/guide/songs#bai-hat-chia-se).
- **Connections (API):** lets other devices change slides, see [below](#ket-noi-api).
- **About:** the version number, how to reach us and the **Export error report…** button.

If this guide mentions a button you can't find, the computer is almost certainly in **Basic** mode. Switch to **Full** under **General**.

## Session settings

**Outputs** and **Screen Flow** have [their own page](/guide/outputs). The rest is under **Default settings**:

| Item | What it changes |
|---|---|
| **Session Template** | Takes the settings of a Template for the open session |
| **Default theme** | The theme of slides you make from now on |
| **Default layouts per page kind** | The design set for songs, Scripture, sermons and text |
| **Session slide transition** | How one slide changes to the next. It starts as **Instant** |
| **Session timers** | Countdown timers to use during the show |
| **Text overflow check** | Whether you are warned about overflowing text while you edit. Saved per computer |
| **Animated backgrounds** | The [quality of animated backgrounds](/guide/backgrounds#hieu-nang). Saved per computer |

## Languages and language packs {#ngon-ngu-va-goi-ngon-ngu}

Koinonia comes in Vietnamese and English. For an interface in another language, you can make a language pack yourself:

1. In **Settings → General**, click **Export EN translation template**. You get a JSON file with every piece of text in the app, in English.
2. Fill in the code and name of the language under `manifest`, then translate the text to the right of each colon. Leave the left side alone. You can give the file to an AI translator, then ask someone who speaks the language to read it over.
3. Click **Import Language Pack…** and choose the translated file.

The phone page uses the pack too. For languages written from right to left, the interface turns around by itself.

A language pack translates only the buttons and instructions in the app. Bible text always comes from the [translations](/guide/bible-data) you install.

## Connections (API) {#ket-noi-api}

This part is for people with some technical knowledge who want to change slides from a control keypad or another program. It exists only in **Full** mode and is off to begin with.

1. Click **Turn on connections**.
2. If the device is another machine, also turn on **Let other machines on the network control**.
3. Copy the **Address** and the **Key** to that device.

Each request carries the header `Authorization: Bearer <key>`:

| Request | What it does |
|---|---|
| `GET /api/v1/state` | Whether you are presenting, the current slide and the next |
| `GET /api/v1/slides` | The slides of the Main output |
| `POST /api/v1/next`, `/prev` | Next, previous |
| `POST /api/v1/blank` with `{"on": true}` | Blanks the screen. `false` brings it back |
| `POST /api/v1/goto` with `{"index": 5}` | Goes to slide 5 |

It accepts up to 20 commands a second. You can't start or end a show this way, or edit slides.

Anyone with the key can change slides, and the commands travel over the network unencrypted. Open it to other machines only on the church's own network.

## Keyboard shortcuts

Click **?** in Studio for the full list. Show control has [its own shortcuts](/guide/controller#phim-tat).

| Key | What it does |
|---|---|
| Ctrl+1 to Ctrl+4 | Switch between the four main tabs |
| F5 | Open or close Show control |
| Ctrl+Enter | Show the selected slide |
| Ctrl+Z, Ctrl+Shift+Z | Undo, redo |
| Ctrl+X, Ctrl+C, Ctrl+V | Cut, copy, paste slides, Groups or layers |
| Ctrl+mouse wheel, Ctrl+0 | Zoom, fit to view |
| V, H | Select tool, Hand tool |
