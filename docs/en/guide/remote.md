---
title: Phones
description: Use a phone to change slides, take sermon notes, read chords, show the Stage screen or act as a camera; approving devices and roles.
sourceHash: "33fb8af725"
---

# Phones

A phone, tablet or laptop on the same Wi-Fi connects to Koinonia through its browser. There is no app to install and no Internet needed.

![Three phone screens: the list of outputs, slide control and the Stage screen](/images/3.4/en/06-dien-thoai.webp)

| To | Approval needed? |
|---|---|
| **Watch full screen** | No |
| **Stage: next slide, clock, messages** | No |
| **Band: chord sheet** | No |
| **Request control** of the slides | Yes |
| **Request seat: Write** or translate | Yes |
| **Use this phone as a camera** | You choose which picture goes on screen |

## Starting the server

In Studio, click **Remote Control**, then **Start server**. The panel shows the **PIN**, the **IP address** and a QR code.

If the server cannot start, another program may be using port 8770. If no LAN address is found, check that the computer is connected to Wi-Fi or a wired network.

Scan the QR code with the phone's camera (or type the IP address into a browser) and enter the PIN. Anyone with the PIN can see what is being presented, so give it only to people who need it.

## Changing slides from a phone

The person with the phone taps **Request control** on an output. The request appears under **Pending requests**; choose a **Role** and click **Approve**. **Revoke** takes a device's access away.

Slides on the phone are drawn by the same engine as the projection screen, including animations, images, video and timed lyrics.

If two people press at almost the same moment on the same output, the later command is refused so that the slides don't jump twice. Just press again.

## Roles

**Manage roles** defines who may do what (Full mode):

| Setting | Options |
|---|---|
| **Applies to screen** | Main or a secondary output |
| **Allowed actions** | Prev/Next · First/Last slide · Blank screen · Toggle overlays · Follow main screen |
| **Limit to Group** | One Group only, or the entire list |

For example, a "Pastor" role on Main with Prev/Next only, limited to the "Sermon" Group.

With a Group limit, Prev/Next stop at the ends of the group; if the screen is outside the group, Next jumps to its first slide. If the group is deleted or empty, the buttons are locked with a warning bar; point the role to another group to clear it. The computer checks every command against the role. Roles are saved in the session.

## Band and Stage {#ban-nhac-va-san-khau}

**Band: chord sheet** shows the lyrics and chords of the current song and follows the section being sung. Each player can transpose on their own device.

**Stage** is for speakers and worship leaders: the current slide, the next slide, the time, timers and messages from the operator. One tablet in front of the pulpit is enough. Send messages from the **Sources** column of Show control.

Both always follow the Main output.

## Sermon notes from another device

**Request seat: Write Main screen** lets someone type [Live notes](/guide/live-notes) from a phone or laptop. A screen with its own language has its own translation seat.

## A phone as a camera {#dien-thoai-lam-camera}

Tap **Use this phone as a camera** and allow the browser to use the camera. Up to four phones can send at once. The first time, the browser warns about a certificate because the page runs on your local network; choose to continue.

In Show control, add a **Live source (camera)** overlay and choose the phone. The picture goes straight over your Wi-Fi, so its quality depends on the signal in the hall; try it before the service.

## Language

The phone page uses the language of Koinonia on the computer, including language packs you have added. You can also choose another one on the phone.

## Not available yet

Phones cannot control timers, Clear all or Group scripts.
