#!/usr/bin/env python3
"""Dựng các gói Kinh Thánh để đăng tải và danh mục cho trang Sản phẩm.

    python tools/bible-packs/build.py <đường dẫn repo koinonia-bible-app> <thư mục xuất>

Đọc bộ chuẩn trong repo app (data/standard, data/reference/book-names), ghi:
  - <thư mục xuất>/<MÃ>.zip : <MÃ>.xml, <MÃ>.books.json, DOC-TRUOC.txt
  - docs/.vitepress/data/bible-packs.json : danh mục trang /products/bibles đọc

Số câu, cỡ tệp, SHA-256 và câu mẫu đều lấy từ chính tệp đã dựng, không gõ tay.
Chỉ dùng thư viện chuẩn của Python.
"""
import hashlib
import json
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CATALOG = ROOT / "docs/.vitepress/data/bible-packs.json"
EDITION = "2026-12-25"  # ngày của bộ chuẩn trong repo app
SAMPLE = (40, 11, 28)  # Ma-thi-ơ 11:28: ngắn và khác nhau rõ giữa các bản

PD = "Public Domain"
BY_SA = "CC BY-SA 4.0"
BIBLICA = "The original work by Biblica, Inc. is available for free at www.biblica.com and open.bible."

# CHỈ thêm bản đã hết bản quyền hoặc có giấy phép mở. Script dừng nếu giấy phép ghi
# ở đây khác giấy phép ghi trong tệp nguồn.
# print=True: làm thêm gói đánh số câu như sách in (chỉ với bản lệch số nhiều).
PACKS = [
    dict(id="VCB2015", language="Tiếng Việt", name="Kinh Thánh Hiện Đại", year="2015", license=BY_SA,
         changes="Chỉ đổi định dạng và xếp số câu theo KJV, không sửa chữ."),
    dict(id="BSB2023", language="Tiếng Anh", name="Berean Standard Bible", year="2023", license=PD),
    dict(id="WEB", language="Tiếng Anh", name="World English Bible", year="", license=PD),
    dict(id="RV1909", language="Tiếng Tây Ban Nha", name="Reina-Valera", year="1909", license=PD, print=True),
    dict(id="KRV1961", language="Tiếng Hàn", name="개역한글", year="1961", license=PD),
    dict(id="CUV1919", language="Tiếng Hoa (phồn thể)", name="和合本", year="1919", license=PD),
    dict(id="KULISH1905", language="Tiếng Ukraina", name="Біблія (Куліш, Нечуй-Левицький, Пулюй)", year="1905",
         license=PD, print=True),
    dict(id="NPU2022", language="Tiếng Ukraina", name="Новий Переклад Українською", year="2022", license=BY_SA,
         changes="Đổi định dạng, xếp số câu theo KJV và tách 15 chỗ dính chữ."),
    dict(id="RUSV1876", language="Tiếng Nga", name="Синодальный перевод", year="1876", license=PD, print=True),
    dict(id="PBG1881", language="Tiếng Ba Lan", name="Biblia Gdańska", year="1881", license=PD, print=True),
    dict(id="SZ2016", language="Tiếng Ba Lan", name="Słowo Życia", year="2016", license=BY_SA,
         changes="Chỉ đổi định dạng và xếp số câu theo KJV, không sửa chữ."),
    dict(id="LUTH1912", language="Tiếng Đức", name="Lutherbibel", year="1912", license=PD, print=True),
    dict(id="POV1895", language="Tiếng Ba Tư", name="ترجمه قدیم", year="1895", license=PD),
]

LICENSE_URL = {BY_SA: "https://creativecommons.org/licenses/by-sa/4.0/"}


def read_verses(root):
    out = {}
    for book in root.iter("book"):
        for chapter in book.iter("chapter"):
            for verse in chapter.iter("verse"):
                key = (int(book.get("number")), int(chapter.get("number")), int(verse.get("number")))
                if len(verse):
                    raise SystemExit(f"Câu {key} có thẻ con: Koinonia sẽ cắt mất chữ")
                out[key] = (verse.text or "").strip()
    return out


def bible_tag(attrs):
    esc = lambda s: s.replace("&", "&amp;").replace("<", "&lt;").replace('"', "&quot;")
    return "<bible " + " ".join(f'{k}="{esc(v)}"' for k, v in attrs.items() if v) + ">"


