#!/usr/bin/env python3
"""Sync the BOM Excel workbooks to Markdown.

Usage:
    python3 tools/bom_to_md.py           # regenerate all Markdown BOM files
    python3 tools/bom_to_md.py --check   # exit 1 if any Markdown file is out of date

The script only uses the Python standard library, so it runs anywhere.
Edit the .xlsx files, then run this script again to keep the Markdown in sync.
"""

from __future__ import annotations

import argparse
import datetime as _dt
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

# CAD files referenced by BOM rows (paths relative to the repository root).
CAD_TOOLHEAD_611 = "CAD/打印头6.11修正.STEP"
CAD_DOCK_611 = "CAD/热端停靠坞6.11改.STEP"
CAD_PANEL_51_BACKPLATE = "CAD/拼版（5.5和5.1版本）/5.1背板2.5mm皮带槽.step"
CAD_PANEL_51_COVER = "CAD/拼版（5.5和5.1版本）/5.1盖板PB1.step"
CAD_PANEL_51_ARM = "CAD/拼版（5.5和5.1版本）/5.1摆臂PB2_螺纹可识别.step"
TRIDENT_R2_DIR = "Base/三叉戟/三叉戟R2 CNC件合集"
TRIDENT_K1_CNC_DIR = "Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）"
TRIDENT_K1_CNC_PARTS = [
    ("顶部磁铁固定板", f"{TRIDENT_K1_CNC_DIR}/顶部磁铁固定板（适配三叉戟.STEP"),
    ("2010 停靠坞滑车拼版 A", f"{TRIDENT_K1_CNC_DIR}/适配2010停靠坞滑车拼版A（适配三叉戟.STEP"),
    ("2010 停靠坞滑车拼版 B", f"{TRIDENT_K1_CNC_DIR}/适配2010停靠坞滑车拼版B（适配三叉戟.STEP"),
    ("K1 背板（优化薄壁特征）", f"{TRIDENT_K1_CNC_DIR}/K1背板（适配三叉戟优化薄壁特征）.STEP"),
]

# ---------------------------------------------------------------------------
# Minimal xlsx reader (shared strings, inline strings, numbers, merges, dates)
# ---------------------------------------------------------------------------


def _col_to_num(col: str) -> int:
    n = 0
    for ch in col:
        n = n * 26 + (ord(ch) - ord("A") + 1)
    return n


def _split_ref(ref: str):
    m = re.match(r"([A-Z]+)(\d+)$", ref)
    if not m:
        raise ValueError(f"bad cell ref: {ref}")
    return m.group(1), int(m.group(2))


def read_xlsx(path: str):
    """Return (sheet_name, cells, merged, styles) for the first worksheet.

    cells: {(row, col_letter): str}
    merged: list of ranges (r1, c1, r2, c2) with numeric columns
    styles: {cell_ref: numFmtId}
    """
    z = zipfile.ZipFile(path)
    names = z.namelist()

    shared = []
    if "xl/sharedStrings.xml" in names:
        root = ET.fromstring(z.read("xl/sharedStrings.xml"))
        for si in root.findall("m:si", NS):
            shared.append("".join(t.text or "" for t in si.iter(f"{{{NS['m']}}}t")))

    # custom number formats + cellXfs -> numFmtId per style index
    num_fmts = {}
    xf_fmt = []
    if "xl/styles.xml" in names:
        styles = ET.fromstring(z.read("xl/styles.xml"))
        nf = styles.find("m:numFmts", NS)
        if nf is not None:
            for f in nf.findall("m:numFmt", NS):
                num_fmts[int(f.attrib["numFmtId"])] = f.attrib.get("formatCode", "")
        xfs = styles.find("m:cellXfs", NS)
        if xfs is not None:
            for xf in xfs.findall("m:xf", NS):
                xf_fmt.append(int(xf.attrib.get("numFmtId", "0")))

    wb = ET.fromstring(z.read("xl/workbook.xml"))
    first = wb.find("m:sheets", NS)[0]
    sheet_name = first.attrib.get("name", "")
    sheet_path = "xl/worksheets/sheet1.xml"
    if sheet_path not in names:
        sheets = sorted(n for n in names if n.startswith("xl/worksheets/sheet"))
        if not sheets:
            raise RuntimeError(f"no worksheet found in {path}")
        sheet_path = sheets[0]

    sh = ET.fromstring(z.read(sheet_path))
    cells = {}
    cell_style = {}
    for row in sh.find("m:sheetData", NS):
        for c in row:
            ref = c.attrib.get("r")
            t = c.attrib.get("t")
            v = c.find("m:v", NS)
            val = ""
            if v is not None and v.text is not None:
                val = shared[int(v.text)] if t == "s" else v.text
            else:
                is_el = c.find("m:is", NS)
                if is_el is not None:
                    val = "".join(x.text or "" for x in is_el.iter(f"{{{NS['m']}}}t"))
            if val == "":
                continue
            col, r = _split_ref(ref)
            cells[(r, col)] = val
            if c.attrib.get("s") is not None:
                cell_style[ref] = int(c.attrib["s"])

    merged = []
    mc = sh.find("m:mergeCells", NS)
    if mc is not None:
        for m in mc.findall("m:mergeCell", NS):
            a, b = m.attrib["ref"].split(":")
            c1, r1 = _split_ref(a)
            c2, r2 = _split_ref(b)
            merged.append((r1, _col_to_num(c1), r2, _col_to_num(c2)))

    # map cell -> numFmtId
    numfmt_by_ref = {}
    for ref, s in cell_style.items():
        if s < len(xf_fmt):
            numfmt_by_ref[ref] = xf_fmt[s]

    return sheet_name, cells, merged, num_fmt_info(num_fmts, xf_fmt), numfmt_by_ref


