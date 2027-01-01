---
title: Outputs & Screen Flow
description: Assign projectors and TVs, run secondary outputs with Main or independently, give each screen its own Bible translation, and use Screen Flow.
sourceHash: "9c4ce2789b"
---

# Outputs & Screen Flow

Each **Output** is a full-screen window assigned to one physical display: the projector in the hall, a TV in the lobby, a monitor for the band. There is exactly one **Main output**, the reference for the playlist, navigation and phones. The Main output is fixed and cannot be changed. The others are secondary outputs.

If your church uses a single projector, you only need the first part of this page.

## Setup

**Session settings → Output**:

| Setting | Meaning |
|---|---|
| **Output name** | Name it after its use: "Main screen", "Bilingual", "Band" |
| **Add Output / Remove Output** | Manage the list |
| **Control** | **Follow Main screen** or **Independent** (see below) |
| **Bible translation** | **As on slide**, or a translation just for this screen |
| Frame | The aspect ratio and size of that screen's slides, from presets or custom |
| **Use physical display** | Assign it to a particular projector or TV; **Auto-detect display** lets the app find it; the display labelled **(primary)** is the computer's own screen |
| **Disable animations for this Output** | For a weak screen or content that should stay simple |
| **Play** / **Open all Outputs** | Open the presentation windows |

You can also assign a projector in Show control: click **Prepare** (Ctrl+E), choose the display, and click **Identify** to put a number on each screen. Connect the projector and let the operating system recognise it first.

This setup is saved in the session. To have it ready every week, save the session as a [Template](/guide/projects#khuon-phien-tho-phuong).

## One projector

1. Connect the projector.
2. Click **Present** to open Show control and assign Main to the projector.
3. Click **Start show**.

## Secondary outputs: with Main or on their own

**Follow Main screen** is the default: press Next once and every screen changes, each following its Screen Flow.

**Independent** is for a screen with its own operator, such as a TV in the children's room. It ignores commands given to Main; control it from its own card in Show control or from a phone.

## A different translation on each screen

Choose a **Bible translation** for a secondary output and every Scripture slide appears there in that translation, with no extra slides to prepare. For example, the main screen shows Vietnamese and the TV on the right shows English. This applies to Bible verses; bilingual song lyrics still need their own slides and Screen Flow.

Independent outputs, separate translations and Screen Flow are available in **Full** mode.

## Screen Flow {#luong-man-hinh}

With several screens, **Session settings → Screen Flow** answers the question: *when the Main output is on slide X, what does a secondary output do?*

| Action | The secondary output |
|---|---|
| Inherit | Follows the general rule |
| **Mirror** | Shows exactly what the Main output shows, same slide, same step |
| **Show slide…** | Shows a different slide that you choose |
| **Hold** | Keeps what it is showing |
| **Blank** | Black screen |

For example, a bilingual screen uses **Show slide…** to point to the matching slide in the other language; the band's screen uses **Hold** during the sermon to keep the lyrics of the last song; the lobby screen uses **Blank** or an announcement slide.

The editor has three columns: the Main output's sequence, the actions of the output being edited, and the source slides (searchable by title, body and reference). Select items on both sides and drag:

| You select | Result |
|---|---|
| 1 source → several targets | The same source slide for every target |
| N sources → N targets | Paired one to one, in order |
| N sources → M targets, different counts | The app asks and does not guess |

Every change shows a **preview** before it is applied. **Copy from Output** takes the whole script of another output; **Reset to Inherit** clears the custom settings.

The slide tree in Studio shows each slide's flow icons, including a warning when a **Show slide** rule points to a slide that has been deleted.

If you edit Screen Flow while presenting, secondary outputs keep running the old script until you click **Sync**. An Output you have just added follows the new script right away.

## How this differs from the Output lock

| | Output lock | Screen Flow |
|---|---|---|
| Answers | Which screen does this slide belong to? | What does a secondary output do when the Main output is on slide X? |
| The Main output's playlist | Locked slides are taken out | Unchanged |
| Set in | The Group's Locks panel | Session settings → Screen Flow |
