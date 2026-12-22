# CxChanger (Integrated Edition)

[中文 README](../README.md)

> **Attribution / Credit**: This repository is a fork of [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger); the original CxChanger author is [cx330-TXY](https://github.com/cx330-TXY), and the initial English translation (README, Klipper configuration comments/messages, BOM spreadsheet, file names) was courtesy of [WheelsTheCat](https://github.com/WheelsTheCat/CxChanger). This fork is maintained by [cuihuir](https://github.com/cuihuir/CxChanger), reorganizes the repository and integrates community-shared designs with their authors' permission; all designs remain the property of their respective authors.

**CxChanger** is a mechanical hotend-changing system for multi-material FDM printers. One moving extruder picks up a hotend with its own filament, heater and temperature sensor. This repository includes machine assemblies, printable parts, fabrication drawings, hardware lists and commissioning configurations.

## Trident R2 300 · K1 · 8 hotends

[![The carriage parks T5, picks up T2, then the K1 toolhead separates into its components and reassembles](../Release/Trident-R2-K1-8H/images/cx36-rc3.webp)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4)

[Download the 19-second animation with sound (1080p MP4)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4) · [RC3 pre-release and build files](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3)

The animation shows the proposed T5 → T2 exchange and an exploded view of the K1 toolhead. Physical testing is pending.

[Start with the RC3 build guide](../Release/Trident-R2-K1-8H/README.md) · [Assembly manual in Chinese](../Release/Trident-R2-K1-8H/output/pdf/CX36-Build-Guide.pdf) · [Y axis at docking position](../Release/Trident-R2-K1-8H/CAD/CX36-Y380-at-dock.step.zip) · [Assembly STEP](../Release/Trident-R2-K1-8H/CAD/CX36-Trident-R2-300.step.zip) · [Parts list](../Release/Trident-R2-K1-8H/lists/purchase.csv) · [Verification](../Release/Trident-R2-K1-8H/VALIDATION.md)

<img src="../Release/Trident-R2-K1-8H/images/whole.jpg" alt="Trident R2 with eight wired front docks, shown without the top spool cabinet" width="590">

The prototype targets 300 × 300 × 250 mm. The 460 × 460 × 500 mm frame keeps one front post per side. Two 380 mm MGN9H rails provide Y travel. Custom front idlers support a 380 mm 2020 extrusion with eight wired docks. The Y beams sit 20 mm higher than stock, with a 350 mm rear center post. Check the rail ends and the revised Y switch before powering the motors. Use carriage A once per machine. The 1020 variant uses carriage B. Check two adjacent docks before making all eight. Physical validation is pending. Use the release-specific dimensions and macros for this build.

> This repository is a fork of [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger) (original CxChanger author: [cx330-TXY](https://github.com/cx330-TXY)), maintained by [cuihuir](https://github.com/cuihuir/CxChanger). It collects several improved designs shared by community members for easier selection and use. Integration was done with the authors' consent. See [Credits & License](#credits--license).

<img src="../img/manual/01-toolhead-exploded.png" alt="K1 toolhead exploded view" width="860">

<p align="center"><sub>K1 / Voron toolhead exploded view (source: <a href="../Manual/K1_中英双语装配图册.pdf">K1 bilingual assembly guide</a>)</sub></p>

---

## Recommended design: K1 extruder (latest)

Version history: **5.1 → 5.5 → 6.11 → K1**. Versions 6.11 and earlier are outdated and kept for historical reference only. All versions before K1 (5.1 / 5.5 / 6.11) use only the HGX extruder gear set; K1 uses **one Creality K1 gear (black extruder wheel) + HGX gear set**. The current K1 design is mainly compiled by 火星的水 from the community group.

| Item | Description | File |
| --- | --- | --- |
| Extruder gear set | One Creality K1 gear (black extruder wheel, left gear) + HGX extruder gear set | `BOM/热端换色零件BOM.md` → “1.1 K1 extruder CNC parts and core parts” |
| Gear support | U-type bearing (ID 3, OD 10, thickness 4, groove width 2.0×0.5 mm) as the right idler wheel | same as above |
| K1 toolhead assembly | K1 extruder gear + latch test toolhead (Voron 小螃蟹 CAN version) | [`../CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP`](../CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP) |
| K1 extruder CNC parts | For Trident, JLC-compatible: top magnet mounting plate, carriage A (2020) or B (1020), K1 backplate | [`../Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/`](../Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/) |
| Spool holder | 8-slot spool holder update | [`../CAD/8位料盘支架更新.stp`](../CAD/8位料盘支架更新.stp) |

<img src="../img/manual/04-compound-gear.png" alt="Compound gear and drive shaft" width="720">

<p align="center"><sub>Compound gear and drive shaft (source: assembly guide page 4)</sub></p>

### Legacy files (6.11 and earlier, outdated; reference only)

- 6.11 toolhead revision: [`../CAD/old/打印头6.11修正.STEP`](../CAD/old/打印头6.11修正.STEP)
- 6.11 hotend dock revision: [`../CAD/old/热端停靠坞6.11改.STEP`](../CAD/old/热端停靠坞6.11改.STEP)
- 5.1 single-part STEPs (backplate, PB1 cover, PB2 arm): [`../CAD/old/拼版（5.5和5.1版本）/`](../CAD/old/拼版（5.5和5.1版本）/)
- 5.5 BOM: [`../BOM/old/5.5版本BOM.md`](../BOM/old/5.5版本BOM.md)

## Designs and files overview

| Design / content | Author / source | Status | Location |
| --- | --- | --- | --- |
| Original CxChanger firmware configs and docs (forked from [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger)) | Original author [cx330-TXY](https://github.com/cx330-TXY) | Base | `klipper/`, `EN-translation/` |
| K1 extruder (1× K1 gear + HGX gear set) + K1 toolhead / CNC parts | Compiled by 火星的水 in the group; BOM edited by 火星的水 | Current recommended | `CAD/`, [`../Base/三叉戟/`](../Base/三叉戟/), `BOM/` |
| 6.11 and earlier (5.1 / 5.5 / 6.11, HGX gear set only) | Original repo & community share | Outdated, reference only | `CAD/old/`, `BOM/old/`, `EN-translation/old/` |
| Trident R2 · K1 · 8 hotends (300×300×250 target) | Full assembly, STL, CNC, BOM and setup | RC3, pending physical tests | [`Release/Trident-R2-K1-8H/`](../Release/Trident-R2-K1-8H/) |
| Trident R2 CNC parts collection (tensioner, AB motor mounts, X axis, Z motor mounts, 3Z bed mounts, K1 toolhead, CAN/duct brackets) | Community share (JLC-ready) | Available | [`../Base/三叉戟/三叉戟R2 CNC件合集/`](../Base/三叉戟/三叉戟R2%20CNC件合集/) |
| Voron 2.4 dedicated parts / dock | BOM sections only (no dedicated CAD in repo) | Reference | `BOM/`, [`../Base/2.4/`](../Base/2.4/) |
| K1 contact dock | 仁泉 | Author share | [`../mod/K1触点停靠坞-by 仁泉/`](../mod/K1触点停靠坞-by%20仁泉/) |
| Rear-swap hotend dock (incl. Fly SHT36 v3 Eddy housing adaptation, motion parameters, 小螃蟹 probe) | 叶DM ([ers-ye/cxchanger](https://github.com/ers-ye/cxchanger)) | Author's own share | [`../mod/后置换热端停靠坞-by 叶DM/`](../mod/后置换热端停靠坞-by%20叶DM/) |
| K1 extruder gear + latch test toolhead + 小螃蟹 CAN housing (Voron); Trident K1 idler arm support-free print | 佑米 | Author's own share | [`../mod/佑米/`](../mod/佑米/) |
| Mysterious K2 extruder wheel + CNC reinforcement plate + square magnets | Community share | ⚠️ Not printed, author does not recommend; research only | [`../mod/神秘K2-不建议/`](../mod/神秘K2-不建议/) |
| K1 bilingual assembly guide / offline 3D assembly viewer | Compiled by a community member (reference only; may contain errors, subject to revision) | Available | `Manual/` |
| Multi-color print samples | Original repo & community share | Reference | `img/print-samples/` |

## Repository layout

```text
.
├── README.md                     # Chinese README
├── EN-translation/               # English README, English Klipper configs; old/ holds legacy English BOM (5.5)
├── Base/                         # Printer-specific adaptation files (one subdirectory per printer, extensible)
│   ├── 2.4/                      # Voron 2.4: no dedicated CAD yet, BOM parts lists only (see README there)
│   └── 三叉戟/                    # Voron Trident: K1 extruder CNC parts (Trident), Trident R2 CNC parts collection
├── CAD/                          # Core project CAD (printer-independent, current versions)
│   ├── k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP
│   ├── 8位料盘支架更新.stp
│   └── old/                      # Legacy CAD: 6.11 toolhead/dock, 5.1 single parts (outdated)
│       └── 拼版（5.5和5.1版本）/   # Legacy 5.1 single-part STEPs (backplate, PB1 cover, PB2 arm)
├── STL/                          # Links to the release-specific printable parts
├── BOM/                          # BOM primary docs (Markdown)
│   ├── 热端换色零件BOM.md         # Current BOM (edit this file directly)
│   └── old/                      # Legacy BOMs: 5.5 version, original Excel archive
├── Manual/                       # K1 bilingual assembly guide (PDF, 11 pages) and offline 3D viewer (HTML)
├── klipper/                      # printer.cfg / toolchange.cfg / calibration.cfg
├── mod/                          # Community modifications
├── img/                          # manual renders, print samples, diagrams
└── tools/
    └── old/
        └── bom_to_md.py          # Archived: legacy Excel → Markdown BOM sync script
```

> The Trident R2 CNC parts previously under `拼版（5.5和5.1版本）/` have been organized under `Base/三叉戟/`; current versions stay at the root of each directory, and legacy versions go into the same-level `old/` directory. The latest K1 extruder CNC parts are at `Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/`. See [`../Base/README.md`](../Base/README.md) and [`../STL/README.md`](../STL/README.md) for directory conventions.

## BOM

The Markdown BOM is the primary maintained document and is edited directly. The original Excel from community members and legacy BOMs are archived under each directory's `old/` folder for reference only:

| BOM | Primary document (Markdown) | Archive (Excel / legacy) |
| --- | --- | --- |
| Hotend-color-change parts BOM (Dec 15 update, latest) | [`../BOM/热端换色零件BOM.md`](../BOM/热端换色零件BOM.md) | [`../BOM/old/热端换色零件BOM（12月15日更新版）.xlsx`](../BOM/old/热端换色零件BOM（12月15日更新版）.xlsx) |
| 5.5 BOM (legacy reference) | [`../BOM/old/5.5版本BOM.md`](../BOM/old/5.5版本BOM.md) | [`../BOM/old/5.5版本BOM.xlsx`](../BOM/old/5.5版本BOM.xlsx) |
| 5.5 BOM (English, legacy reference) | [`old/bom_v5.5.md`](old/bom_v5.5.md) | [`old/bom_v5.5.xlsx`](old/bom_v5.5.xlsx) |

The latest BOM is organized into two main parts — **printer/extruder parts** and **hotend-swap kit parts** — plus machine-specific parts (Trident 300 R1/R2 tensioners, 300 height-extension kit, Trident R2 CNC collection, Voron 2.4 dedicated parts and 2.4 dock), probing/calibration parts, purchase links, and the changelog. Quantities are labeled per printer / per hotend / per dock. BOM rows that refer to CAD files link directly to the matching STEP/panel/CNC files (K1 is current; 6.11/5.1 links point to legacy files under `CAD/old/`); 2.4 currently has BOM sections only, see [`../Base/2.4/README.md`](../Base/2.4/README.md).

Page 11 of the assembly guide lists the complete parts index and quantities per assembly (compiled by a community member; reference only and may contain errors):

<img src="../img/manual/11-parts-list.png" alt="Parts list and quantities" width="760">

## Print samples

Multi-color print samples (the original `img/` photos were renamed by date and compressed):

<table>
  <tr>
    <td align="center"><img src="../img/print-samples/2026-03-07-benchy.jpg" width="240"><br><sub>3DBenchy (black/white)</sub></td>
    <td align="center"><img src="../img/print-samples/2026-03-07-cat-bw.jpg" width="240"><br><sub>Black/white cat</sub></td>
    <td align="center"><img src="../img/print-samples/2026-03-07-yx-cube.jpg" width="240"><br><sub>YX test cube</sub></td>
    <td align="center"><img src="../img/print-samples/2026-04-04-duck.jpg" width="240"><br><sub>Brown/white duck</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="../img/print-samples/2026-04-04-corgi.jpg" width="240"><br><sub>Brown/white corgi</sub></td>
    <td align="center"><img src="../img/print-samples/2026-03-15-tower-bw.jpg" width="240"><br><sub>Black/white color tower</sub></td>
    <td align="center"><img src="../img/print-samples/2026-03-26-tower-5color.jpg" width="240"><br><sub>5-color tower</sub></td>
    <td align="center"></td>
  </tr>
</table>

---

## Core features

- **Automatic preheating**: With the Ooze Prevention feature enabled in OrcaSlicer, preheat commands are inserted before each material change according to your configured preheat time. During a switch, the old hotend is released and set to standby temperature, and the already-preheated hotend is picked up. If the time until the next switch is shorter than the heating time, the temperature is held without cooling down.
- **Underactuated switching mechanism**: The underactuated design requires no additional active components. It uses the print head's own XY-axis motion interacting mechanically with the dock to perform hotend switching and filament clamping/releasing.
- **Magnetic Maxwell kinematic coupling**: The hotend module is locked using N52 magnets combined with a [Maxwell coupling](https://en.wikipedia.org/wiki/Kinematic_coupling) locating mechanism. The print head side has three grooves formed by locating pins, and the hotend module side has ball ends formed by round-head pin tips. When magnetically coupled, all six spatial degrees of freedom of the hotend module are constrained. Because there is no over-constraint, the hotend module can self-adaptively compensate for backlash and locate precisely even with machining/assembly errors, wear, and deformation.
- **Automatic nozzle offset calibration**: A calibrator measures each head's XYZ offset relative to T0. You can use, for example, [ball-probe contact nozzle offset calibration](https://github.com/Noisyfox/FoxChanger/tree/main/NozzleProbe) or [non-contact eddy-current nozzle offset calibration](https://oshwhub.com/cxg01/project_lbabffjk). Contact calibration requires a clean nozzle for correct offsets; non-contact does not. Calibration is not needed before every print — it is typically only required after initial assembly or after events such as a head crash.

<img src="../img/manual/07-magnets-pins.png" alt="Magnets and locating pins" width="720">

<p align="center"><sub>Magnets and locating pins for the Maxwell coupling (source: assembly guide page 7)</sub></p>

## General hardware and software requirements

For the Trident R2 300 build, follow the [RC3 electrical guide](../Release/Trident-R2-K1-8H/ELECTRICAL.md). It covers two controllers, manual nozzle offsets and one cooling fan per dock. The general examples below use other hardware and coordinates.

### Hardware

- **Printer**: In principle, any machine whose print head can move in XY is supported (e.g., Voron 2.4, Voron Trident, BigFish TT, etc.). For other machine sizes, adapt the frame, mounting beam and travel limits. The latest K1 extruder CNC parts, Trident R2 CNC parts, K1 toolhead, X-axis and Z-motor parts are collected under `Base/三叉戟/`; 2.4 currently has BOM parts lists only, see `Base/2.4/README.md`.
- **Main board**: Since wired heating is used, each hotend module has its own heater and thermistor. Spare ports on the main board can be used to add a small number of hotend modules. To add more, build an [expansion board](https://oshwhub.com/rayzark/project_qxihkkhj) to increase the number of heater and thermistor ports.

### Software

- **Firmware**: Hotend switching is implemented entirely through Klipper macros. If you want to use nozzle offset calibration, install the [toolchanger](https://github.com/viesturz/klipper-toolchanger) plugin and use it together with the automatic calibration macros.
- **Slicer**: OrcaSlicer is used; other slicers can be explored on your own.

## System overview

### Components

- **Print head**: everything except the hotend
- **Hotend module**: contains the hotend, with PTFE tube and heater/thermistor wiring attached
- **Dock**: stores parked hotends. It plugs the nozzle of a parked hotend to prevent oozing, and has cooling fans for the parked hotends (open-frame machines use a side centrifugal fan cooling all hotends; enclosed machines use one axial fan per dock).

<img src="../img/manual/08-hotend-mount.png" alt="Hotend mount" width="720">

<p align="center"><sub>Hotend mount (source: assembly guide page 8)</sub></p>

### Parts (printed version summary)

> Refer to the [BOM](../BOM/热端换色零件BOM.md) for complete specifications and quantities; the [assembly guide](../Manual/K1_中英双语装配图册.pdf) is for assembly reference (compiled by a community member and may contain errors; subject to revision).

- 1.5×5 (diameter×length) cylindrical pins: form the grooves of the Maxwell coupling (×6)
- 3×4 / 3×6 (diameter×length) round-head pins: form the balls of the Maxwell coupling (3 per hotend; the new version can alternatively use 3.5 mm steel balls)
- 5×20 (diameter×length) internally threaded round-head pin: mounted on the dock to spread open the extruder swing arm (1 per dock)
- 6×4 (diameter×thickness) N52 magnets: attach the hotend module to the print head and dock (3 per hotend, 1 per dock, 3 on the print head); 6×6 magnets are used on the backplate
- M3×6 countersunk screws, M3×25, M3×8, M3×10, M3×12, M3×14, M3×20 screws
- M2.5×16 screws, M2×8 screws, M3×4×4 heat-set inserts
- **HGX extruder gear set** (new K1 design: HGX drive wheel + 1× Creality K1 gear + U-type bearing)
- 4020 blower fan, 2510 axial fan, Omron micro switch
- 10×2 (width×thickness) self-adhesive heat-resistant silicone strip

**CNC version**: the latest K1 extruder CNC parts are under `Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/`; legacy 6.11/5.1 files are kept under `CAD/old/` (5.1 single parts in `CAD/old/拼版（5.5和5.1版本）/`). See the [BOM](../BOM/热端换色零件BOM.md).

## Installation and configuration guide

### Assembly guide

- [`Manual/K1_中英双语装配图册.pdf`](../Manual/K1_中英双语装配图册.pdf): 11 pages, toolhead exploded view, views A–I, assembly checks and full parts list (Chinese/English).
- [`Manual/K1_离线装配图.html`](../Manual/K1_离线装配图.html): offline interactive 3D assembly viewer; open in Chrome or Safari.

> Note: the assembly guide and offline 3D viewer were compiled by a community member and may not be fully accurate. They may be revised later based on feedback; if you find errors, please report them. The BOM and actual models take precedence.

### printer.cfg

You can keep using your existing printer.cfg as the base. Modify it following the format in my printer.cfg and the notes below, or use mine directly and change the pins to match your board (English comments are in `klipper/`).

1. Include `toolchange.cfg` and `calibration.cfg`.
2. Define the additional hotends following the extruder1 format. Wire the heater and thermistor pins according to your board. They share E0's extruder motor; the others are virtual extruders.
3. The probe uses a fixed micro switch. At print start, all hotends are parked in the dock with their nozzles plugged by the high-temperature silicone pads, and are only picked up once heated to the target temperature — this solves the initial oozing problem, and no nozzle wiping is needed. During leveling no hotend is attached, so the micro switch is the lowest point of the print head. Other leveling methods are not yet supported; it is recommended to use my probe-related configuration directly, including the bed mesh and leveling configuration (mainly the addition of releasing the grabbed hotend before leveling).
4. Add the dock cooling fan configuration, and add all extruders to the extruder association of the dock cooling fan and the heatbreak cooling fan.
5. Modify the print start G-code to automatically prime (extrude a line with) each hotend that will be used before printing.
6. Modify the print end G-code to add the `UNTOOL` command so the hotend is automatically unloaded after printing, avoiding manual removal before the next print. Add commands to turn off all hotend heaters.

### toolchange.cfg

1. Add `toolchange.cfg`. Once added successfully, T0, T1, T2 and `UNTOOL` commands will appear in the dashboard. (Do not click them before setting the coordinates — it will crash the head.) Clicking T0 picks up T0; after picking up T0, clicking T1 automatically unloads T0 and picks up T1; clicking `UNTOOL` unloads the current hotend.
2. Mount the dock and adjust the dock coordinates: manually attach a hotend to the print head, move the print head to the far right of the X axis, then move it forward. Fix the first dock in the position where the hotend locking screw just passes through the dock's large hole (this position is the coordinate of the first dock). Then remove the hotend, home all axes, re-attach the hotend to the print head, and slowly move the print head to the dock position you just found so the locking screw passes through the dock's large hole. Note the coordinates and enter them as T0's dock position in toolchange.cfg. Each dock occupies 30 mm of width, so the other dock coordinates form an arithmetic sequence; fine-tune each dock's coordinates if there is any error.

   <img src="../img/diagrams/dock-coordinates.png" alt="Dock coordinates and travel distances" width="760">

   <sub>Labels: Travel Distance, Safe Distance, Lateral Movement Distance, Docking Thickness, Docking Coordinates.</sub>

3. After setting the coordinates correctly, comment out the normal speed and uncomment the test speed, then run switching tests at slow speed (so you can hit emergency stop immediately if anything is misaligned).
4. Once switching works at test speed, comment out the test speed and uncomment the normal speed (you can test and tune more suitable speeds for your own machine).

### calibration.cfg

1. Download the [toolchanger](https://github.com/viesturz/klipper-toolchanger) plugin.
2. Add `calibration.cfg`.
3. Home XYZ. After leveling completes, mount the calibrator, click T0 to pick up the first hotend, and move it until the nozzle tip is directly above the center of the calibrator at a distance of about 1 mm. Note the coordinates and enter them as the calibrator coordinates in calibration.cfg. You also need to define a safe position outside the dock area in the file, to avoid hitting the other hotends in the dock during calibration.
4. Once the coordinates are set, run `CALIBRATE_TOOL TOOL=_` to calibrate a specific hotend (T0 must be calibrated first), or `CALIBRATE_ALL_TOOLS` to calibrate all of them (set which hotends exist first). Offsets are stored automatically when calibration completes.

### OrcaSlicer

1. In the printer G-code, modify the start G-code and the filament change G-code; configure additional extruders (according to your number of hotends); set the retraction amount for each extruder when switching filament (I use 2 mm).

- Print start G-code (modify according to your number of hotends):

```Gcode
PRINT_START BED=[first_layer_bed_temperature] INITIAL_TOOL=[initial_tool] T0_TEMP={nozzle_temperature_initial_layer[0]} T0_USED={is_extruder_used[0]} T1_TEMP={nozzle_temperature_initial_layer[1]} T1_USED={is_extruder_used[1]} T2_TEMP={nozzle_temperature_initial_layer[2]} T2_USED={is_extruder_used[2]} T3_TEMP={nozzle_temperature_initial_layer[3]} T3_USED={is_extruder_used[3]} T4_TEMP={nozzle_temperature_initial_layer[4]} T4_USED={is_extruder_used[4]}
```

- Filament change G-code:

```Gcode
M104 S{nozzle_temperature[next_extruder]} T{next_extruder}
T{next_extruder}
```

2. In the Process settings, enable the wipe tower (if your filament and settings are well tuned and the model does not involve fast tiny extrusions, you can move the model next to the dock, disable the wipe tower, and try printing without one) and enable Ooze automatic preheating (I use a softening temperature offset of -180 and a preheat time of 35 s; adjust for your hotend's heating speed).

## Notes

- Printed parts should be printed in ABS with 4 walls and 60% infill.
- The extruder spring must be tightened more than on a regular extruder (to save space the lever arm is limited, so at the same preload the clamping force is lower than a normal extruder).
- To reduce heat conduction, the TZ2.0 hotend used here needs the two screws that fix the heater block removed, holding it only with the side set screw.
- Install the magnets exactly as shown in the drawings (some are pressed fully in, some are flush with a face). When assembled correctly, only the round-head pins on the hotend module side touch the cylindrical-pin grooves on the back plate side, with a small gap between the magnets — this enables the automatic backlash compensation of the Maxwell coupling. Wiggle the hotend to check for play; if there is play, check the installation. If print accuracy degrades during printing, check the locating assembly — a common issue is a magnet coming loose, sliding out, and contacting the magnet on the other side, which defeats the Maxwell coupling.
- The hook screws on the hotend module that hang in the dock holes should be grade 12.9 cap-head screws so they are attracted by the magnets in the dock; 304 stainless steel screws will not be attracted properly.
- Designs under `mod/` are personal shares from their authors; some are marked as personal use or unverified:
  - 叶DM's “后置换热端完整全套” STEP is exported with a wrong unit in Fusion; import/scale it to **10%** (100% → 10%). A “fixed” STL and separate STL/STEP parts are also included. Motion parameters are in `后置换热端停靠坞逻辑.txt` in the same folder.
  - The mysterious K2 version is **not printed and not recommended by its author** — for reference only; do not print it.
  - 仁泉's K1 contact dock and 佑米's toolhead / idler arm are personal shares; verify compatibility with your toolhead, CAN board and dock version before use.

## Related projects

- Whole-toolhead change (Prusa XL style)
  - [Voron TapChanger](https://github.com/viesturz/tapchanger)
  - [StealthChanger](https://github.com/DraftShift/StealthChanger) (based on TapChanger, most popular)
  - [MissChanger](https://github.com/VIN-y/MissChanger) (Voron SB tool changer)
- Hotend change (Prusa Core INDX style)
  - [Bondtech AB INDX](https://github.com/cuihuir/INDX)
  - [CxChanger](https://github.com/cx330-TXY/CxChanger) (cx330 tool changer)
  - [Ronin](https://github.com/jaak0b/Ronin) (cx330 modification)
  - [LineuxHotswap](https://github.com/3dfiyMyLife/Lineux-Hotswap) (fully printed hotend changer)

## Credits & License

- This repository is a fork of [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger); the original CxChanger author is [cx330-TXY](https://github.com/cx330-TXY) and upstream contributors.
- Current repository maintenance and community design integration: [cuihuir](https://github.com/cuihuir/CxChanger).
- English translation (README, Klipper configuration comments, BOM, file names): [WheelsTheCat](https://github.com/WheelsTheCat/CxChanger).
- Community designs and materials: 火星的水 (current K1 version compilation, BOM editing/upload), community members (K1 bilingual assembly guide and offline 3D viewer), 仁泉 (K1 contact dock), 叶DM (rear-swap hotend dock; project: [ers-ye/cxchanger](https://github.com/ers-ye/cxchanger)), 佑米 (K1 extruder gear / idler arm / 小螃蟹 CAN housing), the mysterious K2 sharer, and everyone in the group who discussed and tested the designs.
- This repository only organizes and integrates the files; all designs remain the property of their respective authors. Integration was done with the authors' consent. Code and docs follow the upstream [GPL-3.0](../LICENSE) license.