def num_fmt_info(num_fmts, xf_fmt):
    return {"custom": num_fmts, "xf": xf_fmt}


_DATE_BUILTIN = set(range(14, 23)) | set(range(27, 37)) | {45, 46, 47, 50, 51, 52, 53, 54, 55, 56, 57, 58}


def _is_date_format(numfmt_id: int, info) -> bool:
    if numfmt_id in _DATE_BUILTIN:
        return True
    code = info["custom"].get(numfmt_id, "")
    code = re.sub(r'"[^"]*"', "", code)
    return bool(re.search(r"[ymd]", code, re.I))


def format_cell(value: str, numfmt_id, info) -> str:
    """Convert an Excel date serial to a readable date, otherwise leave as-is."""
    if numfmt_id is not None and _is_date_format(numfmt_id, info):
        try:
            serial = float(value)
        except ValueError:
            return value
        if serial > 0:
            d = _dt.datetime(1899, 12, 30) + _dt.timedelta(days=serial)
            # East-Asian builtin formats may omit the year; keep the year for clarity.
            return d.strftime("%Y-%m-%d")
    return value


def grid_rows(path: str, max_col: str = "G"):
    sheet_name, cells, merged, info, numfmt_by_ref = read_xlsx(path)
    max_col_n = _col_to_num(max_col)

    # Values visible in each cell, including merged ranges (top-left value repeated
    # only when explicitly requested through merged_fill()).
    def value_at(r, c):
        col = _col_letter(c)
        v = cells.get((r, col), "")
        if v != "":
            ref = f"{col}{r}"
            return format_cell(v, numfmt_by_ref.get(ref), info)
        return ""

    rows = {}
    covered = set()
    for r1, c1, r2, c2 in merged:
        top = value_at(r1, c1)
        for r in range(r1, r2 + 1):
            for c in range(c1, c2 + 1):
                if (r, c) != (r1, c1):
                    covered.add((r, c))
                rows[(r, c)] = top
    max_row = max([r for r, _ in cells] + [r2 for _, _, r2, _ in merged] + [1])
    for r in range(1, max_row + 1):
        for c in range(1, max_col_n + 1):
            if (r, c) not in rows:
                rows[(r, c)] = value_at(r, c)
    return sheet_name, rows, covered, max_row, max_col_n


def _col_letter(n: int) -> str:
    s = ""
    while n:
        n, rem = divmod(n - 1, 26)
        s = chr(65 + rem) + s
    return s


def esc(value: str) -> str:
    value = (value or "").replace("\r\n", "\n").replace("\r", "\n")
    value = value.replace("|", "\\|")
    value = value.replace("\n", "<br>")
    return value.strip()


def unique(values):
    out = []
    for v in values:
        if v not in out:
            out.append(v)
    return out


