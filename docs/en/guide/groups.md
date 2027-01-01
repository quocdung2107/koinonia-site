---
title: Groups & Group Locks
description: Organise a service with Groups, five independent locks that keep things in place, locking a Group to an Output and .kgroup packages.
sourceHash: "42866987a6"
---

# Groups & Group Locks

A Group is a named set of slides in Studio's slide tree: "Opening songs", "Scripture reading", "Sermon", "Announcements". Groups are the unit you arrange, lock, save for later, attach a run script to and package for another computer. Slides that belong to no group are under **Not in any group**.

Groups are how you organise; the **playlist** is the actual presenting order. The two usually match but do not have to. **Show Flat list (true order)** always gives you the exact answer.

## Actions

Select a Group and the command bar above the tree shows the commands for it.

| Task | Command |
|---|---|
| Create, rename, duplicate, merge | **Create new group**, **Rename**, **Duplicate group**, **Merge with another group** |
| Cut, copy, paste | Select the Group in the tree, Ctrl+X or Ctrl+C, then **Paste here** in the new place. Cutting and pasting moves it |
| Add or remove slides | Drag slides into the group, **Add to another group**, **Remove from this group** |
| Hide the whole group from the playlist | **Hide/show whole group** |
| Bring a group's scattered slides back together | **Regroup** |
| Remove the group, keep the slides | **Ungroup (keep slides)** |
| Delete the group and its slides | **Delete group (with slides)** |
| Quickly select slides in the group | **Select all**, **Select even**, **Select odd** (for example, to use two colors for responsive reading) |
| Regenerate from the source | **Edit lyrics & regenerate**, **Edit & regenerate**, **Regenerate from notebook** |
| Run script | **Create run script…** / **Edit run script…**, see [Group run scripts](/guide/group-playback) |
| Package | **Export group package (.kgroup)…** |

## Five independent locks

Select a Group and open ⋯ **→ Lock group…** (**Full** mode). The five locks add up, and none of them turns on another:

| Lock | Prevents |
|---|---|
| **Order** | Changing the relative order of the slides in the group |
| **Group (contiguous block)** | Other slides from getting in between the group's slides |
| **Membership** | Adding, removing or deleting the group's slides |
| **Canvas (aspect ratio)** | Adding slides whose aspect ratio differs from those already in the group |
| **Output** | Ties the whole group to one particular Output (see below) |

An action that breaks a lock is stopped with a **Blocked by Group Lock** dialog that names the lock. Click **Unlock and continue** to remove just that lock and go ahead; afterwards you can click **Lock again**.

There are two helpers. If you turn on **Group (contiguous block)** while the slides are scattered, the app offers **Collect & Lock**. If you turn on **Output**, it offers **Enable all 3** (with the contiguous block and aspect ratio locks) or **Only enable Output Lock**. When the actual order has already drifted from the locks, a warning appears with a **Fix order to match the group** button.

Turning locks on and off can be undone with Ctrl+Z.

## Locking a Group to an Output

When you lock a Group to the "Bilingual" Output:

- those slides leave the Main output's playlist, so pressing Next on the Main output does not pass through them;
- they appear only under **Locked for this Output** when you are controlling the "Bilingual" Output.

```
The Main output goes through:    1 → 2 → 4 → 6 → 7
"Bilingual" sees:           [locked: 3, 5] + [normal slides]
```

Use this for bilingual subtitles or content meant only for the band's screen. The lock answers *which screen does this slide belong to*; [Screen Flow](/guide/outputs#luong-man-hinh) answers *what does a secondary output do when the Main output is on slide X*. Setups with several screens usually use both.

## `.kgroup` packages {#goi-nhom-kgroup}

**Export group package (.kgroup)…** packs one or more Groups with their slides, images, video, run scripts, the Outputs they use and the related Screen Flow. The **Embed music files in the package** option makes a larger file, but the receiving computer does not have to locate the music again; without it, put the mp3 file next to the package and the app finds it.

On the receiving computer, go to **Add content → Group package**, look over the list of groups and the state of the music, map each Output in the package to one in your session (or **Create new Output**, or skip it), then click **Import**. The groups and slides are added at the end of the open session with new identifiers, and links between groups are reconnected correctly. If you are presenting, click **Sync** to send them to the screens.
