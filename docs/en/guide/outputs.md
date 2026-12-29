---
title: Outputs & Screen Flow
description: Set up several projection screens, assign physical displays and script secondary outputs with Screen Flow.
sourceHash: "0456ac2ea7"
---

# Outputs & Screen Flow

Each **Output** is a full-screen window assigned to one physical display: the projector in the hall, a TV in the lobby, a monitor for the band. There is exactly one **Master**, the reference for the playlist, navigation and phones. The Master is fixed and cannot be changed. The others are secondary outputs.

If your church uses a single projector, you only need the first part of this page.

## Setup

**Settings → Output**:

| Setting | Meaning |
|---|---|
| **Output name** | Name it after its use: "Main screen", "Bilingual", "Band" |
| **Add Output / Remove Output** | Manage the list |
| Frame | The aspect ratio and size of that screen's slides, from presets or custom |
| **Use physical display** | Assign it to a particular projector or TV; **Auto-detect display** lets the app find it; the display labelled **(primary)** is the computer's own screen |
| **Disable animations for this Output** | For a weak screen or content that should stay simple |
| **Play** / **Open all Outputs** | Open the presentation windows |

Connect the projector and let the operating system recognise it before you assign it. If you connect it later, come back and check this setting.

The Output setup is saved in the project, and you can save it as a Model of the *Output config* kind to use in other projects.

## One projector

1. Connect the projector.
2. In **Settings → Output**, assign the Master to the projector and choose a frame that matches the projector's aspect ratio.
3. Open the Controller window and click the present button.

## Screen Flow {#luong-man-hinh}

With several screens, **Settings → Screen Flow** answers the question: *when the Master is on slide X, what does a secondary output do?*

| Action | The secondary output |
|---|---|
| Inherit | Follows the general rule |
| **Mirror** | Shows exactly what the Master shows, same slide, same step |
| **Show slide…** | Shows a different slide that you choose |
| **Hold** | Keeps what it is showing |
| **Blank** | Black screen |

For example, a bilingual screen uses **Show slide…** to point to the matching slide in the other language; the band's screen uses **Hold** during the sermon to keep the lyrics of the last song; the lobby screen uses **Blank** or an announcement slide.

The editor has three columns: the Master's sequence, the actions of the output being edited, and the source slides (searchable by title, body and reference). Select items on both sides and drag:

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
| Answers | Which screen does this slide belong to? | What does a secondary output do when the Master is on slide X? |
| The Master's playlist | Locked slides are taken out | Unchanged |
| Set in | The Group's Locks panel | Settings → Screen Flow |