def rel_link(src_path: str, label: str, target_rel: str) -> str:
    """Markdown link from the generated Markdown (next to src_path) to a repo file."""
    src_dir = os.path.dirname(os.path.abspath(src_path))
    target_abs = os.path.join(ROOT, target_rel)
    rel = os.path.relpath(target_abs, src_dir).replace(os.sep, "/")
    return f"[{label}]({quote(rel, safe='/')})"


# ---------------------------------------------------------------------------
# Converters
# ---------------------------------------------------------------------------


def md_table(headers, rows):
    if not rows:
        return "_（无条目）_\n"
    out = ["| " + " | ".join(headers) + " |", "|" + "|".join(["---"] * len(headers)) + "|"]
    for r in rows:
        cells = [esc(v) for v in r]
        while len(cells) < len(headers):
            cells.append("")
        out.append("| " + " | ".join(cells) + " |")
    return "\n".join(out) + "\n"


def convert_latest(path: str) -> str:
    """Convert the multi-section 热端换色零件 BOM workbook."""
    sheet_name, rows, covered, max_row, max_col = grid_rows(path, "G")

    def cell(r, c):
        return rows.get((r, c), "")

    def row_vals(r):
        return [cell(r, c) for c in range(1, max_col + 1)]

    # Locate the header row ("序号", "名称", ...)
    header_row = None
    for r in range(1, max_row + 1):
        if cell(r, 1) == "序号" and cell(r, 2) == "名称":
            header_row = r
            break
    if header_row is None:
        raise RuntimeError(f"找不到表头行（序号/名称）: {path}")
    headers = row_vals(header_row)
    while headers and headers[-1] == "":
        headers.pop()

    title_note = cell(1, 1).strip()

    def find_row(text: str, start: int, col: int = 2):
        for r in range(start, max_row + 1):
            if text in (rows.get((r, col)) or ""):
                return r
        raise RuntimeError(f"在 {os.path.basename(path)} 中找不到章节标记: {text!r}")

    # Section definitions: (heading, anchor predicate, sub-heading from col C or None).
    # Rows are sliced from the anchor to the line before the next anchor.
    anchors = []

    r = find_row("扩展部分", header_row + 1)
    anchors.append(("扩展部分", r))
    r = find_row("R1张紧器配件表", r + 1, col=3)
    anchors.append(("三叉戟 300 专配零件 / R1 张紧器配件表", r))
    r = find_row("R2张紧器配件表", r + 1, col=3)
    anchors.append(("三叉戟 300 专配零件 / R2 张紧器配件表", r))
    r = find_row("300增高件配件单", r + 1)
    anchors.append(("300 增高件配件单", r))
    r = find_row("2.4卧龙专配零件", r + 1)
    anchors.append(("2.4 卧龙专配零件", r))
    r = find_row("小球对刀器配件", r + 1)
    anchors.append(("小球对刀器配件", r))
    r = find_row("XYZ钢球对刀仪", r + 1)
    anchors.append(("XYZ 钢球对刀仪", r))
    r = find_row("2.4版本停靠坞", r + 1)
    anchors.append(("2.4 版本停靠坞", r))
    r = find_row("购物车分享仅供参考", r + 1)
    anchors.append(("购物车分享（仅供参考）", r))
    r = find_row("懒人包链接", r + 1)
    anchors.append(("懒人包链接", r))
    r = find_row("新版K1挤出机配件单", r + 1)
    anchors.append(("新版 K1 挤出机配件单", r))
    # Changelog starts at the first date-like row after the K1 section.
    changelog_start = None
    for rr in range(r + 1, max_row + 1):
        val = cell(rr, 2).strip()
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", val) or re.fullmatch(r"\d{1,2}\s*月\s*\d{1,2}\s*日", val):
            changelog_start = rr
            break
    if changelog_start is None:
        raise RuntimeError(f"在 {os.path.basename(path)} 中找不到更新记录日期行")

    out = []
    out.append("<!-- 本文件由 tools/bom_to_md.py 根据 Excel 自动生成，请勿手动编辑。 -->")
    out.append("# 热端换色零件 BOM（12 月 15 日更新版）")
    out.append("")
    out.append(f"> 数据来源：[`{os.path.basename(path)}`](./{os.path.basename(path)})（工作表：{sheet_name}）  ")
    out.append("> 同步方式：修改 Excel 后运行 `python3 tools/bom_to_md.py`；`python3 tools/bom_to_md.py --check` 可检查是否同步。")
    out.append("")
    if title_note:
        out.append(f"> {title_note}")
        out.append("")

    def add_to_cell(vals, idx, text):
        if not text:
            return
        cur = vals[idx].strip()
        vals[idx] = f"{cur}；{text}" if cur else text

    def apply_cad_links(section_title, vals):
        # Attach direct CAD links to rows that refer to CAD / panelized files.
        name = vals[1].strip()
        if section_title == "主体零件" and name.lower() == "cnc" and "嘉立创" in vals[2]:
            k1_parts = [
                rel_link(path, "K1 挤出机 CNC 零件（适配三叉戟）", TRIDENT_K1_CNC_DIR),
            ] + [rel_link(path, label, target) for label, target in TRIDENT_K1_CNC_PARTS]
            add_to_cell(vals, 6, "CAD（K1）：" + "、".join(k1_parts))
            legacy_parts = [
                rel_link(path, "6.11 打印头修正 STEP", CAD_TOOLHEAD_611),
                rel_link(path, "5.1 背板 2.5mm 皮带槽 STEP", CAD_PANEL_51_BACKPLATE),
                rel_link(path, "5.1 摆臂 PB2 STEP", CAD_PANEL_51_ARM),
                rel_link(path, "5.1 盖板 PB1 STEP", CAD_PANEL_51_COVER),
            ]
            add_to_cell(vals, 6, "旧版 CAD：" + "、".join(legacy_parts))
        elif section_title == "扩展部分" and name == "CNC部分":
            parts = [
                rel_link(path, "三叉戟 R2 CNC 件合集", TRIDENT_R2_DIR),
                rel_link(path, "张紧器 6 件", f"{TRIDENT_R2_DIR}/张紧器6件"),
                rel_link(path, "AB 电机座 4 件", f"{TRIDENT_R2_DIR}/AB电机座 4件"),
                rel_link(path, "X 轴 4 件", f"{TRIDENT_R2_DIR}/X轴 4件"),
                rel_link(path, "Z 电机座", f"{TRIDENT_R2_DIR}/Z电机座3件（内有富哥版12件）"),
                rel_link(path, "CAN/风道支架", f"{TRIDENT_R2_DIR}/can板支架+风道支架 2件"),
                rel_link(path, "K1 CNC 零件（适配三叉戟）", TRIDENT_K1_CNC_DIR),
                rel_link(path, "打印头 6.11 修正（旧版）", CAD_TOOLHEAD_611),
                rel_link(path, "停靠坞 6.11 改（旧版）", CAD_DOCK_611),
            ]
            add_to_cell(vals, 6, "CAD：" + "、".join(parts))
        elif section_title.startswith("三叉戟 300 专配零件 / R2") and name == "CNC":
            parts = [
                rel_link(path, "张紧器 6 件目录", f"{TRIDENT_R2_DIR}/张紧器6件"),
                rel_link(path, "整体模型 STEP", f"{TRIDENT_R2_DIR}/张紧器6件/整体模型.step"),
                rel_link(path, "C 件 通用 STEP", f"{TRIDENT_R2_DIR}/张紧器6件/C件 通用.step"),
                rel_link(path, "D 件（U 型材手工打孔）STEP", f"{TRIDENT_R2_DIR}/张紧器6件/D 两件（U型材手工打孔）.step"),
                rel_link(path, "1020 版 A/B 件目录", f"{TRIDENT_R2_DIR}/张紧器6件/1020"),
                rel_link(path, "2020 版 A/B 件目录", f"{TRIDENT_R2_DIR}/张紧器6件/2020"),
            ]
            add_to_cell(vals, 6, "CAD：" + "、".join(parts))
        elif section_title == "新版 K1 挤出机配件单" and vals[0].strip() == "1" and name == "CNC":
            vals[5] = "文件名：" + rel_link(
                path, "K1挤出机CNC零件（适配三叉戟，嘉立创可过）", TRIDENT_K1_CNC_DIR
            )
            parts = [rel_link(path, "K1 CNC 零件目录", TRIDENT_K1_CNC_DIR)] + [
                rel_link(path, label, target) for label, target in TRIDENT_K1_CNC_PARTS
            ]
            add_to_cell(vals, 6, "CAD：" + "、".join(parts))

    def emit_table(start, end, section_title=""):
        table_rows = []
        notes = []
        for rr in range(start, end + 1):
            vals = []
            for c in range(1, max_col + 1):
                vals.append("" if (rr, c) in covered else cell(rr, c))
            if not any(v.strip() for v in vals):
                continue
            non_empty = [v.strip() for v in vals if v.strip()]
            if len(non_empty) == 1 and ("http" in non_empty[0] or non_empty[0].startswith("【闲鱼】")):
                notes.append(non_empty[0])
                continue
            apply_cad_links(section_title, vals)
            table_rows.append(vals[: len(headers)])
        out.append(md_table(headers, table_rows).rstrip())
        out.append("")
        for n in notes:
            out.append(f"> {n}")
        if notes:
            out.append("")

    # Main section: from header_row+1 up to first anchor - 1
    first_anchor_row = anchors[0][1]
    out.append("## 主体零件")
    out.append("")
    emit_table(header_row + 1, first_anchor_row - 1, "主体零件")

    for i, (title, anchor_row) in enumerate(anchors):
        next_row = anchors[i + 1][1] if i + 1 < len(anchors) else changelog_start
        out.append(f"## {title}")
        out.append("")
        if title.startswith("三叉戟 300 专配零件"):
            # The anchor row itself carries the section note in column D.
            note = cell(anchor_row, 4).strip()
            if note:
                out.append(f"{note}")
                out.append("")
        if title in ("购物车分享（仅供参考）", "懒人包链接"):
            # Link rows: column B holds the link text / URL.
            for rr in range(anchor_row + 1, next_row):
                val = cell(rr, 2).strip()
                if not val or val == "点击链接直接打开":
                    continue
                out.append("- " + " ".join(val.split()))
            out.append("")
            continue
        # Regular table section (anchor row itself is the section title)
        emit_table(anchor_row + 1, next_row - 1, title)
        if title.startswith("2.4"):
            out.append(
                "> 当前仓库暂无 2.4 专用 CAD 文件；2.4 相关配件见上表，"
                + rel_link(path, "Base/2.4/README.md", "Base/2.4/README.md")
                + "。"
            )
            out.append("")

    # Changelog
    out.append("## 更新记录")
    out.append("")
    out.append("| 日期 | 更新内容 |")
    out.append("| --- | --- |")
    cur_date = ""
    cur_items = []

    def flush():
        nonlocal cur_items
        if cur_date or cur_items:
            items = "；".join(cur_items)
            out.append(f"| {esc(cur_date)} | {esc(items)} |")
            cur_items = []

    for rr in range(changelog_start, max_row + 1):
        val = cell(rr, 2).strip()
        if not val:
            continue
        if re.fullmatch(r"\d{4}-\d{2}-\d{2}", val):
            flush()
            cur_date = val
        elif re.fullmatch(r"\d{1,2}\s*月\s*\d{1,2}\s*日", val):
            flush()
            m = re.search(r"(\d{1,2})\s*月\s*(\d{1,2})\s*日", val)
            year = _dt.date.today().year
            cur_date = f"{year}-{int(m.group(1)):02d}-{int(m.group(2)):02d}"
        else:
            cur_items.append(val)
    flush()
    out.append("")

    return "\n".join(out).rstrip() + "\n"


