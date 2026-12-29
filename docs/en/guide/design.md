---
title: Layouts & Themes
description: "Shared design for generated slides: layouts, themes, text styles, designs for each content type, applying and regenerating."
sourceHash: "cd5dec8947"
---

# Layouts & Themes

Koinonia splits the look of a slide into two independent parts:

| | **Layout** | **Theme** |
|---|---|---|
| Decides | The position, size and text size of each box (title, body, reference and so on) | Colors, fonts, text styles, background, color overlay, logo |
| Aspect ratio | Each layout has variants for 16:9, 4:3 and others | Does not depend on the ratio |
| Examples | A song cover, a Bible verse within a sermon | "Warm dark", "Christmas" |

A **Design** brings together one layout for each slide role of a content type (cover, body, Bible verse, ending and so on) with one theme. For example, a Design for Songs consists of a cover layout, a lyrics layout and an ending layout.

## The principle: slides keep a snapshot {#nguyen-tac-slide-giu-ban-chup}

When a slide is generated or has a design applied, it copies the layout and theme into itself. Editing a theme or layout in the library does **not** change existing slides; only slides generated afterwards use the new version. To update older slides, you choose to **Apply** or **Regenerate**. This way, editing the design for next week never disturbs last week's project.

## The Design page

Open it with **Menu → Layout & theme design**. The left column is a tree with three groups, **Designs**, **Layouts** and **Themes**, each with a button to create a new one. Choose an item to edit it in the main area.

Every change is **saved automatically**, with Undo, Redo and **Back to opened version**. An item in use by the current project shows a note about scope: edits apply only to slides generated afterwards, with an **Apply to N slides…** button if you want to update them now, or **Duplicate to edit separately**. Built-in layouts and themes cannot be edited directly; duplicate one to get your own copy.

### Themes

- **Colors**: text, background, accent, secondary.
- **Fonts**: a heading font and a body font, with a **Suggested pair**. The library has 87 font families that look the same on the projection screen and on phones.
- **Typography**: nine text levels (Level 1 to Level 4, Paragraph, Bullet, Quote, Note, Emphasis), each with its own font, line spacing, letter spacing, color, bold, italic, capitals and effects (shadow, outline, box background).
- **Background**: color, image (and how it fits), color overlay and its strength, animated background, logo.
- **Layouts that suit this theme**: suggestions that the layout picker lists first.

A theme holds no text sizes. Text size belongs to the layout.

### Layouts

The layout editor places boxes by role (Title, Subtitle, Heading, Body, Lyrics, Bible verse, Reference, Section label, Author / source, Speaker, Date) and sets the text size of each one. Each box is a container: one body box can hold several lines in different text styles. Text that is too long shrinks to no less than 80% of its original size and then continues on the next slide, preferably splitting at the end of a sentence or at a comma.

A layout can have variants for each aspect ratio. If there is no variant for the ratio you are using, Koinonia tells you and stretches an existing variant for the time being.

### Designs

Choose a Design to see all its roles under one theme. Click a card to enlarge it, double-click to edit the layout of that role, or use **Change layout…** to pick a different layout for the role.

## Choosing designs for a project

In **Settings → Default settings** you set the project's **Default theme**, its **Default layouts per slide kind**, and a Design for each content type (Scripture, Song, Sermon, Text). The **App default** option uses the built-in layouts with the project's theme. The Design selector is also available in the **Add content** drawer and in the notebook's **Create slides** mode, so you can switch as you generate.

Changing the project's Design does not change existing slides. When the selected Design differs from the one used last time, the regenerate dialog reminds you.

## Applying to existing slides

In the **Slide** tab of Studio's right column, the **Design** section lets you choose a layout (previewed with that slide's own text and theme) and a theme. The **Apply…** button asks for a scope:

- This slide
- The selected slides
- The whole group containing this slide
- Every slide in the project with the same content type and role

The **Keep manual edits** option preserves what you changed by hand on the slide (a text color, the size of one layer and so on). Applying a layout only moves boxes that have a role; layers you added yourself stay as they are.

## Manual edits and going back

Editing a design-generated layer by hand (its size, color or font) marks that layer **Edited by hand, differs from layout/theme**. **Back to layout/theme** discards the manual edits; **Use theme** and **Use layout** discard only the text style or the text size.

## Saving a layout from a slide

Arranged a slide by hand and like the result? In the layout picker, **+ Save this layout** stores the positions of the layers as a reusable layout (without the text). **Save as … variant** adds the arrangement as an aspect ratio variant of an existing layout.
