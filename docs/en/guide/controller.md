---
title: Controller window
description: "The operator's workspace: now playing, next, slide grid, secondary outputs, Live bar, scripts and Sync."
sourceHash: "b7db310819"
---

# Controller window

The Controller window is the operator's screen during a service. It shows the current slide and the next one before the congregation sees it, lets you click any slide, and controls each Output, timers, audio, scripts and Overlays.

Open it with the **Controller** button in the Studio title bar. The ✕ button closes the window completely; open it again with the same button in Studio. The window remembers the tab and view you used last.

## Main buttons

| Button | What it does |
|---|---|
| Present | Shows fullscreen on the target display |
| Open all | Opens every Output |
| ⛔ Stop presenting | Closes all Outputs and stops the script that is running |
| **Sync** | Sends the draft in Studio to the screens; a dot appears while there are unsent changes |
| **Emergency stop** | Cancels all automation and timers and blanks every screen; click again to unblank |
| Pin | Keeps the window always on top |
| Move to right half | Places the window on the right half of the computer screen |

## Layout

The row of tabs at the top has one tab for each Output, plus **Group Tree**. Commands apply to the output of the selected tab.

The middle area has three boxes: **Previous**, **Now Playing** and **Next**. Below is the slide grid: click a slide to play it at once. Hidden slides are dimmed and are skipped by Previous and Next. **Detailed** view draws each card with the real canvas; drag **Card size** to make the text easier to read.

Slides with stepped animations show `n/N`. If you leave a slide partway through, that output remembers the step; click the card to continue, or use **Restart from the beginning**.

## Secondary outputs

The tab of a secondary output also has **Blank** / **Un-blank** and **Follow Master**. When a secondary output is running on its own, a **Manual override active** badge reminds you. Its grid is divided in two: **Locked for this Output** and **Normal slides**.

## The Group Tree tab

Shows all the slides by Group, without being limited to the playlist. Choose the target under **Play to Output**, then click a slide. Use it when you have to jump outside the program: the pastor returns to an earlier Bible verse, or the band changes songs at the last minute.

## Sections

**Sections** divide the slide grid into named parts (for example "Songs = 5", "Scripture = 7") so they are easier to find by eye. Slide numbers run continuously across sections. Sections are only a visual aid: they do not change the playing order, and they are saved in the project.

## The Live bar

| Part | Contents |
|---|---|
| **Timers** | The project's timers: **Start / resume**, **Pause**, **Reset** |
| Automation | The **Auto-advancing in N s** countdown and **Cancel auto-advance**; **Start auto** for slides set to manual |
| **Audio** | **+ Add audio**, Play, Stop, Fade out, volume for each clip |
| Background video | Play, stop, replay or mute the background video of the live slide |
| Motion | **Pause motion**, **Resume motion**, **Replay motion** |

Audio is played by Studio and is not interrupted when slides change or a screen is blanked.

## Group scripts

When the project has Groups with a script, the **Script** bar shows the step, the loop pass, the music bar and buttons for Run, Pause, Exit loop, seek, Follow music again and Stop script. See [Group run scripts](/guide/group-playback).

## Overlays

The Overlays panel sits next to the Now Playing area, so you can turn the logo, ticker and clock on or off while presenting. See [Overlays](/guide/overlays).

## Syncing while presenting

While you are presenting, the screens read the live copy and Studio is a draft. Editing slides in Studio does not make the screens jump. Click **Sync** when you want to send the changes: the slide on screen is updated in place, keeping its current step and blank state. Slides that have not been synced are marked; **Sync and show** sends the changes and shows the slide right away.

## Three ways to change slides

| Way | Best for |
|---|---|
| Controller window | The main operator: sees what is next, has every tool, handles several screens |
| Phone | Pastors and song leaders who change their own slides within their role |
| Keys on an Output | Quick changes when the presentation window is in focus |