def convert_simple(path: str) -> str:
    """Convert a single-table BOM workbook (5.5 Chinese / English)."""
    sheet_name, rows, covered, max_row, max_col = grid_rows(path, "E")

    def cell(r, c):
        return rows.get((r, c), "")

    headers = [cell(1, c) for c in range(1, max_col + 1)]
    while headers and headers[-1] == "":
        headers.pop()

    panel_links_cn = {
        "顶部磁铁固定板": [("打印头 6.11 修正 STEP", CAD_TOOLHEAD_611)],
        "弹簧撑板": [("打印头 6.11 修正 STEP", CAD_TOOLHEAD_611)],
        "摆杆内（CNC）": [
            ("打印头 6.11 修正 STEP", CAD_TOOLHEAD_611),
            ("5.1 摆臂 PB2 STEP", CAD_PANEL_51_ARM),
        ],
        "简化盖板": [
            ("打印头 6.11 修正 STEP", CAD_TOOLHEAD_611),
            ("5.1 盖板 PB1 STEP", CAD_PANEL_51_COVER),
        ],
        "打印头背板": [
            ("打印头 6.11 修正 STEP", CAD_TOOLHEAD_611),
            ("5.1 背板 2.5mm 皮带槽 STEP", CAD_PANEL_51_BACKPLATE),
        ],
    }
    panel_links_en = {
        "Top magnet mounting plate": [("6.11 toolhead STEP", CAD_TOOLHEAD_611)],
        "Spring support plate": [("6.11 toolhead STEP", CAD_TOOLHEAD_611)],
        "Swing lever inner (CNC)": [
            ("6.11 toolhead STEP", CAD_TOOLHEAD_611),
            ("5.1 arm PB2 STEP", CAD_PANEL_51_ARM),
        ],
        "Simplified cover plate": [
            ("6.11 toolhead STEP", CAD_TOOLHEAD_611),
            ("5.1 cover PB1 STEP", CAD_PANEL_51_COVER),
        ],
        "Print head back plate": [
            ("6.11 toolhead STEP", CAD_TOOLHEAD_611),
            ("5.1 backplate 2.5 mm belt groove STEP", CAD_PANEL_51_BACKPLATE),
        ],
    }

    # Visual merge behaviour: continuation cells of merged ranges stay blank.
    table = []
    for r in range(2, max_row + 1):
        vals = []
        for c in range(1, len(headers) + 1):
            vals.append("" if (r, c) in covered else cell(r, c))
        if not any(v.strip() for v in vals):
            continue
        part = vals[1].strip() if len(vals) > 1 else ""
        links = panel_links_cn.get(part) or panel_links_en.get(part)
        if links:
            label = "CAD: " if part in panel_links_en else "CAD："
            cad = label + " / ".join(rel_link(path, name, target) for name, target in links)
            vals[-1] = f"{vals[-1].strip()}\n{cad}" if vals[-1].strip() else cad
        table.append(vals)

    title = headers[0] if headers else "BOM"
    name = os.path.basename(path)
    is_en = "bom_v5.5" in name
    if is_en:
        doc_title = "BOM v5.5 (English)"
        note = "Auto-generated from the Excel file by `tools/bom_to_md.py`. Edit the `.xlsx` and re-run the script to sync."
    else:
        doc_title = "5.5 版本 BOM"
        note = "由 `tools/bom_to_md.py` 根据 Excel 自动生成；请修改 `.xlsx` 后重新运行脚本同步，不要直接编辑本文件。"
    out = [
        "<!-- AUTO-GENERATED by tools/bom_to_md.py; do not edit by hand. -->",
        f"# {doc_title}",
        "",
        f"> {note}  ",
        f"> 数据来源：`{name}`（工作表：{sheet_name}）",
        "",
        md_table(headers, table).rstrip(),
        "",
    ]
    return "\n".join(out) + "\n"


