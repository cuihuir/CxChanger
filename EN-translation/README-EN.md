# CxChanger

A hotend changer that lets multiple hotends share one extruder. [中文](../README.md)

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/v1.0.0-rc3/Release/Trident-R2-K1-8H/images/cx36-rc3.webp">
      <img src="../img/overview/cxchanger.webp" width="100%" alt="CxChanger animation showing the orange T5 parking, the cyan T2 being picked up, and the K1 toolhead coming apart and reassembling">
    </picture>
  </a>
</p>

Each hotend parks in a dock with its own filament, heater and temperature sensor. To change materials, the toolhead uses XY motion to park the active hotend and pick up the next preheated one.

## Choose a design

K1 and K2 are **parallel designs. Neither replaces the other**. Choose by the hotends and gears you have.

| | K1 + X1/P1 | K2 + A1/H2 |
| --- | --- | --- |
| Drive gears | Creality K1 | Creality K2 |
| Hotends | Bambu Lab X1 / P1 series | Bambu Lab A1 / H2 series quick-swap |
| Available files | Toolhead, docks, configuration, BOM, eight-hotend printer | Toolhead, dock, first-draft BOM |

### K1 + X1/P1

[![Exploded K1 toolhead with the hotend on the left, latch and drive gears in the center, motor, blower and CAN board on the right](../img/overview/k1-exploded.webp)](Retrofit.md)

Magnets pull the hotend into position as three rounded contacts seat in three pairs of pins. A dock pin opens the idler arm to release the filament.

**[Retrofit guide](Retrofit.md)** · [Toolhead STEP][head] · [CNC parts][cnc] · [BOM](../BOM/热端换色零件BOM.md) · [Bilingual assembly booklet](../Manual/K1_中英双语装配图册.pdf)

### K2 + A1/H2

<p align="center">
  <a href="../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4">
    <picture>
      <img src="../img/overview/k2-a1-en.webp" width="100%" alt="K2 gears with A1 quick-swap hotends: the latch releases the ball stud, then the toolhead parks T0 and picks up T1">
    </picture>
  </a>
</p>

Magnets hold the hotend, tapered pins locate it, and a ball stud locks it. After docking, a 3.2 mm sideways move pushes the idler arm against a dock pin, releasing both the filament and the hotend. The animation follows the STEP geometry and has not been validated on a real machine.

**[Design notes and BOM (in Chinese)](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/)** · [Toolhead STEP](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2+锁紧+陶瓷环装配体/新底板适配K2齿轮装备体.STEP) · [Full animation (56 s)](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4)

## Eight-hotend K1 printer · Trident R2 300

[![Trident R2 300, eight CX36 front docks and the K1 toolhead](../img/overview/trident-k1.png)](https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md)

This build keeps the Voron Trident R2 300 frame and bed position, with eight front docks spaced 36 mm apart. The target build volume is **300 × 300 × 250 mm**.

> **[v1.0.0-rc3 pre-release](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3) · Physical validation pending**. Prototype two adjacent docks first. Check engagement, clearance and cable routing with the heaters off before making the other six. The tool-change macros ship locked.

| Stage | RC3 resources (in Chinese) |
| --- | --- |
| Fit | [Build guide][guide] · [Offline 3D viewer][viewer] · [Full STEP][step] · [Y-axis STEP][axis] |
| Parts | [BOM and cut list][bom] · [Shopping list (CSV)][purchase] · [Print list][print] |
| Setup | [Mechanical assembly][assembly] · [Wiring and setup][electrical] · [Dock measurements][stations] · [Validation log][check] |

You can also download the [full kit](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-full.zip) and open `START.html` offline, or read the [assembly manual (PDF)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CX36-Build-Guide.pdf).

## K1 contact variant

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/main/img/overview/k1-contact-mobile.webp">
      <img src="../img/overview/k1-contact.webp" width="100%" alt="The five-dock K1 variant by 仁泉之子, showing how the dock and toolhead springs meet the hotend contacts, followed by a real swap">
    </picture>
  </a>
</p>

仁泉之子 designed and filmed this variant, which removes the heater and sensor wiring from the moving hotends. Beryllium copper springs power each hotend in its dock, and a second set on the toolhead takes over after pickup.

**[How it works (in Chinese)](../mod/K1触点停靠坞-by%20仁泉/)** · [Dock and hotend STEP](../mod/K1触点停靠坞-by%20仁泉/K1新版-热端-触点-停靠坞-模型.step) · [Expansion board](https://oshwhub.com/cxg01/project_cjhtauiq) · [Video (28 s)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4)

## Community and archives

[![Two-color Benchy, cat, corgi and a five-color tower](../img/overview/samples.jpg)](../img/print-samples/)

- **Print samples:** [View all](../img/print-samples/), from the original project and community.
- **Rear docks:** [叶DM](../mod/后置换热端停靠坞-by%20叶DM/)
- **CAN housing and idler arm:** [佑米](../mod/佑米/)
- **Voron 2.4:** [Partial parts list](../Base/2.4/README.md)
- **Historical versions:** Revision 6.11 and earlier are kept only for maintaining older machines. See the [archives](Retrofit.md#community-designs-and-archives).

---

Based on [CxChanger by cx330-TXY](https://github.com/cx330-TXY/CxChanger) and [Voron Trident](https://github.com/VoronDesign/Voron-Trident). Maintained by [cuihuir](https://github.com/cuihuir). Thanks to 火星的水 for the K1 design collection and BOM, WheelsTheCat for English translations, and all [community contributors](Retrofit.md#credits-and-license). Code and documentation follow [GPL-3.0](../LICENSE). Designs belong to their respective authors.

[guide]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md
[viewer]: https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-3D.html
[step]: https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CX36-Trident-R2-300.step.zip
[axis]: https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CX36-Y380-at-dock.step.zip
[bom]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/BOM.md
[purchase]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/lists/purchase.csv
[print]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/PRINT-LIST.md
[assembly]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/ASSEMBLY.md
[electrical]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/ELECTRICAL.md
[stations]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/lists/stations.csv
[check]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/VALIDATION.md
[head]: ../CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP
[cnc]: ../Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/
