---
title: Interface overview
description: The tabs, windows and core ideas of Koinonia Bible 3.4.0.
sourceHash: "969eb4c02b"
---

# Interface overview

![Studio: the slide tree on the left, the canvas in the middle, the editing panel on the right](/images/3.4/en/03-soan.webp)

## The title bar

| Part | What it does |
|---|---|
| **Bible · Studio · Design · Session library** | Switch areas; Ctrl+1 to Ctrl+4 |
| Session name | Shows which session is open. Click it to open one of your five latest sessions or to close this one |
| **Present** | Opens Show control. While you are presenting it reads **Live** |
| ⚙ | **Settings** for this computer |

Closing the main window quits the app: Koinonia finishes saving every change, then closes the outputs and Show control.

## Windows while presenting

| Window | Who uses it | Opened with |
|---|---|---|
| **Show control** | The operator | The **Present** button |
| **Output** | The congregation | **Start show** in Show control |
| **Phone** | Pastor, band, viewers | The QR code in the **Remote Control** panel |

Outputs have no title bar, so the congregation sees only the content.

## Terms

**Session.** One whole service: slides, Groups, outputs, Screen Flow, overlays and phone roles. The app always has a session open. Export it as a `.kon` file to send it to someone.

**Slide.** One page on screen, made of a background and **layers** (text, images, video, shapes). Slides generated from content remember their source, so you can regenerate them after editing it.

**Group.** A named set of slides, such as "Opening songs" or "Sermon". Groups are for arranging, locking, saving, packaging and attaching run scripts.

**Flat list.** The true order that Next and Previous follow on the Main output. Hidden slides, and slides locked to another output, are not in it.

**Output.** One picture going to one display. Exactly one is the **Main** output; the others are secondary.

**Screen Flow.** Rules for secondary outputs: when Main is on slide X, a secondary output mirrors it, holds, goes blank or shows a different slide.

**Overlay.** Content that sits on top of the slides and does not change with them: logo, ticker, clock, speaker name, camera.

**Layout, theme, design set.** A layout decides positions and text sizes; a theme decides colors, fonts and background. A design set combines one layout for each kind of page with one theme.

**Live copy.** While you are presenting, the screens read a copy of the slides. Studio is then a draft; changes reach the screens only when you click **Sync**.

## Where your data is

| Data | Stored in | If you delete a session |
|---|---|---|
| Bibles, notes, highlights, notebooks | The app's data folder | Not affected |
| Song Collection, Saved slides, Music Library, Templates, design sets | The app's data folder | Not affected |
| Slides, Groups, outputs, Screen Flow, overlays, roles, sections | The session | Deleted |
| Per-computer settings (animated background quality, music lead, appearance) | This computer | Do not travel with the session |

## A typical workflow

```
Bible ── select verses, take notes ──► Study notebook
                                            │ Create slides
                                            ▼
Session library ── songs, Templates ──►  Studio  ◄── Design
                                            │
                          Show control ─────┼───── Phones
                                            ▼
                                         Outputs
```
