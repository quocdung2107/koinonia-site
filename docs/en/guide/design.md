---
title: Design
description: "Ready-made sets, layouts, themes, text styles, Scripture display, applying and updating slides."
sourceHash: "d2fc5edc54"
---

# Design

![The Design tab with ready-made sets for seasons and colors](/images/3.4/en/04-bo-dung-san.webp)

## Start from a ready-made set

The **Design** tab has 13 sets **From Koinonia**: Christmas, New Year, Easter, the Cross, Love, Peace, Hope and six color sets. Each has pages for songs, Scripture, sermons and text. To change the background, the library has 73 pictures ready to use.

The rest of this page is for people who want to adjust things themselves.

## Layouts and themes

Koinonia splits the look of a slide into two independent parts:

| | **Layout** | **Theme** |
|---|---|---|
| Decides | The position, size and text size of each box (title, body, reference and so on) | Colors, fonts, text styles, background, color overlay, logo |
| Aspect ratio | Each layout has variants for 16:9, 4:3 and others | Does not depend on the ratio |
| Examples | A song cover, a Bible verse within a sermon | "Warm dark", "Christmas" |

A **design set** brings together one layout for each kind of page of a content type (cover, body, Bible verse, ending and so on) with one theme. For example, a design set for Songs consists of a cover layout, a lyrics layout and an ending layout.

## The principle: slides keep a snapshot {#nguyen-tac-slide-giu-ban-chup}

When a slide is generated or has a design applied, it copies the layout and theme into itself. Editing a theme or layout in the library does **not** change existing slides; only slides generated afterwards use the new version. To update older slides, you choose to **Apply** or **Regenerate**. This way, editing the design for next week never disturbs last week's session.

## The Design page

Open it with the **Design** tab in the title bar. The left column has **Design sets** and **Parts** (**Layouts** and **Themes**), each with a button to create a new one. Choose an item to edit it in the main area. **Advanced** adds margins, aspect ratios, text shrinking and line styles.

Every change is **saved automatically**, with Undo, Redo and **Back to opened version**. An item in use by the current session shows a note about scope: edits apply only to slides generated afterwards, with an **Update slides…** button if you want to change existing slides too, or **Duplicate to edit separately**. Built-in layouts and themes cannot be edited directly; duplicate one to get your own copy.

### Themes {#chu-de}

- **Colors**: text, background, accent, secondary.
- **Fonts**: a heading font and a body font, with a **Suggested pair**. 85 font families are included.
- **Typography**: Level 1 to Level 4, Paragraph, Bullet, Quote, Scripture, Scripture reference, Note and Emphasis, each with its own font, line spacing, letter spacing, color, bold, italic, capitals and effects (shadow, outline, box background).
- **Background**: color, image (and how it fits), color overlay and its strength, animated background, logo.
- **Scripture display**: one verse per page or several together, normal or superscript verse numbers, where the reference goes, full or short book names. It applies to Bible slides, notebooks and Live notes.
- **Layouts that suit this theme**: suggestions that the layout picker lists first.

A theme holds no text sizes. Text size belongs to the layout.

### Layouts

The layout editor places boxes by role (Title, Subtitle, Heading, Body, Lyrics, Bible verse, Reference, Section label, Author / source, Speaker, Date) and sets the text size of each one. Each box is a container: one body box can hold several lines in different text styles. Text that is too long shrinks to no less than 80% of its original size and then continues on the next slide, preferably splitting at the end of a sentence or at a comma.

A layout can have variants for each aspect ratio. If there is no variant for the ratio you are using, Koinonia tells you and stretches an existing variant for the time being.

### Design sets

Choose a design set to see all its pages under one theme. Click a card to enlarge it, double-click to edit that page's layout, or use **Change layout…** to pick a different one.

## Choosing a design for a session

In **Session settings → Default settings** you set the session's **Default theme**, its **Default layouts per page kind**, and a design set for each content type (Scripture, Song, Sermon, Text). The **App default** option uses the built-in layouts with the session's theme. The design set selector is also available in the **Add content** drawer and in the notebook's **Create slides** mode, so you can switch as you generate.

Changing the session's design set does not change existing slides. When the selected set differs from the one used last time, the regenerate dialog reminds you.

## Applying to existing slides

In the **Slide** tab of Studio's right column, the **Design** section lets you choose a layout (previewed with that slide's own text and theme) and a theme. The **Apply…** button asks for a scope:

- This slide
- The selected slides
- The whole group containing this slide
- Every slide in the session with the same content type and role

The **Keep manual edits** option preserves what you changed by hand on the slide (a text color, the size of one layer and so on). Applying a layout only moves boxes that have a role; layers you added yourself stay as they are.

## Manual edits and going back

Editing a design-generated layer by hand (its size, color or font) marks that layer **Edited by hand, differs from layout/theme**. **Back to layout/theme** discards the manual edits; **Use theme** and **Use layout** discard only the text style or the text size.

Deleted a box that came from the layout, such as the verse reference? Go to **Slide → Slide content** and click **Show again**.

## Saving a layout from a slide

Arranged a slide by hand and like the result? In the layout picker, **+ Save this layout** stores the positions of the layers as a reusable layout (without the text). **Save as … variant** adds the arrangement as an aspect ratio variant of an existing layout.
