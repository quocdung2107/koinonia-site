---
title: Study notebook
description: Write a lesson in blocks, type short Bible references and generate slides from the session's design.
sourceHash: "64588b1780"
---

# Study notebook

The study notebook is where you write a sermon or lesson right beside the Bible. You write in blocks of content; Koinonia turns the text into a set of slides using the session's layouts and theme, puts them in a Group, and regenerates them in the same place when you edit the text.

Open it with the **Study notebook** tab in the right column of the Bible tab. **+ Create** makes a new notebook; click an existing notebook to open it. **Hide Bible** gives the notebook the full width of the window.

## Three modes

| Mode | Use it to |
|---|---|
| **Compose** | Write, add, delete and arrange blocks, format text |
| **Read back** | Read the lesson like a printed page, with no editing buttons |
| **Create slides** | Preview the slides, adjust page breaks, generate slides |

## How a notebook is organised

**Topics.** Tags for the whole notebook, shared with Notes.

**Title slide.** Choose the **Key verse** from the Bible verses in the notebook. The **Bible** line lists every reference in the lesson; click **Update** once the content is final to recalculate it.

**Lesson content.** There are two kinds of block: **+ Add selected verses** brings the verses you have selected in as a Bible block; **+ Add text block** adds a block for your own writing. Consecutive verses from the same chapter are grouped into one collapsible block that moves and is deleted as a whole chapter.

## Typing in a text block

Koinonia works out the role of each line from the way you type it, so there is no style to choose:

| You type | It becomes |
|---|---|
| The first line of the block | Heading |
| `# text` | A heading on any line |
| `## `, `### `, `#### ` at the start | Smaller headings |
| `- ` at the start | A bullet |
| `>`, `!`, `~` at the start | A quote, emphasis, a small note |
| `// text` | A private note, shown only in Compose and Read back, never on slides |
| A whole line inside double quotes `"..."` or `“...”` | A quotation, set in the theme's quote style |
| `[PSA 23:1]` or `[PSA 23:1-3]` on a line of its own | Bible verses, looked up automatically and shown with the full reference |
| A reference inside a sentence: `As [JHN 3:16] says` | The reference is replaced with the full book name |
| Any other line | Body text |

Type `[` for book name suggestions, or `[?` and a few words to find a verse by its text. The book code is the short code shown in the Select a book dialog: the KJV uses English codes, and the 1925 Vietnamese Bible uses Vietnamese ones (`TTH` is Psalms, `GIA` is John). To name a translation, put its code before a dot: `[KJV1769.PSA 23:1]`. Long verses continue over several slides, labelled 8:9a, 8:9b. A verse range must stay within one chapter. A reference that cannot be found is flagged as you write.

The same line markers work in [Live notes](/guide/live-notes#ky-hieu-dau-dong), and every live notes session is saved as a notebook.

Each line break makes a new line, and each line of body text is one press of Next when you present.

Text formatting has two phases. While you type, the editor is plain text. Click outside or press Esc to move to the formatting phase: select some text, then use **Bold**, **Italic**, **Underline**, a preset color, **Choose another color** or **Clear formatting**. Double-click to go back to typing.

## Creating slides

**Create slides** mode shows each slide frame exactly as it will look on screen, using the theme and layouts of the open session. To change colors, fonts, background or arrangement, go to [Design](/guide/design), not the notebook.

Lines are placed in frames by height, and no line is ever cut in half. Click a line in a frame to select it, then use **Pull up to previous frame** or **Push down to next frame** to force a break; the lines after it rearrange themselves. **Reset manual breaks** removes every forced break. If a single line still overflows its frame, the app tells you how many lines overflow; shorten them in Compose.

Options: **Repeat title when overflowing**, **Add an outline slide** (a list of the headings), **Add an ending slide**.

Click **Generate N slides**. The slides go into a Group named after the notebook. Manual breaks are saved with the notebook for the next time.

## Editing and regenerating

After editing the notebook, return to **Create slides** and choose **Regenerate into group "..."** to replace the slides of the old Group in the same position in the session, or **Create a new group** to keep the old version. In Studio, the **Regenerate from notebook** command on the Group also brings you here.

If you edited some slides by hand since the last time, the app asks whether to keep or overwrite them. It also tells you how many manual breaks no longer match because the content changed.
