---
title: Phones
description: Change slides from a phone, open chord sheets for the band, a Stage screen for the speaker, or use a phone as a camera.
sourceHash: "31da573ba8"
---

# Phones

Any phone, tablet or laptop on the same Wi-Fi as the computer can connect to Koinonia. People scan a code and it opens in their browser. They don't install anything, and the Wi-Fi doesn't need Internet access.

![The start page on a phone, the Stage screen and a chord sheet](/images/3.4/en/06-dien-thoai.webp)

## Connecting a phone for the first time {#starting-the-server}

1. On the computer, in Studio, click **Remote Control**, then **Start server**.
2. Scan the QR code with the phone's camera.
3. The browser will warn that the page isn't secure. That's because the page comes from your own computer, which has no certificate like the ones Internet sites have. Choose to continue: on an iPhone, open the details and visit the website; on Android, tap Advanced, then proceed. A phone usually asks only once.

The QR code already contains the PIN. Anyone who types the address by hand also has to enter the four-digit **PIN** shown in the panel. It changes each time you start the server. After five wrong tries, a phone has to wait 30 seconds.

Anyone with the PIN can see everything you present, so give it only to people who need it.

## Changing slides from a phone

On the phone, tap **Request control** for the screen you want. On the computer, the request appears under **Pending requests**; choose a role and click **Approve**. The phone can now go to the next and previous slides. **Revoke** takes that away.

If the operator and the phone press at the same moment, the second command is ignored so the slides don't jump twice. Press again.

## Band and Stage {#ban-nhac-va-san-khau}

Anyone with the code can open these two pages without approval.

**Band: chord sheet** shows the lyrics and chords of the song on screen and moves to the section being sung. Each player can change the key on their own device without affecting anyone else. There are chords only if the song came from the [Collection](/guide/songs).

**Stage: next slide, clock, messages** is for the preacher and the worship leader. It shows the current slide, the next one, the time, the slide's Notes and any [message](/guide/controller#loi-nhan-san-khau) from the operator. The text size can be changed right there. One tablet in front of the pulpit will do.

On an iPhone, to fill the whole screen, tap Safari's Share button and choose Add to Home Screen.

## Using a phone as a camera {#dien-thoai-lam-camera}

1. On the phone, tap **Use this phone as a camera** and allow the camera.
2. On the computer, click **Approve**.
3. On the phone, tap **Start sending**. Hold it sideways and don't lock the screen.
4. In Show control, add a **Live source (camera)** overlay and choose **Selected camera (camera switcher)**. See [how to add an overlay](/guide/overlays).

Up to four phones can connect. With two or more, the **Camera switcher** in the **Sources** column lets you preview each angle; click the one you want, then **Take**.

Phones send the picture only, no sound. How smooth it is depends on the Wi-Fi in the hall, so try it before the service with the phone where it will stand.

## Sermon notes from another device

Choose **Request seat: Write Main screen** to type [Live notes](/guide/live-notes#nguoi-khac-go-tu-đien-thoai-hoac-laptop) from a laptop or phone. Each screen in another language has its own seat for translating.

## Giving each person the right access {#roles}

Suppose the pastor only needs Next and Previous within the sermon. Open **Manage roles** (**Full** mode) and make a "Pastor" role for the Main output. Allow only previous and next, and under **Limit to Group** choose the "Sermon" Group. Pick that role when you approve the pastor's phone. At the last slide of the Group it stops and can't wander into the next part.

Other things a role can allow are jumping to the first or last slide, blanking the screen, toggling overlays and making a secondary screen follow Main again. Roles are saved in the session.

If the Group is deleted, the buttons on the phone are locked and a warning appears. Choose another Group for the role and they work again.

## Language

The phone page uses the computer's language. Anyone who prefers another one can change it on their own phone.

## If it won't connect {#not-available-yet}

- **The server won't start:** another program may be using port 8770. Restart the computer and try again.
- **There is no IP address:** the computer isn't on a network. Check the Wi-Fi or the cable.
- **The code scans but the page doesn't open:** the phone is on mobile data or a different Wi-Fi. Guest Wi-Fi often stops devices from seeing each other.

Phones can't control timers, Clear all or a Group's run script yet.
