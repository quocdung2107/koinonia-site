---
title: Adding content
description: Generate slides from Bible verses, songs, long text, PowerPoint and Group packages, with a Preview dialog before you create them.
sourceHash: "958c34fcb3"
---

# Adding content

All content enters a session through one place: the **+ Add content** button in Studio. The drawer has four tabs: **Bible**, **Bulk import**, **PowerPoint** and **Group package**.

Generated slides use the design (layouts and theme) the session has chosen for that type of content. See [Design](/guide/design).

## Bible {#kinh-thanh}

This tab shows the verses selected in the Bible tab as a tree of Translation → Book → Chapter, which you can reorder with the up and down buttons. You can generate at any level: **Generate all**, or the generate icon on a translation, book or chapter . By default each verse gets its own slide; to put several on one slide, change **Scripture display** in the [theme](/guide/design#chu-de). Verses already generated show how many slides they have.

Slides made from a study notebook do not need this tab; see [Study notebook](/guide/notebook).

## Bulk import {#nhap-hang-loat}

Paste a long block of text and choose the **Content type**: Song, Sermon, Scripture or Text.

**Songs.** Paste the lyrics with a blank line between sections. Label a section at its start if you like: `[Chorus]`, `Verse 2:`. Koinonia recognises verses, choruses, pre-choruses, bridges, intros and endings. If the song is already in the [Collection](/guide/songs), search for it by title or lyrics; if it is new, **Save to Collection** so you never have to type it again.

| Option | What it does |
|---|---|
| Song title, Author / source | Used for the cover slide and the Group name |
| **Singing order** | For example `V1 C V2 C B C`; leave it empty to follow the written order; **Suggest** inserts the chorus after every verse |
| **Add a cover slide**, **Add an ending slide** | First and last slides of the song |
| **Max lines per slide** | Limits the number of lines on a slide |
| **Join lines into continuous text** | Removes the line breaks in the lyrics and splits each section into slides of roughly equal length (on by default) |
| **Show section labels on slides** | Shows "Chorus", "Verse 1" and so on (off by default) |
| **Remove chords** | Strips chords from lyrics copied from a chord sheet |

**Text and sermons.** Each passage between two `---` marks becomes a slide, in the same order. **Remove blank lines**, **Remove line breaks** and **Format Bible text** help clean up text pasted from elsewhere.

Click **Create Slides** to generate right away, or **Preview…** to adjust first.

### Editing and regenerating

Songs and bulk-imported text remember their source. Select the song's Group and use **Edit lyrics & regenerate** (songs) or **Edit & regenerate**: the drawer reopens with the exact text you entered. When you are done, click **Regenerate** to replace the old slides in place. If some slides were edited by hand, the app asks whether to **Keep edited slides** or **Overwrite all**.

## The Preview dialog

**Preview** (in Bulk import and in the verse tree) shows every slide about to be created before anything is written to the session.

- **Font size for this run**: adjust the text size of each box for this run only; the layout in the library does not change. **Use layout** restores the original size.
- **Parts**: at the start of each section, increase or decrease the number of slides that section is split into.
- The **Shrunk** and **Overflow** badges show which slides had to shrink their text or still do not fit; **Show only slides to check** filters to those slides.
- For songs, maximum lines, joined lines and section labels can be adjusted right in the dialog.

**Create N slides** uses exactly what is on display. For bulk import, your adjustments are remembered for the next **Regenerate**.

## PowerPoint

The **PowerPoint** tab reads a `.pptx` file into editable Koinonia slides, in a new Group named after the file. A preview grid lets you tick the slides to import.

Kept: text and its formatting, images, freeform and preset shapes (as shape layers whose color, border and gradient you can edit), backgrounds, transitions, stepped Enter/Exit animations, emphasis, motion paths, automatic slide timing and notes.

Not imported yet: video, audio, SmartArt, charts, WordArt, and emf/wmf/tiff images.

Each slide and the file as a whole get a three-level report: **Exact**, **Approximate** (for example, Arial, Calibri and Times are replaced with the closest Noto font) and **Skipped**. Read the report before you click **Import N slides** so you know what to adjust.

## Group package

The **Group package** tab imports a `.kgroup` file (Groups with their slides, images, scripts, music and Outputs) into the open session (**Full** mode). See [Groups & Group Locks](/guide/groups#goi-nhom-kgroup).