# ---------------------------------------------------------------------------
# Targets
# ---------------------------------------------------------------------------


def targets():
    return [
        ("BOM/热端换色零件BOM（12月15日更新版）.xlsx", "BOM/热端换色零件BOM.md", convert_latest),
        ("BOM/5.5版本BOM.xlsx", "BOM/5.5版本BOM.md", convert_simple),
        ("EN-translation/bom_v5.5.xlsx", "EN-translation/bom_v5.5.md", convert_simple),
    ]


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--check", action="store_true", help="only verify the Markdown files are in sync")
    args = ap.parse_args()

    failed = False
    for src_rel, dst_rel, fn in targets():
        src = os.path.join(ROOT, src_rel)
        dst = os.path.join(ROOT, dst_rel)
        if not os.path.exists(src):
            print(f"missing source: {src_rel}", file=sys.stderr)
            failed = True
            continue
        content = fn(src)
        if args.check:
            old = open(dst, encoding="utf-8").read() if os.path.exists(dst) else None
            if old != content:
                print(f"OUT OF SYNC: {dst_rel} (run python3 tools/bom_to_md.py)", file=sys.stderr)
                failed = True
            else:
                print(f"in sync: {dst_rel}")
        else:
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            with open(dst, "w", encoding="utf-8", newline="\n") as f:
                f.write(content)
            print(f"wrote: {dst_rel}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
