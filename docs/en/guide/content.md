---
title: Adding content
description: Bring Bible verses, songs, sermons and PowerPoint files into a session, and preview the slides before you create them.
sourceHash: "f9ba11b5d0"
---

# Adding content

In Studio, click **+ Add content**. The panel has tabs for **Bible**, **Bulk import** and **PowerPoint**, plus **Group package** in Full mode.

New slides take the colors, fonts and layout of the [design](/guide/design) the session is using.

## Bible {#kinh-thanh}

First go to the Bible tab in the title bar and click the verses you want. Back in Studio, open **+ Add content → Bible**. Your verses are there, sorted by translation, book and chapter.

Click **Generate all** to make slides for every verse. For one chapter only, click the icon in that chapter's row.

Each verse gets its own slide. To put several on one slide, change **Scripture display** in the [theme](/guide/design#chu-de).

## Bulk import {#nhap-hang-loat}

This tab takes a long piece of text and splits it into slides. Choose the **Content type** first, because each type is split in its own way.

### Songs

If the song is in the [Collection](/guide/songs), type its title or a line from it. If not, paste the lyrics with a blank line between sections:

```
Verse 1:
Morning by morning we lift up our song
Thanking the Lord who has loved us so long

Chorus:
Praise Him forever, praise Him today
His love for His children will not pass away
```

Koinonia understands labels such as `Verse 2:`, `[Chorus]` or `Bridge:`. A section with no label counts as a verse. Lyrics copied from a chord site may still have chords in them; the slides show only the words.

You don't need to paste a repeated chorus again. In **Singing order**, type something like `V1 C V2 C B C`, where V is a verse, C the chorus and B the bridge. **Suggest** puts the chorus after each verse for you.

You can also add a cover and an ending slide, limit the number of lines per slide and show section labels. **Join lines into continuous text** is on to begin with and divides the lyrics into slides of roughly equal length. Turn it off to keep the line breaks as you pasted them.

### Text and sermons

Type `---` where a new slide should start. Text pasted from elsewhere often has extra blank lines or breaks in odd places. **Remove blank lines** and **Remove line breaks** clean that up.

A long sermon with headings and many Bible verses is better written in a [Study notebook](/guide/notebook), which divides it into slides more neatly.

### Editing and regenerating

If you spot a mistake after creating the slides, select the song's Group in the slide list and use **Edit lyrics & regenerate** for songs or **Edit & regenerate** for other text. The text you pasted comes back. Fix it, regenerate, and the old slides are replaced where they are.

If you had changed some of those slides by hand, the app asks whether to **Keep edited slides** or **Overwrite all**.

## Preview {#the-preview-dialog}

Click **Preview…** to see all the slides before they are made. Here you can adjust:

- **Font size for this run** changes the text size for this batch only. Your design stays as it is.
- **Parts** splits a verse or section over more slides, or fewer.
- **Show only slides to check** leaves just the slides whose text was shrunk or still doesn't fit.

When it looks right, click the **Create … slides** button at the bottom.

## PowerPoint {#powerpoint}

Choose a `.pptx` file, tick the slides you want and import them. They go into a new Group named after the file, and you can edit their text and colors like any other slide.

Text, pictures, shapes, backgrounds, transitions and most animations come across. **Video, sound, SmartArt, charts and WordArt do not**, so you'll need to add those again.

Microsoft fonts such as Arial and Calibri are replaced with similar ones. Check the report on each slide before importing: **Exact** matches the original, **Approximate** deserves a look, and **Skipped** lists what could not be brought in.

## Group package

This opens a `.kgroup` file someone sent you: a few Groups of slides with their pictures, music and scripts. See [Groups & Group Locks](/guide/groups#goi-nhom-kgroup).
