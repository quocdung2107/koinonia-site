---
title: Release history
description: The main changes in each version of Koinonia Bible.
sourceHash: "e5be8af06f"
---

# Release history

## 3.4.0 · January 1, 2027

**Timed lyrics.** Words on screen change color as they are sung, in three layouts: two alternating lines, the whole section, or scrolling lines. Import the timing from an LRC file, or let Koinonia listen to the music and time the lyrics on your own computer. You can also make an instrumental for the congregation to sing along to. See [Group run scripts](/guide/group-playback#loi-theo-nhac).

**Songs across computers.** Pair two computers with a 6-digit code, and songs you add or edit on one go to the other. For computers on different networks, use a Song bundle or turn on sync over the Internet. You can also send a whole session to a paired computer.

**Shared songs.** Browse and copy songs that churches have made public, with no account. A church that signs in with Google and is approved once can publish its own songs. See [Songs](/guide/songs#bai-hat-chia-se).

**Record a screen to video** as an MP4 file, with sound from your mixer. See [Show control](/guide/controller#ghi-video-man-chieu).

**A Stage screen for phones and tablets.** Speakers and worship leaders see the current slide, the next slide, a clock and messages from the operator.

**Design.** 13 ready-made sets for seasons, themes and colors. 73 background pictures in the library. Three sample Session Templates: Christmas service, Easter service and Sunday worship.

**Overlays.** Animations when turned on and off, custom-designed overlays, templates with fill-in fields, and lists of names for two-line announcements.

**The Session library** is now in the title bar. Click the session name to open one of your five latest sessions. The app always has a session open, so the Local Playlist is gone.

**Group Locks.** When a lock blocks an action, click **Unlock and continue** to go ahead. Turning locks on and off can be undone.

**Connections (API)** let other devices or software on your local network change slides. Off by default.

**Data safety.** The app finishes saving every change before its window closes.

## 3.3.1 · December 27, 2026

**Basic and Full modes.** New users see only what they need to prepare and show a service, with a five-step guide.

**Safer presenting.** If a slide fails, the screen keeps the picture it has. Sessions are backed up automatically; restore one with the **Backups** button.

**Right-to-left scripts** such as Hebrew and Arabic display correctly on slides and in the interface. The phone page can use language packs.

**Bible.** English book names for the KJV. The 1925 Vietnamese Bible can switch to the verse numbers of the printed book.

**Sections** can be created quickly from your Groups.

## 3.3.0 · December 23, 2026

**A song library** with chords, transposing, capo, lyric translations and singing order. Import ChordPro and OpenLyrics, export chord sheets. The band can read chords on their phones.

**Phones as cameras.** Connect up to four phones over Wi-Fi and choose which picture goes on screen.

**Scripture display** is set in the theme: how verses are split, where the reference goes, verse numbers. Type `[?` while writing to find a verse by its words.

**Cut, copy and paste Groups.** Videos on slides have sound and a seek bar.

## 3.2.0 · December 20, 2026

**Live notes.** Type sermon points onto the screen line by line while the speaker talks; type a reference and the verse appears. See [Live notes](/guide/live-notes).

**A new Show control window.** Choose the display for each screen right there, with an Identify button. Each screen can have its own Bible translation or run **Independent** of the main screen.

**Live sources.** Put a camera or capture device full screen, behind the slide text or in a corner.

**A redesigned interface** with light and dark themes, shortcuts for each area, and copy and paste for layers, slides and formatting.

**Session Templates** keep the theme, layouts, outputs and overlays.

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
