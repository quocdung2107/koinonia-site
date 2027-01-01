---
title: Troubleshooting
description: Common symptoms and fixes for installing, building slides, presenting and phone control.
sourceHash: "9a0bde1c60"
---

# Troubleshooting

In the middle of a service? Use the table at the end of the [Service checklist](/guide/service-checklist#xu-ly-su-co-giua-buoi). This page is for finding the cause.

## Installing and starting

**The app opened in Vietnamese.** That is the default the first time. See [Switch the app to English](/guide/getting-started#doi-sang-tieng-anh).

**Windows says "Windows protected your PC" when you run the MSI file.** The file is not code-signed. Choose **More info → Run anyway**, or install from the Microsoft Store.

**macOS says the app cannot be opened because the developer cannot be verified.** Go to **System Settings → Privacy & Security** and click **Open Anyway**.

**The AppImage does not run.** Make the file executable. Some distributions also need the FUSE package.

**The app keeps running after you close it.** Quit with the ✕ button of the main window to close all Outputs and the background process. If it is still there, end the Koinonia process in Task Manager (Windows) or Activity Monitor (macOS) and open the app again.

**Something in this guide is missing from the app.** You are in Basic mode. Switch to **Full** in **Settings → General**.

## Building slides

**Your slides are not there when you open the app.** Check the session name in the title bar; you may be in a different session. Click the name to switch. If you deleted something by mistake, use [Backups](/guide/projects#ban-sao-luu).

**Text is cut off or overflows.** Click **Check all** in the slide tree to find the slides. Fix them with **Split slide into 2**, turn on **Shrink text to fit the box**, or regenerate through **Preview** with more parts.

**You edited a theme but older slides did not change.** This is by design: slides keep a snapshot of the theme and layout from when they were generated. Use **Apply…** or **Regenerate**. See [Design](/guide/design#nguyen-tac-slide-giu-ban-chup).

**You cannot drag a slide and see "Blocked by Group Lock".** The Group is locked. The dialog names the lock; click **Unlock and continue** if you really want the change.

**A PowerPoint import is missing video, SmartArt or charts.** These cannot be imported yet; check each slide's report and add them back as image or video layers.

**A layout says it has no version for the aspect ratio you are using.** It is being stretched from another variant. Rearrange the slide, then use **Save as … variant**.

**A `[...]` reference in a notebook is not found.** Check the book code (shown in the Select a book dialog; the KJV uses English codes, the 1925 Vietnamese Bible uses Vietnamese ones), the chapter and the verse numbers. A range must stay within one chapter.

## Presenting

**You press Next but the screen does not change.** The Output is not open. Click **Start show** in Show control. If the output is **Independent**, it only takes commands from its own card.

**You edited a slide but the screen does not update.** While you are presenting, Studio is a draft. Click **Sync**.

**A slide is skipped when you press Next.** It is hidden, or it belongs to a Group locked to another Output. Open **Show Flat list (true order)** to check.

**You press Next and the whole slide appears at once.** No row in the **Run order** has the **Step** trigger.

**A secondary output does not follow the Main output, or is stuck on black.** It has a manual override or is blanked. Click **Follow Main screen** or **Unblank**; if that does not help, check Screen Flow.

**The projector shows the wrong display.** Check **Use physical display** in Session settings → Output, especially if you connected the projector after setting it up. **Identify** puts a number on each display.

**Animations or animated backgrounds stutter.** Lower **Animated backgrounds** to Saver, disable animations for that Output, or choose ⋯ **→ Turn animations off** in Show control. Turn on the performance meter to see how many frames the real projector can handle.

**Slides run out of time with the song.** Look at the **Drift** line under Script, and increase **This machine's lead** if slides are always late by the same amount.

**Images or Lottie backgrounds are missing when you open the session on another computer.** Images in animated backgrounds and Lottie files are referenced by their path on the computer and do not travel with `.kon`. Copy those files too.

## Phones

**The phone cannot open the page.** Check that the phone is on the right Wi-Fi (not mobile data) and that the server says **Running**, then try typing the IP address by hand.

**The PIN is rejected.** The PIN changes every time you start the server. The number of wrong attempts is limited.

**The browser shows a warning when you use a phone as a camera.** The page runs on your local network, so it has no public certificate. Choose to continue, then allow the camera.

**A button on the phone is dimmed.** The role does not allow that action; change it in **Manage roles**.

**The phone shows a red warning bar.** The Group that the role is limited to was deleted or has no slides left. Point the role to another Group.

**Slides on the phone look slightly different from the screen.** Phone browsers draw text a little differently. The projection screen is the reference.

## Timed lyrics

**Time lyrics cannot download.** The first time needs the Internet, for about 330 MB. If you downloaded the files on another computer, use **Use existing files…**.

**Many lines say "Doesn't match".** The words differ from the recording. Correct them, add any repeats that are missing, and time the song again.

## Recording

**The video has no sound from the mixer.** Check the cable and the output channel on the mixer, choose the right input under **Sound from the mixer**, and watch whether the **Sound level** bar moves. On Windows, check that the app may use the microphone.

**The sound comes before the picture.** Increase **Delay mixer sound**.

## Songs across computers

**The other computer is not found.** Both must be on the same network, run the same version of Koinonia and be allowed through the firewall on private networks. If it is not found automatically, type the address shown under the code.

**No connection over the Internet.** One of the two networks blocks direct connections. Use **Save Song bundle…** and move the file.

## Still not solved?

Check that you have the latest version, quit the app completely and open it again. If the problem remains, click **Export error report…** in **Settings → About**, then contact us through the [Support](/support) page.
