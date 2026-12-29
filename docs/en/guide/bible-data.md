---
title: Bible translations
description: Bundled translations, importing from XML, checking for missing, duplicated and misplaced verses, and deleting a translation.
sourceHash: "a3a7462ab7"
---

# Bible translations

Manage translations in **Settings → Bible** in Studio.

## Bundled translations

| Code | Name | Language |
|---|---|---|
| VIET1925 | Kinh Thánh Tiếng Việt 1925 (Vietnamese Bible 1925) | Vietnamese |
| KJV1769 | King James Version (1769) | English |

Both were fully re-checked before packaging, with 31,102 verses each. When an app update carries newer bundled data, the first launch replaces the older copy on your computer. Translations you imported, notes and highlighted verses are not touched.

Ready-made packs in more languages are listed under [Bibles by language](/products/bibles).

## Importing a translation

Click **Import translation…** and go through three steps.

**1. Choose file.** The XML file has the structure `<bible><testament><book number><chapter number><verse number>`, with one translation per file. Book names come from an installed translation in the same language, or from a separate JSON file. Fill in the **Translation code**, **Translation name**, language and description.

**2. Check and confirm.** Before writing anything, Koinonia compares the file with its built-in reference in the same language (VIE1925 for Vietnamese, KJV for English). For other languages only the structure is checked, or you can choose an installed translation to compare with. The report points out:

- missing and duplicated verses,
- chapters and books whose structure does not match,
- **misplaced verses**: the text of one verse sitting at another verse's address, a common fault in XML files that circulate online.

If there are warnings, you must tick a confirmation before you can import. The best approach is to fix the file using the report and import it again.

**3. Done.** The translation is available in Reader right away. If Reader is already open, reopen it to see the new translation in the list.

Importing again with the same code overwrites the earlier copy.

## Checking an installed translation

**Check an installed translation** runs the same checks on a translation already on your computer, against the reference or another translation in the same language.

## Deleting a translation

To delete a translation you type its code to confirm. Deletion is permanent and includes that translation's search data. Slides already generated from it keep their text.