def build(app, out, pack, numbering):
    printed = numbering == "ban-giay"
    code = pack["id"] + ("-GIAY" if printed else "")
    source = (app / "data/standard" / numbering / f"{pack['id']}.xml").read_text(encoding="utf-8")
    if "<!DOCTYPE" in source:
        raise SystemExit(f"{code}: không nhận DOCTYPE")
    root = ET.fromstring(source)
    if root.get("license") != pack["license"]:
        raise SystemExit(f"{code}: giấy phép trong tệp là {root.get('license')!r}, danh sách ghi {pack['license']!r}")

    title = root.get("translation") + (" (số câu như sách in)" if printed else "")
    copyright_ = root.get("copyright")
    # Koinonia chép `status` vào phần mô tả bản dịch, nên giấy phép phải nằm ở đây.
    status = [f"{copyright_}. Giấy phép {BY_SA}.".replace("..", "."), BIBLICA, pack["changes"]] \
        if pack["license"] == BY_SA else [f"{PD}."]
    status.append(f"Gói Koinonia {EDITION}.")
    attrs = dict(translation=title, id=code, lang=root.get("lang"), set=root.get("set"), version=EDITION,
                 license=pack["license"], copyright=copyright_, status=" ".join(status))
    xml, n = re.subn(r"<bible [^>]*>", lambda _: bible_tag(attrs), source, count=1)
    assert n == 1
    verses = read_verses(ET.fromstring(xml))
    books = {k[0] for k in verses}

    names = json.loads((app / "data/reference/book-names" / f"{root.get('lang')}.json").read_text(encoding="utf-8"))
    names = [b for b in names if b["book_id"] in books]
    if len(names) != len(books):
        raise SystemExit(f"{code}: thiếu tên sách")

    readme = "\n".join([
        f"{title}  ({code})", "",
        f"Giấy phép: {pack['license']}" + (f" ({LICENSE_URL[BY_SA]})" if pack["license"] == BY_SA else ""),
        f"Bản quyền: {copyright_}",
        *([BIBLICA, f"Thay đổi so với bản gốc: {pack['changes']}",
           "Chia sẻ lại phải giữ các dòng trên và giữ cùng giấy phép."] if pack["license"] == BY_SA else []), "",
        "Cách nạp: giải nén, mở Koinonia, vào Cài đặt > Kinh Thánh > Nạp bản dịch…",
        f"  1. Chọn tệp {code}.xml.",
        f"  2. Tên sách: chọn Dùng file JSON, rồi chọn {code}.books.json.",
        f"  3. Mã bản dịch: {code}. Mã ngôn ngữ: {root.get('lang')}.", "",
        ("Bản này đánh số câu như sách in, không khớp câu khi chiếu song song với bản khác."
         if printed else "Số câu xếp theo KJV để chiếu song song. Số của sách in, khi khác, nằm trong ngoặc."), ""])

    path = out / f"{code}.zip"
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for name, text in ((f"{code}.xml", xml),
                           (f"{code}.books.json", json.dumps(names, ensure_ascii=False, indent=1) + "\n"),
                           ("DOC-TRUOC.txt", readme)):
            info = zipfile.ZipInfo(name, (2026, 12, 25, 0, 0, 0))  # cố định để dựng lại ra đúng SHA-256
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, text.encode("utf-8"))
    data = path.read_bytes()
    file = dict(file=path.name, bytes=len(data), sha256=hashlib.sha256(data).hexdigest())
    return file, dict(lang=root.get("lang"), copyright=copyright_, verses=sum(bool(v) for v in verses.values()),
                      scope="full" if len(books) == 66 else "nt", sample=re.sub('[“”„]', '', verses[SAMPLE]))


def main():
    app, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    packs = []
    for pack in PACKS:
        file, info = build(app, out, pack, "doi-chieu")
        item = dict(id=pack["id"], language=pack["language"], name=pack["name"], year=pack["year"],
                    license=pack["license"], **info, download=file)
        if pack.get("print"):
            item["printDownload"] = build(app, out, pack, "ban-giay")[0]
        packs.append(item)
    CATALOG.write_text(json.dumps(dict(edition=EDITION, packs=packs), ensure_ascii=False, indent=2) + "\n",
                       encoding="utf-8")
    print(f"{len(list(out.glob('*.zip')))} gói, {sum(p.stat().st_size for p in out.glob('*.zip')) / 1e6:.1f} MB -> {out}")


if __name__ == "__main__":
    main()
