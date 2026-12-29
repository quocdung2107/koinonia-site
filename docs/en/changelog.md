---
title: Release history
description: The main changes in each version of Koinonia Bible.
sourceHash: "4b34f1368a"
---

# Release history

## 3.3.1 · December 27, 2026

This version includes every change from 3.2.0 and 3.3.0. Install it over the version you have; your data stays as it is.

**Phone camera over Wi‑Fi.** Open the remote control page on a phone and tap **Use this phone as a camera**. No app to install and no internet needed. Up to 4 phones; pick which camera goes on screen in the Sources column of the Controller window. A crowded Wi‑Fi network can make the picture stutter, so a separate router for the media team helps.

**Song library.** Save songs with lyrics by section, chords, several languages and several singing orders, and find them right inside Bulk import. The chord sheet can transpose; the Band screen on a phone shows the chords of the song on screen. Import and export ChordPro, JSON and OpenLyrics.

**Live notes while preaching.** Each line you type goes on screen at once; type `[TTH 1:1-6]` to pour in the Bible verses and split them into pages; type `[?` and a few words to find a verse when you don't remember the reference. Phones and laptops can write or translate for each screen through a browser. At the end, save it as a study notebook and export timestamps for YouTube chapters.

**Bible.** How Bible verses look is now set once in the theme. The 1925 Vietnamese Bible can switch between reference numbering and the printed Bible's numbering; merged verses show as "11-12". KJV1769 now has English book names (Genesis, GEN).

**Several projection screens.** Screens can run on their own, each with its own translation; pick the physical display right in the Controller window, and a screen goes back to the right display after you unplug and replug the cable.

**The Controller window** has three areas and a Prepare mode (Ctrl+E). One shared control block for every video on a slide.

**Languages.** All interface text and the phone page follow the language pack; right-to-left scripts are supported.

**Safer while presenting.** A slide that fails to draw keeps the last good picture on screen; Projects back themselves up; there is an Export error report button.

## 3.1.0 · December 7, 2026

**Group run scripts.** Each Group of slides can have its own script: the order of steps (one slide can appear several times, such as a chorus), loops, how long to hold each step and what to do at the end. A script runs on step timing or uses a music file as its clock, so lyrics change exactly with the music. See [Group run scripts](/guide/group-playback).

**Links on slides.** A text layer can point to another Group. Clicking it while presenting runs that Group's script and then returns to the list slide. Useful for a slide where you pick songs.

**`.kgroup` packages.** Pack one or more Groups with their slides, images, video, scripts, music and Output configuration to move them to another computer.

**Bible.** The **Settings → Bible** tab imports translations from XML, with a check that finds missing, duplicated and misplaced verses before importing. The two bundled translations (VIET1925 and KJV1769) have been fully re-checked; computers that already have the app update them when the new version opens.

**Accent-free search** now handles the Vietnamese letter "đ" correctly: typing `duc chua troi` finds "Đức Chúa Trời".

**Stop presenting** (the ⛔ button in the Controller window) closes every Output and stops the script that is running.

## 3.0.1 · December 1, 2026

The first version released on the Microsoft Store (MSIX package). Bibles moved to the user's data folder, so installations in a read-only location (Store, macOS, Linux) can still import and delete translations. The app now opens straight into Studio.

## 3.0 · November 2026

The biggest upgrade since the first release, focused on building slides.

**Redesigned Studio.** A single-row title bar, with an **Add content** button that opens one drawer for every source (Bible, bulk import, PowerPoint, Group packages). The right column has four tabs: Slide, Layers, Format, Animate. Select several layers to edit them together in one panel.

**Canvas.** Zoom from 10% to 400%, pan with the Hand tool or the Space key, and an off-canvas area for layers waiting to fly in. Eight resize handles, a rotation handle, layer flipping and guides while dragging.

**Designs, Layouts and Themes.** A separate **Design** page combines layouts (the position and text size of each box) and themes (colors, fonts, background) into a design for each type of content. Apply it to one slide, a group or every slide of the same type, with an option to keep manual edits.

**Slide generation with preview.** Songs, long text and Bible verses go through a Preview dialog: adjust the font size of each box and the number of parts for each section, and see in advance which slides shrink their text or still overflow.

**Study notebook** generates slides from the project's layouts and theme, with an outline slide, quotations and short Bible references such as `[GIA 3:16]`. Edit the notebook and **Regenerate** in the same place, keeping slides you edited by hand if you wish.

**Animations and transitions.** Stepped Enter/Exit effects, Emphasis, Motion paths drawn with the mouse, continuous motion and Falling particles. Six kinds of transition. Each Output remembers the step it reached on every slide.

**Animated backgrounds.** 16 GPU-drawn engines (starfield, aurora, candlelight, water, falling particles and more) plus Lottie animations. Ready-made seasonal presets and JSON packs for sharing.

**Automation and media.** Shared timers, "after N seconds" cues, automatic slide changes, background video, background music with fades and an Emergency stop button.

**PowerPoint import.** Reads `.pptx` files into editable slides, keeping text, images, shapes, transitions and most animations, with a fidelity report for each slide.

**Shape library** with 166 ready-made shapes, searchable in Vietnamese without accents.

**Live copy and the Sync button.** While you are presenting, Studio is a draft. Edit freely, then click **Sync** when you want the changes on screen.

**Cross-platform.** Installers for Windows, macOS and Linux. The packaged app is noticeably faster when editing slides with many layers.

## 2.1 · September 2026

Projects (`.kproj`, exported as `.kon`), Model Library and Collections, Group Locks, multiple Outputs with Screen Flow, Overlays, phone control with roles, Study notebook.

## 1.0 · July 2026

The first release: read, search and present the Bible on Windows.
