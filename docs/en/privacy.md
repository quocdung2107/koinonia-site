---
title: Privacy policy
description: How Koinonia Bible handles your data.
sourceHash: "2b2090d1f6"
---

# Privacy policy

*Applies to Koinonia Bible on Windows (including the Microsoft Store version), macOS and Linux. Updated January 2, 2027.*

## Summary

Koinonia Bible runs on your own computer. The app does not send usage statistics, has no ads and does not track you. Everything you create is stored on that same computer, except what you choose to send to another computer or share on the Internet.

## Data stored on your computer

The app stores the following in the user's data folder on the computer:

- Bibles and any translations you import.
- Notes, highlighted verses, topics and study notebooks.
- Sessions (`.kproj` files) and their backups, the song Collection, Saved slides, Templates, layouts and themes.
- Images, video and audio you add to slides (copies, or paths to the original files).
- Screen recordings you make, in the folder you choose.
- Interface settings, per-computer settings and the error log.

None of this data is sent anywhere unless you use the sharing features described below. Uninstalling the app and deleting the data folder removes all of it. When you choose to export a `.kon` or `.kgroup` file, that file contains the content you selected for export and goes wherever you send it.

## Phone control

When you turn on **Remote Control**, the app opens a web server on your local network (port 8770) so that phones on the same Wi-Fi can connect. The server runs only when you turn it on, requires a PIN, and the operator must approve each device before it can control anything. The slide content, images and video being presented are sent to phones on that local network; the app does not send them to the Internet. The device name sent by the phone is used only to show it in the approval list on the computer.

Your operating system may ask you to allow the app to accept network connections the first time you turn this on. This feature needs that permission.

Anyone with the PIN can see what is being presented, the chord sheet and the Stage screen, including slide notes and the messages you send there.

## Camera and microphone

The app uses a camera only when you add a **Live source**, and uses a microphone or audio input only when you choose sound for that source or choose **Sound from the mixer** for a recording. When you use a phone as a camera, the picture goes straight from the phone to the computer over your Wi-Fi.

Picture and sound are saved only when you start a recording, as a file on your computer. The app does not send them anywhere. If a recording shows or contains the voice of other people, you are responsible for asking their permission before sharing it.

## Timed lyrics

The first time you click **Time lyrics**, the app downloads the models that listen to the singing (about 330 MB) from GitHub, or from Hugging Face if GitHub is unavailable. These services see your computer's Internet address, as with any download. The music and lyrics are processed on your computer and are not sent anywhere.

## Connections (API)

This is off by default. When you turn it on, other programs on the computer that have the connection key can read the session name and the slide list, and change slides. Other machines on the network can connect only if you also turn on **Let other machines on the network control**.

## Songs shared between computers

When you pair two computers, songs and any sessions you send go directly from one computer to the other, encrypted. By default they exchange data only on your local network.

If you turn on **Sync over the Internet**, the two computers find each other with the help of the Koinonia server on Supabase and STUN servers run by Cloudflare and Google. These servers see your computer's Internet address. The connection details are encrypted, and your songs and sessions do not pass through and are not stored on any server.

## Account and shared songs

You need an account only if your church wants to share songs on the Community page. Viewing and copying shared songs needs no account.

If you sign in with Google, the Koinonia server on Supabase receives the email address, name and profile picture of that Google account. The sign-in session is encrypted and stored on the computer using the operating system's security mechanism. Your email address is not shown to others.

The rules for what may be published are in the [Terms of use](/terms#quy-dinh-noi-dung).

When you click **Make public** on a song, its lyrics, chords, author and source, together with your church's name and city or province, are put on the Internet where anyone can see them. Notes, tags and slide settings are not sent. You can remove a song at any time, but copies other people have taken stay on their computers. To delete your account and everything you shared, contact us through the [Support](/support) page.

The Community page counts how many times each song is opened per day and records the words you search for. This is used to list the most viewed songs and to learn which songs churches look for and cannot find. These figures carry no Internet address, account or identifier. The Supabase server still sees your computer's Internet address and keeps connection logs for about a day, as with any website you open. Please do not type private information into the search box.

When you report a song, the reason and any contact details you enter are sent to the site operator.

## Permissions the app requests

The Microsoft Store version declares three permissions:

- **Uses all system resources** (full trust): to open presentation windows on several screens, read the image, video and PowerPoint files you choose, and run a control server on the local network. This permission is not used to read any data beyond the files you open yourself.
- **Webcam**: for Live sources.
- **Microphone**: for Live source sound and for recording a screen to video.

If you refuse the webcam or microphone in Windows settings, the rest of the app works as usual.

## Error reports

The app never sends error reports by itself. **Export error report** in **Settings → About** saves the error log and your computer's configuration as a text file, which you can read first and send yourself.

## Children

The app is not directed at children and does not knowingly collect information from them. The person who registers a church must be 18 or over.

## Changes to this policy

When this policy changes, this page is updated with the effective date. If a later version adds another feature that sends data elsewhere, that feature will be optional and will be described here before it is released.

## Contact

Questions about privacy: [quocdung.hs@gmail.com](mailto:quocdung.hs@gmail.com).
