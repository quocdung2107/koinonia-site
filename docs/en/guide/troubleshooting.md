---
title: Troubleshooting
description: What to do when Koinonia won't open, slides don't change, a phone won't connect or a video has no sound.
sourceHash: "aeecf47a1d"
---

# Troubleshooting

If you are in the middle of a service, go to the [quick table](/guide/service-checklist#xu-ly-su-co-giua-buoi). This page is for finding the cause when you have time.

## Installing and starting

**Windows says "Windows protected your PC".** The MSI file has no digital signature, so Windows asks. Choose **More info → Run anyway**, or install from the Microsoft Store.

**macOS won't open it.** Go to **System Settings → Privacy & Security** and click **Open Anyway**.

**The app opened in Vietnamese.** That's how it starts the first time. See [Switch the app to English](/guide/getting-started#doi-sang-tieng-anh).

**Linux: nothing happens when you click the AppImage.** The file needs permission to run. Open its properties and allow it. Some versions of Linux also need the FUSE package.

**The app keeps running after you close it.** Everything stops only when you close the main window with ✕. If it's still there, end Koinonia in Task Manager (Windows) or Activity Monitor (macOS).

**The guide mentions a button you can't find.** Switch to **Full** mode in **Settings → General**.

## Making slides {#building-slides}

**Your slides aren't there when you open the app.** Look at the session name in the title bar; you may be in another session. If you deleted them, get them back from [Backups](/guide/projects#ban-sao-luu).

**Text is cut off or doesn't fit.** Click **Check all** to find every slide that overflows. For a single slide, use **Split slide into 2** or turn on **Shrink text to fit the box**.

**You changed the theme but old slides look the same.** Slides you already made don't change by themselves. Click **Apply…** in the Slide tab. [Why it works this way](/guide/design#nguyen-tac-slide-giu-ban-chup)

**A slide won't move and a "Blocked by Group Lock" box appears.** Someone locked that Group. If you're sure, click **Unlock and continue**.

**Parts of a PowerPoint file are missing.** Video, sound, SmartArt and charts can't be imported yet. The quickest fix for a chart is to save it as a picture and add that to the slide.

**A `[...]` reference in a notebook says it can't be found.** Check the book code in the Select a book window, then the chapter and verse numbers. One reference covers verses in one chapter only. For a passage that runs over two chapters, type two references.

## Presenting

**You press Next and the screen doesn't change.** See whether you've clicked **Start show**. If you have, check that the card selected in the top row of Show control is the right screen.

**You edited a slide but the screen still shows the old one.** Click **Sync**.

**Next skips a slide.** That slide is hidden, or its Group is locked to another output.

**Lines should appear one at a time, but the whole slide comes up.** In the slide's **Run order**, those lines must be set to **Step**.

**The picture is on the wrong screen.** Turn on **Prepare**, click **Identify** and choose the screen again. This often happens when the projector is plugged in after Koinonia was opened.

**A second screen is stuck or black.** Click **Follow Main screen** on its card. If that doesn't help, check its [Screen Flow](/guide/outputs#luong-man-hinh).

**Animated backgrounds or animations stutter.** Set the [background quality](/guide/backgrounds#hieu-nang) to **Saver**. If that isn't enough, open ⋯ → **Turn animations off** in Show control.

**Slides are always a little behind the music.** Hover over the time bar in the Scripts section to see the delay, then adjust **This machine's lead (ms)** in the run script dialog.

**An animated background lost its picture on another computer.** Pictures and Lottie files used in animated backgrounds are not in the `.kon` file. Copy them over and choose them again.

## Phones

**The code scans but the page doesn't open.** The phone must be on the same Wi-Fi as the computer, not on mobile data. Guest Wi-Fi often stops devices from seeing each other, so try another network.

**The browser says the page isn't secure.** The page comes from your own computer, which the browser doesn't recognize. Choose to continue.

**The PIN is rejected.** It changes each time the server starts, so look at the one on the computer now. After five wrong tries the phone waits 30 seconds, and longer if it happens again.

**A button on the phone is grayed out.** That phone's role doesn't allow it. Change it in **Manage roles**.

**There is a red warning bar.** The Group for that role was deleted or has no slides left. Choose another Group for the role.

## Timed lyrics

**The listening files won't download.** The first time needs the Internet for about 330 MB. If your connection is slow, download them on another computer, copy them over and click **Use existing files…**.

**Many lines say "Doesn't match".** The singer on the recording uses other words than the ones you pasted, or repeats a section. Change the lyrics to what you hear and time them again.

## Recording

**The video has no sound.** See whether the **Sound level** bar moves when someone speaks into a microphone. If it doesn't, check the cable, the mixer's output channel and the input you chose. On Windows, also check that the app may use the microphone.

**The music is in the video twice.** Turn off **Also record sound from Koinonia (music, videos)**.

**The sound comes before the picture.** Raise **Delay mixer sound**.

## Sharing songs between computers {#songs-across-computers}

**The computers can't find each other.** They must be on the same network and run the same version of Koinonia. If Windows asks about the firewall, allow private networks. If that doesn't help, type the address shown under the code.

**They won't connect from different networks.** Many networks block this kind of connection. Send the songs with **Save Song bundle…**.

## Still stuck? {#still-not-solved}

Update to the latest version and try again. If the problem is still there, click **Export error report…** in **Settings → About** and send us the file through the [Support](/support) page.
