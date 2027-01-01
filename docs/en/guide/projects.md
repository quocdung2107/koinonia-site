---
title: Sessions
description: One session per service. How to create, open, send, restore and delete sessions, and how to use Templates.
sourceHash: "e905e084fc"
---

# Sessions

Each service is one session. It holds the slides, Groups, outputs, overlays and settings for that day. You make a new session each week, and the old ones stay so you can open them again.

Koinonia saves as you work. The name in the title bar shows which session you are in.

## Session library {#thu-vien-phien}

The **Session library** tab has six parts:

| Part | What's in it |
|---|---|
| **Sessions** | The services on this computer |
| **Collection** | Your church's songs, with chords. See [Songs](/guide/songs) |
| **Shared songs** | Songs other churches have shared (Full mode) |
| **Saved slides** | Groups you kept to use again. See [Saved slides](/guide/model-library) |
| **Music Library** | Groups that run with music |
| **Session Templates** | Settings to start a new session from |

## Creating and opening

Type a name in the new session box, choose a Template if you want one, and click **Create session**. Dates make good names, for example "Sunday Jan 10".

To open an older session, click **Open to edit** in its row. To move between recent ones, click the session name in the title bar and choose from the last five. Opening another session turns off every screen, so the app asks first if you are presenting.

**Quick view** shows what is in a session without opening it.

## Templates {#khuon-phien-tho-phuong}

A Template keeps the theme, layouts, slide transition and outputs, so you don't set them up every week. Koinonia has three: **Christmas service**, **Easter service** and **Sunday worship**.

To make one for your church, set up a session the way you like it, then click **Save as Template** in its row in the Session library.

A Template doesn't carry slides. With **Include content**, it also copies Groups you took from **Saved slides**, but not Groups you made inside the session.

::: warning Overlays and Screen Flow are not kept in a Template
In 3.4.0, a session made from a Template does not have the logo, clock or scrolling text of the original, and it has no Screen Flow. To keep both, copy last week's session as described below.
:::

### Copying a whole session

1. In last week's row, click **Export** and save the `.kon` file.
2. Click **Import session (.kon)** and choose that same file. You get a new session with everything in it, overlays included.
3. Rename it, delete the old slides and carry on.

The week after, export again from the newest session. Each `.kon` file can be imported only once on a computer.

## Sending it to another computer {#exporting-and-importing-kon}

**Export** packs the whole session into one `.kon` file, with its images, video and design. Copy it to the other computer and click **Import session (.kon)**, or on Windows just double-click the file.

If the two computers are paired, click **Send to another computer** in the session's row and skip the USB stick. Pairing is explained under [Songs](/guide/songs#dung-chung-giua-cac-may).

To send only a few Groups, use a [`.kgroup` package](/guide/groups#goi-nhom-kgroup).

## Backups {#ban-sao-luu}

While you work, Koinonia keeps a copy about every ten minutes, up to the ten most recent for each session. If you delete something by mistake, click **Backups** in the session's row, choose a time and click **Restore**. The copy opens as a new session, and the current one is left alone.

## Deleting

A deleted session is gone for good. The dialog tells you how many Groups and slides it holds and offers **Save to Saved slides before deleting**. You have to type the session's name before the delete button works.
