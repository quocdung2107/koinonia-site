---
title: Phone remote control
description: Start the local server, connect phones with a QR code and PIN, approve devices, set roles and use view-only mode.
sourceHash: "95da0ee5d0"
---

# Phone remote control

Pastors, song leaders and interpreters can change slides from their own phones, within the limits you allow. Phones do not need an app, only a browser and the same Wi-Fi network as the computer. No Internet is needed.

## Starting the server

In the Studio title bar, click **Remote Control**, then **Start server**. The panel shows the **PIN**, the **IP address** and a QR code.

If it says the server could not start, another program may be using port 8770. If it says no LAN IP address was found, check that the computer is connected to Wi-Fi or a wired network.

## Connecting a phone

Scan the QR code with the camera (or type the IP address into the browser) and enter the PIN. For each Output, the phone offers two choices:

- **Request control**: sends a request for the operator to approve.
- **Watch full screen**: view only. Anyone with the PIN can use it, with no approval. Good for band members or interpreters who need to see the screen.

In version 3.1.0 the page on the phone is in Vietnamese only. These are the buttons you need:

| On the phone | Meaning |
|---|---|
| Mã PIN, Kết nối | PIN, Connect |
| Xin quyền | Request control |
| Xem toàn màn hình | Watch full screen |
| Tiếp, Lùi | Next, Back |
| Ẩn màn hình | Blank the screen |
| Theo màn hình chính | Follow the Master |

The phone's screen stays on while it is connected. Slides on the phone are drawn by the same engine as the projection screen, including stepped animations, images and video; fonts are switched to a compatible set so that lines break close to where they do on screen. Animated backgrounds show a still frame by default; turn them on if you want to see them move.

## Approving devices

New requests appear under **Pending requests**, and the Remote Control button in Studio shows a count. Choose a role for the device and click **Approve**. If the matching Output is not open yet, the app asks whether to **Open Output** now. **Revoke** takes control away from a device.

## Roles

**Manage roles** defines who can do what:

| Setting | Choices |
|---|---|
| **Applies to screen** | The Master or a secondary output |
| **Allowed actions** | Prev/Next · First/Last slide · Blank screen · Toggle overlays · Follow main screen |
| **Limit to Group** | Move within one Group only, or through the entire playlist |

For example, a "Pastor" role on the Master with Prev/Next only, limited to the "Sermon" Group. A "Band" role on the "Band" output with Prev/Next and First/Last slide, limited to the "Songs" Group.

When a role is limited to a Group, Prev/Next moves only within the group and stops at its edges; if the current slide is outside the group, Next jumps to the start of the group. Inside the group, each press goes to the next slide (it does not go through animation steps). If the group is deleted or empty, the phone's Prev/Next buttons are locked and a warning bar appears; point the role to another group and the warning clears by itself.

The computer always checks every command from a phone against its role; the phone only dims buttons to make things clearer. Roles are saved in the project.

## Several phones

Each phone controls one screen according to its role; secondary outputs run independently of the Master. If two people press almost at the same time on the same screen, the later command is refused so that you do not skip two slides; just press again.

If Koinonia has a problem on the computer, every phone is told the connection is lost right away instead of hanging.

## Not supported yet

Phones cannot control timers, Emergency stop or Group scripts yet.
