---
title: Animations & Transitions
description: Bring text in line by line, add effects, choose how slides change and let slides run by themselves.
sourceHash: "3a10b7bc25"
---

# Animations & Transitions

This page is for sermons where points appear one at a time, or announcement slides that run by themselves before the service. If you only show lyrics and Scripture, you can skip it.

Transitions between slides are available in both modes. Layer animations and automation need **Full** mode.

## Show lines one at a time {#layer-animation}

1. In Studio, select the text or shape layer.
2. Open the **Animate** tab. Under **On enter**, choose an effect such as a fade.
3. Look at **Run order** below. Lines set to **Step** wait for you to press Next.
4. Click **Preview**.

**On exit** does the reverse. Direction, duration and delay are next to each effect. To make text fly in from outside the slide, click **From off-canvas**.

## Layer effects

A layer can also move while it's on screen. Under **Layer effects**, add one of these:

- **One-shot** effects are Emphasis and Motion path. Use them to draw attention to something. You can draw a motion path with the mouse on the slide.
- **Looping** effects include Breathe, Bob, Sway, Drift, Ken Burns and Falling particles. They run until you leave the slide.

Each effect has a start setting: **With enter**, **After enter**, **On next click**, or tied to the line before it.

## Run order

This list shows everything that happens on the slide, from top to bottom. Each line is one of three kinds:

- **Step** waits for the operator to press Next.
- **With previous** runs together with the line above.
- **Next** runs when the line above has finished.

Move lines up or down to change the order. Add **+ Wait** for a pause.

If you leave a slide halfway and come back, it continues from the same step. Show control displays the step, for example `2/5`, and has a **Restart from the beginning** button.

## From one slide to the next {#slide-transitions}

New sessions use **Instant**, which simply switches slides. To change it for the whole session, go to **Session settings → Default settings → Session slide transition**.

For a single slide, go to **Slide → Slide transition** and choose **Cut**, **Cross-fade**, **Fade through color**, **Slide**, **Wipe** or **Zoom**. For lyrics, a short cross-fade is usually easiest on the people singing.

## Slides that run by themselves {#automation}

This suits announcements before the service. In the **Slide** tab, under **Automation**, you set a condition and an action:

- When: after a number of seconds, **When timer ends** or **When video ends**.
- What: go to the next slide, jump to a slide, go back to the first, start a timer, or play and stop sound.

A slide can start on its own when you reach it, or wait for you (**Manual (press the button in Controller)**). If you press Next while it's running, your press wins. Esc stops everything, timers included.

Countdown timers are created in **Session settings → Default settings → Session timers**.

To make a whole song follow its music, use a [Group run script](/guide/group-playback). You won't have to time each slide.

## Turning movement off

If the computer is slow, or someone in the room gets dizzy, turn animations off for one screen in **Session settings → Outputs**, or for every screen with ⋯ → **Turn animations off** in Show control.

If animations don't run, check those two places first. Turning off animation effects in Windows makes no difference to Koinonia.
