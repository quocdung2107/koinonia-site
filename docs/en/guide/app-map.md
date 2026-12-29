---
title: Interface overview
description: The areas, windows and core concepts of Koinonia Bible 3.1.0.
sourceHash: "ac634e70c8"
---

# Interface overview

## The main window and its four areas

The main window has its own title bar with a **Menu** button for switching areas:

| Menu item | Area |
|---|---|
| Bible Reader | Reading pane, search, selected verses, notes, topics, study notebooks |
| Presentation Studio | Build and arrange slides; where the app opens every time |
| Layout & theme design | The library of layouts, themes and designs |
| Sessions (Project Hub) | List of projects, Model Library, Collections, Templates |

Closing the main window quits the app completely: every Output, the Controller window and the background process close with it.

## Windows used while presenting

| Window | Who uses it | How to open it |
|---|---|---|
| **Controller** | The operator | The **Controller** button in the Studio title bar |
| **Output** | The congregation | The present button in the Controller window, or **Play** in Settings → Output |
| **Phone** | Pastor, band, viewers | Scan the QR code in the **Remote Control** panel |

The close button (✕) of the Controller window closes that window completely; open it again with the **Controller** button in Studio. Outputs have no title bar, so the congregation sees only the content.

## Terms

**Slide.** One page on screen, made of a background and **layers** (text, images, video, shapes). A slide generated from content (Bible, song, sermon, text) remembers its source, so it can be regenerated when you edit the content.

**Group.** A named set of slides, such as "Opening songs" or "Sermon". Groups are used to arrange, lock, save as a Model, package and attach a run script.

**Playlist.** The actual order that Next and Previous follow on the Master. It usually matches the order of the Groups, but hidden slides and slides locked to another screen are not in it. See it with **Show Deck Tree (true order)** in the slide tree.

**Output.** One picture output. There is exactly one **Master** (fixed, it cannot be changed); the others are secondary outputs.

**Screen Flow.** The script for secondary outputs: when the Master is on slide X, a secondary output mirrors it, holds, goes blank or shows a different slide.

**Overlay.** Content that sits on top of the slides and stays put when slides change: a logo, a ticker, a clock, a speaker name banner, a background cover.

**Layout and Theme.** A layout decides the position and text size of each box; a theme decides colors, fonts and background. Together they form a **Design** for each type of content.

**Project.** One `.kproj` file holding a complete service: slides, Groups, Outputs, Screen Flow, Overlays, phone roles. Export it as `.kon` to send it. A few labels in the app call the same thing a **Session**.

**Live copy.** While you are presenting, the screens read a snapshot of the slides. Studio is then a draft; changes reach the screens only when you click **Sync**.

## Where your data is stored

| Data | Stored in | When you close or delete the project |
|---|---|---|
| Bibles, notes, highlights, topics, study notebooks | App data folder | Not affected |
| Model Library, Collections, Templates, layouts, themes, designs | App data folder | Not affected |
| Slides, Groups, Outputs, Screen Flow, Overlays, roles, sections | The project's `.kproj` file | Lost when the project is deleted |
| Per-computer settings (background quality, music delay compensation, interface theme) | The computer you are using | Do not travel with the project file |

When no project is open, Studio works in the **Local Playlist**, a scratch area that cannot be exported and has no Overlays. Always work inside a project. The project name badge in the Studio title bar tells you where you are.

## A typical workflow

```
Reader ── pick verses, take notes ──► Study notebook
                                           │ Create slides
                                           ▼
Project ◄──────── Add content ──────── Studio ── Design
                                           │
                       Controller ─────────┼───── Phone
                                           ▼
                                        Outputs
```
