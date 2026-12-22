"""Cross-check the CX36 release using its STEP readback index. Units are mm."""

import ast
import csv
from math import isclose
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]


def table(name):
    with (ROOT / "lists" / name).open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.reader(stream))[1:]


def require(ok, message):
    if not ok:
        raise ValueError(message)


def same(actual, expected, part):
    require(isclose(float(actual), expected, abs_tol=0.01),
            f"{part} expected {expected}, found {actual}")


def main():
    index = table("assembly-index.csv")
    parts = {(r[1], r[2]): tuple(map(float, r[4:10])) for r in index}
    pillars = [box for (group, name), box in parts.items()
               if group == "01 Frame" and name.startswith("Pillar ")]
    require(len(pillars) == 4, "Expected four corner posts")
    for axis, total in enumerate((460, 460, 500)):
        same(max(p[axis + 3] for p in pillars) - min(p[axis] for p in pillars),
             total, "Frame " + "XYZ"[axis])
    for group, rows in (("02 AB drives", 1), ("03 Front idlers", 2)):
        part = "J03" if rows == 1 else "J01"
        require(sum(part in n for g, n in parts if g == group) == rows, part)
    rail_stock = [r for r in table("purchase.csv") if "MGN9H 380" in r[1]]
    require(len(rail_stock) == 1 and int(rail_stock[0][2]) == 2, "Y rail purchase")
    travel = table("y-travel.csv")
    for x in (-70, 370):
        rail = parts["06 XY rails", f"Y MGN9H 380 {x}"]
        beam = parts["01 Frame", f"Y side {x} 69"]
        same(rail[4] - rail[1], 380, "Y rail")
        same(rail[1] - beam[1], 5, "Front setback")
        same(beam[4] - rail[4], 35, "Rear setback")
        screws = [b for (g, n), b in parts.items()
                  if g == "04 XY joints" and "Carriage_end_cap_screw" in n
                  and abs((b[0] + b[3]) / 2 - x) < 10]
        require(len(screws) == 4, f"End caps at X{x}")
        # In the unloaded assembly the carriage nozzle datum is at Y108.
        for label, y, front, rear, *_ in travel:
            delta = float(y) - 108
            f = min(b[1] for b in screws) + delta - rail[1]
            r = rail[4] - max(b[4] for b in screws) - delta
            require(min(f, r) > 0, f"{label} extends past a rail end")
            same(front, f, label)
            same(rear, r, label)
    z_pin = next(b for (g, n), b in parts.items() if n.startswith("VT0754 "))
    same((z_pin[1] + z_pin[4]) / 2, 306.4, "Z pin")
    cfg = (ROOT / "klipper/toolchange-8H.cfg").read_text(encoding="utf-8")
    settings = {k: ast.literal_eval(v) for k, v in
                re.findall(r"^variable_(x|y|lock): (.*)$", cfg, re.M)}
    rack = parts["13 Dock frame", "F23 2020 x380"]
    same(rack[3] - rack[0], 380, "Dock extrusion")
    stations = table("stations.csv")
    require(len(stations) == 8, "Station count")
    for i, row in enumerate(stations):
        x, locked, y, clear, safe, hole, left, right, pin = map(float, row[1:10])
        require(row[0] == f"T{i}", row[0])
        same(x, 276 - i * 36, "Pitch")
        same(y, -22, "Dock Y")
        for key, expected in (("x", x), ("y", y), ("lock", x - locked)):
            same(settings[key][i], expected, key)
        same(clear, y + 14, "Release")
        same(safe, y + 40, "Approach")
        same(hole, x + 16.65 - rack[0], "Rear hole")
        same(left, locked - 8 - rack[0], "Left hole")
        same(right, locked + 8 - rack[0], "Right hole")
        cam = parts[f"14 Dock {i}", "Cam"]
        same(pin, (cam[0] + cam[3]) / 2, "Cam X")
        same(y, cam[1] + 9.05, "Cam Y")
        same(rack[4], parts[f"14 Dock {i}", "D01"][1], "Dock seating face")
    print(f"PASS  Y380, {len(travel)} positions on both rails, 8 docks")


if __name__ == "__main__":
    main()
