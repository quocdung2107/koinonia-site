---
title: Animations & Transitions
description: Stepped Enter/Exit animations, layer effects, run order, slide transitions and automatic actions.
sourceHash: "caba0b880a"
---

# Animations & Transitions

Koinonia divides motion into three levels, each edited in its own place:

| Level | The question | Edit it in |
|---|---|---|
| Layer animation | How does this layer appear, disappear and move? | The **Animate** tab |
| Transition | How does this slide replace the previous one? | The **Slide → Slide transition** section |
| Automation | What happens when nobody presses anything? | The **Slide → Automation** section |

All animations run on outputs and on phones, even when animation effects are turned off in Windows. You can turn them off for one output (**Session settings → Output**) or for all of them (⋯ **→ Turn animations off** in Show control). Animation editing is available in **Full** mode.

## Layer animation

Select one or more layers and open the **Animate** tab.

**Enter and Exit.** Style, direction, duration and delay. **Slide distance** decides how far the layer travels; the **From off-canvas** button works out the distance so the layer flies in from outside the slide. On the canvas, a dashed ghost shows where Enter starts and Exit ends.

**Layer effects.** Add several effects to the same layer. Each one can run together with Enter, after Enter finishes, or as a step in the run order:

| Effect | Examples |
|---|---|
| **Emphasis** | Pulse, Grow/Shrink, Spin, Teeter, Transparency, Color change, Bold flash |
| **Motion path** | Line, arc, loop; or draw the path with the mouse right on the canvas |
| **Continuous motion** | Drifting, swaying or orbiting for as long as the layer is shown |
| **Falling particles** | Snow, leaves, petals and more, falling from a shape layer |

Effects have a duration, a number of repeats (or repeat until the end of the slide) and auto-reverse. You can save an adjusted preset and use it again.

## Run order

The **Run order** list shows the Enter, Exit and effect rows of every layer on the slide. Each row has a trigger:

- **Step**: waits for the operator to press Next.
- **With previous**: runs together with the row before it.
- **Next**: runs when the row before it finishes.

Move rows up and down to change the order, and insert **+ Wait** to add a pause. **Preview** plays it in Studio. The rows of the selected layer are highlighted.

While presenting, each Output remembers the step it reached on every slide. If you leave a slide partway through and come back, it continues from that step; Show control shows `n/N` and a **Restart from the beginning** button.

## Slide transitions

There are six kinds: **Cut**, **Cross-fade**, **Fade through color**, **Slide**, **Wipe** and **Zoom**, with direction, duration and color (for Fade through color). **Old layers still run their own exit** lets each layer's Exit animation run during the transition.

Set the default transition for the whole session in **Session settings → Default settings → Session slide transition**; slides without their own choice follow it. New sessions use **Instant**. **Apply to N selected slides** sets several slides at once.

## Automation

The **Automation** section holds actions in the form *condition → action*. The conditions are **After** N seconds, **When timer ends** and **When video ends**. The actions are **Next**, **Go to slide**, **Back to start**, **Stop automatic**, **Start timer** and **Audio** (play, stop now, or fade out and stop a clip, with volume and fade time).

"After N seconds" actions run one after another as a chain. **Start** is either **Automatically on entering the slide** or **Manual** (the operator clicks **Start auto** in Show control). Pressing Next by hand cancels the pending chain; blanking the Main output pauses automation. Clear **All** (Esc) in Show control also stops automation and timers.

The timers used by automatic actions are created in **Session settings → Default settings → Session timers** and appear in the Sources column of Show control.

To run a whole song in time with music, use a [Group run script](/guide/group-playback) instead of setting automation on each slide.
