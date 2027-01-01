---
title: Group run scripts
description: Let a whole song follow its music, color the lyrics as they are sung, make an instrumental and start songs from a list.
sourceHash: "a23703189b"
---

# Group run scripts

A run script turns a Group of slides into something that runs by itself. You set it up once, and on the day you just start it. It suits songs with recorded music and announcements that loop before the service.

This needs **Full** mode, which you turn on in **Settings → General**.

![Lyrics colored in time with the music on the projection screen](/images/3.4/en/01-loi-theo-nhac.webp)

## Make a song follow its music {#creating-a-script}

1. In Studio, select the song's Group and choose ⋯ → **Create run script…**.
2. Click the slides in the left column in the order they are sung. If the chorus is sung three times, click it three times. If the slides are already in the right order, click **Add all in order**.
3. Under **Clock**, choose music and then the music file.
4. Click **Listen**. Each time the next slide should appear, press **M**. The app records the time and moves to the next step, so you're finished when the song ends.
5. Play it again. Where a slide is off, select that step, use **Listen from 1.5 s before this cue** and mark it again.

If the lyrics are already [timed to the music](#loi-theo-nhac), you can skip the marking. **Set slide cues from lyrics** does step 4 for you.

## Without music {#music-as-the-clock}

Choose the clock that runs by steps. In each step, **Hold** is the number of seconds the slide stays. Leave it empty and the slide waits for the operator to press Next.

To repeat part of it, such as looping announcements, select those steps and create a loop. Set how many times it runs, or choose **Repeat until Exit loop**.

**At the end** decides what happens when the script finishes: stay on the last slide, start over, go to the next Group, or return to the slide that started it.

## Lyrics that change color {#loi-theo-nhac}

On the projector and on phones, the words change color as they are sung. Choose the music for the Group first, then open the **Timed lyrics** tab in the run script dialog.

If you have a lyrics file with times, click **Import LRC file…**. If not, Koinonia can listen and work out the times:

1. Click **Time lyrics from the music…** and paste the words.
2. Choose **Fast** or **Thorough**. Thorough takes three to four times as long and gives more exact times.
3. Click **Time lyrics** and wait. The first time, the computer downloads about 330 MB and needs the Internet. After that it doesn't, because the listening happens on your own computer.

Then play the song through once. A line marked **Doesn't match** usually means the recording has different words. Correct them and click **Re-time this line**. If one syllable changes color too early or too late, use **Adjust syllable timing**. If everything is off by the same amount, use **Shift the whole song**.

The listening was trained on Vietnamese. For songs in English or other languages, use an LRC file.

The words can be shown as **Two alternating lines**, **Whole section** or **Scrolling lines**. You can color them **Syllable by syllable** or **Whole line**, and choose the **Sung text colour**. Show control has a button to turn the coloring off during the show.

### Instrumentals

**Make instrumental** removes the voice and leaves the music for the congregation to sing with. It takes a few minutes. Afterwards, choose **Instrumental** or **Original** under **Music played by the script**.

Only do this with recordings your church has the right to use.

## Click a title and the song starts {#links-on-slides}

You can make a "Song list" slide where clicking a title runs that song and then comes back to the list.

Select the text layer with the title, find **Link while presenting**, choose **Run group** and pick the song's Group. For what happens afterwards, choose **Return to this slide**.

At first, you can click right on the projection screen, as in PowerPoint. If you're worried about accidental clicks, change it to **Controller only** in the Scripts section of Show control.

## During the show {#control-while-presenting}

Scripts are in the Sources column of Show control. Click a name to run it. While it runs you can see the current step and the time bar of the music.

| Button | What it does |
|---|---|
| **Pause**, **Resume** | Stops the music and the slides together, then carries on |
| The time bar | Click to jump; the slides follow. The ← → keys jump 5 seconds |
| **Exit loop** | Leaves the part that is repeating |
| **Follow music again** | Puts the slide back where the music is, if someone pressed something |
| **Stop script** | Stops it completely |

While a script runs, automation set on individual slides has no effect.

If your projector shows the picture a little late, adjust **This machine's lead (ms)** in the run script dialog. The number is saved on this computer.

Phones can watch a running script but can't control it yet.

## Moving to another computer

Run scripts travel in the session's `.kon` file. To send one song only, export a [group package](/guide/groups#goi-nhom-kgroup) and tick the box that embeds the music.
