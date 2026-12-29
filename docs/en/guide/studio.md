---
title: Studio
description: The Studio screen in 3.1.0, the zoomable canvas, the four editing tabs and the main actions.
sourceHash: "948f01c19f"
---

# Studio

Studio is where you build and arrange slides. The app opens here every time it starts.

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Tree · File · [Project ✕] · ↶ ↷ │  + Add content  │ Controller · Sync ·   │
│                                 │                 │ Phone · Settings …     │
├───────────────┬─────────────────┴───────────────┬────────────────────────┤
│ Slide / group │ Layer bar: Align · Order ·      │ Slide │ Layers │ Format │
│ commands      │ Group · Duplicate · Delete      │ │ Animate              │
│               │                                 │                        │
│ Tree of       │            CANVAS               │   Editing panel        │
│ Groups &      │                                 │   for the active tab   │
│ Slides        │ Zoom · Select/Hand · Off-canvas │                        │
└───────────────┴─────────────────────────────────┴────────────────────────┘
```

## Title bar

| Area | Buttons |
|---|---|
| Left | Show/hide the slide tree · **File** menu (Save to Model Library, Apply Model) · badge of the open project · **Undo** (Ctrl+Z) · **Redo** (Ctrl+Shift+Z) |
| Center | **+ Add content**: opens the drawer that generates slides from the Bible, bulk import, PowerPoint and Group packages |
| Right | **Controller** · **Sync** (while presenting) · **Remote Control** (with the number of devices waiting for approval) · **Settings** · **Back to Reader** · Project Hub · animations on/off for the whole app · interface theme |

The app-wide animation button turns off layer animations on every Output and overrides each Output's own setting. Use it when the projector stutters.

## Left column: the slide tree

The tree shows the Groups and the slides in them, with **Not in any group** at the end. Above the tree is a command bar that changes with your selection: with slides selected you can split, merge, duplicate, add to a group and delete; with a Group selected you can rename, lock, add a run script, export a package and regenerate. See [Groups & Group Locks](/guide/groups) for details.

Two quick ways to make a slide: **Layout slide** (title and body using a shared layout) and **Blank slide**.

Selection works the same way across the app: click to select one, Ctrl to add or remove, Shift to select a range. Dragging an item inside the selection drags the whole block.

**Show Deck Tree (true order)** shows the exact order that Next and Previous will follow. **Check all** measures every slide again and marks those whose text still overflows.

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
| **Animate** | Enter/Exit animations, layer effects, the run order of steps |

The Format tab is available only when a layer is selected. Select several layers to edit them in one panel; a field showing **Mixed** means the layers differ, and editing it applies the value to all of them.

More detail: [Layers & Format](/guide/slides), [Animations & Transitions](/guide/animation), [Animated backgrounds](/guide/backgrounds).

## Draft and Sync

When you are not presenting, every edit in Studio goes straight into the project. While you are presenting, the screens read the **live copy** and Studio is a draft: you can edit freely and the congregation sees nothing change. The **Sync** button shows a dot when there are changes that have not been sent; click it to send the draft to every screen. The Controller window has the same button.
