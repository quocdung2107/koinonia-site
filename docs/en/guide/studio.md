---
title: Studio
description: Studio in Koinonia 3.4.0, the slide tree, the zoomable canvas, the four editing tabs and the main actions.
sourceHash: "4c9eaefe96"
---

# Studio

**Studio** is where you build and arrange slides. The app opens here every time it starts.

![Studio: the slide tree, the canvas and the editing column](/images/3.4/en/03-soan.webp)

## Toolbar

| Area | Buttons |
|---|---|
| Left | Show/hide the slide tree · **File** menu (**Save to Saved slides**, **Apply Model**) · **Undo** (Ctrl+Z) · **Redo** (Ctrl+Shift+Z) |
| Center | **+ Add content**: Bible, Bulk import, PowerPoint, Group package |
| Right | **Remote Control** (with the number of devices waiting for approval) · **Sync** while presenting · **?** (shortcuts, first five steps) · **Session settings** |

## Left column: the slide tree

The tree shows the Groups and the slides in them, with **Not in any group** at the end. The buttons above it act on what you have selected: add to a group, move up or down, hide, delete; the rest are under ⋯. See [Groups & Group Locks](/guide/groups) for details.

Two quick ways to make a slide are at the bottom of the column: **Layout slide** and **Blank slide**.

Click to select one item, Ctrl to add or remove, Shift to select a range. Dragging an item inside the selection drags the whole block. Cut, copy and paste slides or whole Groups with Ctrl+X, Ctrl+C and Ctrl+V; cutting and pasting moves them.

**Show Flat list (true order)** shows the exact order that Next and Previous will follow. **Check all** measures every slide again and marks those whose text still overflows.

## Canvas

The canvas shows the selected slide in its true aspect ratio. Click a layer to select it, drag to move it (guides appear near edges and centers; hold Alt to turn them off), and double-click a text layer to edit the text in place.

| Action | How |
|---|---|
| Zoom | Ctrl + scroll, pinch on a touchpad, or Ctrl + `=` / `−`; from 10% to 400% |
| Fit to window | Ctrl + 0, or double-click the area outside the slide |
| Pan | Scroll (vertical), Shift + scroll (horizontal), the **Hand** tool (H), hold Space, or the middle mouse button |
| Back to selecting | **Select** (V) |
| Area outside the slide | **Off-canvas** dims the layers that sit outside the slide, so you can place layers waiting to fly in. Turn it off to see exactly what the screen shows |

A selected layer has eight resize handles and one rotation handle; Shift keeps proportions while resizing and snaps to 15° steps while rotating. Each drag is one Undo step.

The bar above the canvas acts on the selected layers: **Align** (align and distribute), **Order** (bring forward, send backward), **Group / Ungroup**, **Duplicate**, **Delete**, **Deselect**.

## Right column: four tabs

| Tab | Contents |
|---|---|
| **Slide** | Name, notes, frame; the slide's layout and theme; background (color, image, video, animated background); transition; automation |
| **Layers** | List of layers: add text, images, video, shapes; show/hide; lock; rename (double-click); select as on the canvas |
| **Format** | Content, text, fill and border, position and size of the selected layer |
| **Animate** | Enter/Exit animations, layer effects, the run order of steps (Full mode) |

The Format tab is available only when a layer is selected. Select several layers to edit them in one panel; a field showing **Mixed** means the layers differ, and editing it applies the value to all of them.

More detail: [Layers & Format](/guide/slides), [Animations & Transitions](/guide/animation), [Animated backgrounds](/guide/backgrounds).

## Draft and Sync

While you are presenting, the screens read the **live copy** and Studio is a draft: you can edit freely and the congregation sees nothing change. The **Sync** button shows a dot when there are changes that have not been sent; click it to send the draft to every screen. Show control has the same button.

No key in Studio sends a slide to the screens except **Ctrl+Enter**, which shows the selected slide.

## Copying layers and formatting

- **Ctrl+C, Ctrl+V** on a layer: you can paste it into another slide. With several slides selected, it is pasted into all of them.
- **Copy format** copies the style of a layer, or of the whole slide when no layer is selected; **Paste format** applies it to what you have selected.
- The arrow keys nudge a layer by 1 px; hold Shift for 10 px.

The full list is under the **?** button in the toolbar.
