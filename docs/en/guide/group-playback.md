---
title: Group run scripts
description: Run a Group of slides by steps or in time with music, with loops, links on slides and script control while presenting.
sourceHash: "af141bd9e9"
---

# Group run scripts

A script turns a Group into an item that runs by itself. A song with a repeating chorus, an instrumental with slides changing on the beat, a loop of announcements before the service: you set it all up once in the script, and while presenting the operator only has to click **Run**.

The script belongs to the Group and does not replace the automation of individual slides. While a script is running, the slides' own automatic navigation is ignored so that the two do not compete.

## Creating a script

Select a Group in the slide tree and click **Create run script…**.

**Steps.** The left column shows the group's slides. Click a slide to add a step right after the selected one; a slide can appear as many times as you need, which suits choruses. **Add all in order** builds the list quickly. Each step has a **Build step** (which animation step of the slide to stop at) and **Hold** (seconds; leave it empty to wait for the operator to press Next). Steps can be duplicated, moved up and down, and deleted; Shift + click selects a range.

**Loops.** Select a range of steps and create a loop. Set the number of **Passes**, or **Repeat until Exit loop**. For leaving the loop, choose **at end of current pass** or **immediately**. Loops cannot overlap.

**Start.** **When Run / a link is clicked**, or **Automatically when entering the group**.

**At the end.** **Stay on the last slide**, **Restart from the top**, **Go to next group**, **Return to the calling slide (list)**, or **Go to group…** to pick a particular one.

## Music as the clock

The clock has two modes:

- **Steps**: each step holds for N seconds or waits for Next.
- **Music**: choose a music file and give each step a time cue in the song. Slides change exactly with the music.

To mark cues quickly, click **Listen** (or press Space), and each time a slide should change press **M** or click **Mark cue**; the cue is recorded for the selected step and the next step is selected. Use **Listen from 1.5 s before this cue** to check each one, and **Sort by music cue** to put them in order. You can also set the volume and the fade-out time on stop.

The audio is fully decoded and scheduled in advance, so slides follow the music accurately even when the computer is busy. **This machine's lead (ms)** sends slides slightly ahead of the cue to make up for the time the projector takes to show the picture; the value is saved on the computer, not in the project.

## Links on slides

A text layer can have a **Link while presenting**: choose **Run group** and the target Group, and whether to **Return to this slide** afterwards or carry on. The typical use is a "Song list" slide where each title points to that song's Group. Click a title, the song's script runs through its choruses, then you are back at the list.

Who can click links is set in the script bar of the Controller window:

- **Click on Output**: click right on the Master, as in PowerPoint.
- **Controller only**: only the Controller window can run links; clicking on the screen acts as Next, as usual.

## Control while presenting

The Controller window has a **Script** bar showing the current step `Step n/N`, the loop pass and the music timeline.

| Button | What it does |
|---|---|
| **Run** / **Pick a group with a script…** | Starts the script |
| **Pause** / **Resume** | Pauses both the music and the slides |
| **Exit loop** / **Exit now** | Leaves the loop the way you set, or at once |
| **Back / Forward N s**, or click the bar | Seeks the music and the slides follow; the ← → keys seek 5 seconds |
| **Follow music again** | Brings the slides back to the position of the music |
| **Stop script** | Ends it |

Links on the live slide are also listed here so you can click them from the Controller window. The **Drift** line shows the actual delay between a music cue and the moment the slide is sent, so you can adjust the lead. The ⛔ button (stop presenting) closes every Output and stops the script.

Phones can watch a running script but cannot control it yet.

## Moving to another computer

Scripts are saved in the project and travel with `.kon`. To send a single song, export the Group as a `.kgroup` package and choose to embed the music file.
