---
title: Animated backgrounds
description: Moving background scenes drawn by the GPU, Lottie animations, seasonal presets, step-by-step changes and JSON preset packs.
sourceHash: "8618d87b0d"
---

# Animated backgrounds

An animated background is a scene in continuous motion behind the text: a starfield, an aurora, candlelight, water, falling snow. It is drawn by the GPU in real time and is not a video, so it is light, never visibly loops and flows without a break between slides that share the same scene.

## Opening the Animated background dialog

In Studio's **Slide** tab, the **Background** section has a **Customize animated background…** button. The dialog has two tabs:

- **Scenes**: the scenes in use (up to three on top of each other, drawn from top to bottom) and the settings of the selected one.
- **Presets**: built-in presets and the ones you saved.

The preview uses the slide you are editing. If the text is hard to read on the background, the dialog shows the contrast ratio and suggests **Add 40% dark overlay**. **Apply to N selected slides** sets the same background on several slides.

## Available scenes

| Category | Scenes |
|---|---|
| Light | Light rays, Rays from background, Candlelight |
| Space | Starfield, Nebula, Galaxy, Aurora |
| Water | Water ripple, Water reflection, Raindrops on glass |
| Weather and nature | Fog, Falling particles (snow, leaves, petals, rain, fireflies, light dust, confetti, bokeh, your own image), Wind sway |
| Abstract | Moving gradient, Pin warp |
| Animation | Lottie animation |

Each scene has its own settings (color, density, speed, brightness, angle and so on) and a blend mode. **Shuffle** creates another variation of the same scene.

**Wind sway** and **Pin warp** make a background image move: double-click the image to add pins. Fixed pins hold part of the image still; swaying or bobbing pins pull the area around them.

**Lottie animation** accepts `.lottie` and `.lottie.json` files.

## Built-in presets

Christmas, Easter, Pentecost, Spring, Autumn, Worship night, Prayer, Galaxy, Aurora, Rain, Calm sea, Bokeh. When you have a scene you like, use **Save as preset**.

## Changing the background by step

An animated background can change its settings when the operator presses Next. Choose a Build step in the dialog and adjust the settings; when that step is reached, the scene moves smoothly to the new values over the time you set. For example, the sky can brighten as the last Bible verse appears.

## Animated backgrounds in themes and layers

A theme can carry an animated background too: slides with that theme get the scene automatically. An image layer can hold a scene of its own (**Layer scene**), which plays inside that layer's frame while presenting.

## Preset packs

**Export pack…** saves presets to a JSON file (up to 1 MB) to send to others; **Import pack…** loads one you received. A pack contains settings only; Lottie animations and images referenced by a path on your computer are not included. Presets and packs are stored on the computer, not in the session file.

## Performance

**Session settings → Default settings → Animated backgrounds → Quality on this computer**:

| Level | When to use it |
|---|---|
| Auto | The default; lowers quality by itself when the computer is slow and raises it again when there is room |
| High | A computer with a good graphics card |
| Saver | Office computers and older machines |
| Off | Shows a still frame only |

**Show performance meter on Output** helps you test the real projector before the service; remember to turn it off when you present.

On phones, animated backgrounds show a still frame by default to save battery; viewers can turn on the animated background if they want.

Images and Lottie files in a scene are referenced by their path on the computer, so when you take a session to another computer, copy those files too.
