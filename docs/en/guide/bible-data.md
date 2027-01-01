---
title: Bible translations
description: The two translations included, how to add another and how to use the verse numbers of a printed Bible.
sourceHash: "b0ca83420f"
---

# Bible translations

Koinonia comes with two translations that work without the Internet: the **Vietnamese Bible of 1925** (code VIET1925) and the **King James Version of 1769** (code KJV1769).

Add, check or delete translations in ⚙ **Settings → Bible**.

## Adding a translation {#importing-a-translation}

You need the translation as an XML file, and the right to use it in your church.

1. Click **Import translation…**, choose the file and fill in the code, name and language.
2. Read the report. Koinonia compares the file with a reference text in the same language and points out missing verses, repeated verses and verses under the wrong number. That last fault is fairly common in files from the Internet, so read the report before you agree to import.
3. Go back to the Bible tab. If the new translation isn't there, close Koinonia and open it again.

The app has reference texts for Vietnamese and English. For other languages it only checks that the books, chapters and verses are all there, unless you give it an installed translation to compare with.

Importing again with the same code replaces the earlier copy.

Ready-made packs for other languages are listed on the [Bibles by language](/products/bibles) page.

::: details What the XML file must look like
`<bible><testament><book number><chapter number><verse number>`, one translation per file. Book names come from an installed translation in the same language or from a separate JSON file.
:::

## Verse numbers as in print {#so-cau-nhu-sach-in}

Printed copies of the 1925 Vietnamese Bible number the verses differently from the King James Version in a few chapters. In Koinonia, the 1925 Bible normally follows the King James numbers so the two can be compared.

If your church reads from the printed book, go to **Verse numbers of the 1925 Bible**, switch to the printed edition and choose its file. That file doesn't come with the app. Notes, highlights and verses in notebooks move to the new numbers by themselves, but references you typed by hand are yours to correct.

While the printed edition is on, you can't read the 1925 Bible side by side with another translation or give it to a single output as its own translation. You can switch back at any time.

## Checking an installed translation

If you suspect a translation has wrong verses, click **Check an installed translation**. The app runs the same comparison again.

## Deleting a translation

You have to type the translation's code before it is deleted, because it can't be brought back. Slides made from it keep their text.

## When Koinonia is updated {#bundled-translations}

An update may bring corrected Bible text. The first time you open the new version, the two included translations are replaced. Your notes, highlights and the translations you added are kept.
