---
title: Troubleshooting
description: Common symptoms and fixes for installing, building slides, presenting and phone control.
sourceHash: "73c597d444"
---

# Troubleshooting

In the middle of a service? Use the table at the end of the [Service checklist](/guide/service-checklist#xu-ly-su-co-giua-buoi). This page is for finding the cause.

## Installing and starting

**The app opened in Vietnamese.** That is the default the first time. See [Switch the app to English](/guide/getting-started#doi-sang-tieng-anh).

**Windows says "Windows protected your PC" when you run the MSI file.** The file is not code-signed. Choose **More info → Run anyway**, or install from the Microsoft Store.

**macOS says the app cannot be opened because the developer cannot be verified.** Go to **System Settings → Privacy & Security** and click **Open Anyway**.

**The AppImage does not run.** Make the file executable. Some distributions also need the FUSE package.

**The app opens slowly or keeps running after you close it.** Quit with the ✕ button of the main window to close all Outputs and the background process. If it is still there, end the Koinonia process in Task Manager (Windows) or Activity Monitor (macOS) and open the app again.

**After an update, Reader is missing older translations.** Since 3.1.0 the installer includes only VIET1925 and KJV1769. Import other translations again from their XML files in **Settings → Bible**.

## Building slides

**Slides you edited are gone when you reopen the app.** You were in the Local Playlist. Check the project name badge in the Studio title bar; use **File → Save to Model Library** to rescue the content, then work inside a project.

**Slides cannot be generated and the app takes you to the project page.** Generating slides needs an open project.

**Text is cut off or overflows.** Click **Check all** in the slide tree to find the slides. Fix them with **Split slide into 2**, turn on **Shrink text to fit the box**, or regenerate through **Preview** with more parts.

**You edited a theme but older slides did not change.** This is by design: slides keep a snapshot of the theme and layout from when they were generated. Use **Apply…** or **Regenerate**. See [Layouts & Themes](/guide/design#nguyen-tac-slide-giu-ban-chup).

**You cannot drag a slide and see "Blocked by Group Lock".** The Group is locked. The dialog names the lock; turn it off if you really want the change.

**A PowerPoint import is missing video, SmartArt or charts.** These cannot be imported yet; check each slide's report and add them back as image or video layers.

**A layout says it has no version for the aspect ratio you are using.** It is being stretched from another variant. Rearrange the slide, then use **Save as … variant**.

**A `[...]` reference in a notebook is not found.** Check the book code (shown in the Select a book dialog; in 3.1.0 the bundled translations use Vietnamese codes), the chapter and the verse numbers. A range must stay within one chapter.

## Presenting

**You press Next but the screen does not change.** The Output is not open. Click the present button in the Controller window.

**You edited a slide but the screen does not update.** While you are presenting, Studio is a draft. Click **Sync**.

**A slide is skipped when you press Next.** It is hidden, or it belongs to a Group locked to another Output. Open **Show Deck Tree (true order)** to check.

**You press Next and the whole slide appears at once.** No row in the **Run order** has the **Step** trigger.

**A secondary output does not follow the Master, or is stuck on black.** It has a manual override or is blanked. Click **Follow Master** or **Un-blank**; if that does not help, check Screen Flow.

**The projector shows the wrong display.** Check **Use physical display** in Settings → Output, especially if you connected the projector after setting it up.

**Animations or animated backgrounds stutter.** Lower **Animated backgrounds** to Saver, disable animations for that Output, or turn off animations everywhere with the button in the Studio title bar. Turn on the performance meter to see how many frames the real projector can handle.

**Slides run out of time with the song.** Look at the **Drift** line in the script bar, and increase **This machine's lead** if slides are always late by the same amount.

**Images or Lottie backgrounds are missing when you open the project on another computer.** Images in animated backgrounds and Lottie files are referenced by their path on the computer and do not travel with `.kon`. Copy those files too.

## Phones

**The phone cannot open the page.** Check that the phone is on the right Wi-Fi (not mobile data) and that the server says **Running**, then try typing the IP address by hand.

**The PIN is rejected.** The PIN changes every time you start the server. The number of wrong attempts is limited.

**A button on the phone is dimmed.** The role does not allow that action; change it in **Manage roles**.

**The phone shows a red warning bar.** The Group that the role is limited to was deleted or has no slides left. Point the role to another Group.

**Slides on the phone look slightly different from the screen.** Phone browsers draw text a little differently. The projection screen is the reference.

## Still not solved?

Check that you have the latest version, quit the app completely and open it again, then contact us through the [Support](/support) page.
