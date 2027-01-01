---
title: Group run scripts
description: Run a Group of slides by steps or in time with music, with lyrics that change color as they are sung, instrumentals, loops, links on slides and script control while presenting.
sourceHash: "8226a009a1"
---

# Group run scripts

A script turns a Group into an item that runs by itself. A song with a repeating chorus, an instrumental with slides changing on the beat, a loop of announcements before the service: you set it all up once in the script, and while presenting the operator only has to click **Run**.

Scripts are available in **Full** mode (**Settings → General**).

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

The audio is fully decoded and scheduled in advance, so slides follow the music accurately even when the computer is busy. **This machine's lead (ms)** sends slides slightly ahead of the cue to make up for the time the projector takes to show the picture; the value is saved on the computer, not in the session.

## Timed lyrics {#loi-theo-nhac}

The words on the slide change color as they are sung, on the projection screen and on phones.

![Song lyrics changing color with the music on the projection screen](/images/3.4/en/01-loi-theo-nhac.webp)

Choose the Group's music first, then open the **Timed lyrics** tab in the script dialog. There are two ways to get the timing:

- **Import LRC file…** if you already have the lyrics with time stamps.
- **Time lyrics from the music…**: paste the lyrics, choose **Fast** or **Thorough** and click **Time lyrics**. Koinonia separates the vocals and listens to each syllable on your own computer. The first time needs the Internet to download about 330 MB, once only.

Then listen and correct:

- A line marked **Doesn't match** differs from the recording. Fix the words, then **Re-time this line**.
- **Adjust syllable timing** when one syllable changes color too early or too late.
- **Shift the whole song** when every line is off by the same amount.
- **Set slide cues from lyrics** so the slides change at the right moment too.

There are three layouts: **Two alternating lines**, **Whole section** and **Scrolling lines**. Color the text **Syllable by syllable** or by **Whole line**, and choose the **Sung text colour**. While presenting, the **Timed lyrics** button in Show control turns the coloring on and off.

The listening model was trained on Vietnamese. For songs in other languages, importing an LRC file gives better results.

### Instrumentals

Click **Make instrumental** to remove the vocals and keep the backing for the congregation to sing along to; it takes a few minutes. Then choose **Instrumental** or **Original** under **Music played by the script**. Do this only with recordings your church may use.

## Links on slides

A text layer can have a **Link while presenting**: choose **Run group** and the target Group, and whether to **Return to this slide** afterwards or carry on. The typical use is a "Song list" slide where each title points to that song's Group. Click a title, the song's script runs through its choruses, then you are back at the list.

Who can click links is set under Script in Show control:

- **Click on Output**: click right on the Main output, as in PowerPoint.
- **Controller only**: only Show control can run links; clicking on the screen acts as Next, as usual.

## Control while presenting

**Script** in the Sources column of Show control shows the current step `Step n/N`, the loop pass and the music timeline.

| Button | What it does |
|---|---|
| **Run** / **Pick a group with a script…** | Starts the script |
| **Pause** / **Resume** | Pauses both the music and the slides |
| **Exit loop** / **Exit now** | Leaves the loop the way you set, or at once |
| **Back / Forward N s**, or click the bar | Seeks the music and the slides follow; the ← → keys seek 5 seconds |
| **Follow music again** | Brings the slides back to the position of the music |
| **Stop script** | Ends it |

Links on the live slide are also listed here so you can click them from Show control. The **Drift** line shows the actual delay between a music cue and the moment the slide is sent, so you can adjust the lead. **End show…** closes every output and stops the script.

Phones can watch a running script but cannot control it yet.

## Moving to another computer

Scripts are saved in the session and travel with `.kon`. To send a single song, export the Group as a `.kgroup` package and choose to embed the music file.
