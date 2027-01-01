---
title: Groups & Group Locks
description: Gather slides into the parts of a service, lock them so nothing shifts, and send a single Group to another computer.
sourceHash: "448248f60c"
---

# Groups & Group Locks

A Group holds slides that belong together: "Opening songs", "Scripture reading", "Sermon", "Announcements". Every song, Bible passage or PowerPoint file you add becomes a Group by itself, so most of the time you only drag Groups into the order of the service.

## Commands you'll use {#actions}

Select a Group in Studio's left column. The buttons above the list and the ⋯ menu change to match it.

| To | Do this |
|---|---|
| Move a Group | Drag it, or press Ctrl+X and then **Paste here** |
| Make a Group from existing slides | Select the slides, **Create new group** |
| Leave this part out today | **Hide/show whole group** |
| Change the words of a song | **Edit lyrics & regenerate** |
| Update a sermon written in a notebook | **Regenerate from notebook** |
| Keep the Group for another week | **File → Save to Saved slides** |
| Remove the Group but keep its slides | **Ungroup (keep slides)** |
| Delete everything | **Delete group (with slides)** |

Be careful with the last one: Undo can't bring back a Group deleted with its slides.

**Select even** and **Select odd** help with responsive readings, when you want one color for the leader and another for the congregation.

If some of a Group's slides have ended up elsewhere, **Regroup** brings them back. To be sure which slide comes first in the show, use **Show Flat list (true order)**.

## Group Locks {#five-independent-locks}

When several people work on one session, locks keep the finished parts from moving. Select a Group, open ⋯ **→ Lock group…** (**Full** mode) and turn on the ones you need:

| Lock | Makes sure that |
|---|---|
| **Order** | The Group's slides stay in order |
| **Group (contiguous block)** | No other slide gets in between |
| **Membership** | Nobody adds, removes or deletes its slides |
| **Canvas (aspect ratio)** | Only slides of the same shape are accepted, such as 16:9 |
| **Output** | The whole Group appears on one screen only |

If you try something a lock forbids, a **Blocked by Group Lock** box tells you which lock it is. Click **Unlock and continue** if you really need to, and **Lock again** when you're done.

## Keeping a Group for one screen {#locking-a-group-to-an-output}

Say your hall has a second output called "Bilingual". Lock the Group with the translated lyrics to it. From then on, pressing Next on the Main output skips those slides. You'll find them only when you control the "Bilingual" output, under **Locked for this Output**.

To have that screen show the right translation by itself each time the Main output changes, add [Screen Flow](/guide/outputs#luong-man-hinh).

## Sending one Group: .kgroup files {#goi-nhom-kgroup}

To send a single finished song, you don't need the whole session. Select the Group and choose ⋯ → **Export group package (.kgroup)…**. The file holds its slides, pictures, video and run script. Tick **Embed music files in the package** to include the music.

The other person opens **+ Add content → Group package** and chooses the file. The app asks which of their outputs the Group should use; then they click **Import**. The Group is added at the end of the open session. This needs **Full** mode.
