---
title: Layers & Format
description: Working with text, image, video and shape layers on the canvas; text formatting, fill and border, position and the shape library.
sourceHash: "a64c85270f"
---

# Layers & Format

Each slide has a background and a stack of layers. There are four kinds of layer: **text**, **image**, **video** and **shape**. A layer generated from a layout has a role (title, body and so on) and receives text according to that role; layers you add yourself are free layers.

## The Layers tab

The layers are listed in stacking order, topmost first. **Add layer** creates a text, image or video layer, or opens the **Shape library**. Each row has show/hide and lock buttons; a locked layer cannot be dragged by accident on the canvas. Double-click a name to rename it. Selecting in the list and on the canvas is the same thing: click, Ctrl and Shift work as they do everywhere else in the app.

## The Format tab

The sections always appear in the same order; any that do not apply to the selected kind of layer are hidden.

**Layer.** The layer's name, kind and role (if it came from a layout).

**Content.** The text of a text layer. For images and video: choose the file, how it fits (contain, cover, stretch), the focal point and zoom; video adds autoplay, loop, mute and volume. While presenting, Show control has a seek bar for video.

**Text.** Font, theme text style, size, bold, italic, underline, color, horizontal and vertical alignment, line spacing, text effects (shadow, outline, box background) and their strength. **Shrink text to fit the box** keeps long text inside its box. To style only part of the text, select it while editing and use **Format the selected text**.

**Fill and border.** The layer's background color, border color and thickness, and rounded corners. Shape layers also have gradient fill.

**Position and size.** Coordinates, width, height, keep proportions, rotation, flip horizontally, flip vertically. You can type into every number field.

With several layers selected, the shared sections appear in one panel. A field showing **Mixed** means the layers differ; editing it applies the value to all of them.

## Shape library

166 ready-made shapes in categories: arrows, stars, speech bubbles, flowchart, brackets, arcs and more. Search by name or category. Click a shape to insert it; if you insert several in a row, each is offset slightly so they do not stack exactly. An inserted shape is a shape layer whose color, border, gradient and rotation you can change and which you can animate. To put text in a shape, place a text layer on top.

## Slides and groups of slides

| Task | How |
|---|---|
| Duplicate a slide | **Duplicate slide** in the slide tree's command bar |
| Split a long slide in two | **Split slide into 2** |
| Merge two slides | Select exactly 2 slides, then **Merge 2 slides** |
| Duplicate a layer | **Duplicate** in the bar above the canvas; the copy is a free layer, and editing it does not affect the original |
| Group layers | **Group** moves several layers as one block, **Ungroup** separates them |
| Hide a slide from the playlist | Hide it in the tree; Next and Previous skip hidden slides |

## Overflowing text

Slides generated from content are measured as they are created: text shrinks to no less than 80%, then continues on a new slide if it is still too long. Slides that still overflow have a badge in the tree. By default Koinonia does not keep measuring while you edit by hand, so that editing stays smooth; click **Check all** to measure the whole session again, or turn on **Check text overflow while designing** in **Session settings → Default settings**.
