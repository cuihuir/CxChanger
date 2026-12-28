<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4" title="1080p MP4 · 19 s">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/v1.0.0-rc3/Release/Trident-R2-K1-8H/images/cx36-rc3.webp">
      <img src="../img/overview/cxchanger.webp" width="100%" alt="CxChanger animation showing the orange T5 parking, the cyan T2 being picked up, and the K1 toolhead coming apart and reassembling">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4">Video with sound</a> ·
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-full.zip"><strong>RC3 kit</strong></a> ·
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CX36-Build-Guide.pdf">Manual</a> ·
  <a href="../README.md">中文</a>
</p>

**CxChanger** lets multiple hotends share one extruder. Each hotend parks on the front rail with its own filament, heater and temperature sensor. To change materials, the toolhead uses XY motion to park the active hotend and pick up the next preheated one.

## Two parallel designs

K1 and K2 are the two popular designs today. They are **independent alternatives, and neither replaces the other**. Choose by the hotends and gears you have.

| Design | Drive gears | Hotends | Resources |
| --- | --- | --- | --- |
| **K1 + X1/P1** | Creality K1 | Bambu Lab X1 / P1 series | [Retrofit guide](Retrofit.md) · [Toolhead STEP][head] · [BOM](../BOM/热端换色零件BOM.md) |
| **K2 + A1/H2** | Creality K2 | Bambu Lab A1 / H2 series quick-swap | [Notes, STEP and BOM (in Chinese)](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/) |

Revision 6.11 and earlier are historical, kept only for maintaining older machines. See the [archives](Retrofit.md#community-designs-and-archives).

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4" title="1080p MP4 · 28 s">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/main/img/overview/k1-contact-mobile.webp">
      <img src="../img/overview/k1-contact.webp" width="100%" alt="The five-dock K1 variant by 仁泉之子, showing how the dock and toolhead springs meet the hotend contacts, followed by a real swap">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4">Video (28 s)</a> ·
  <a href="../mod/K1触点停靠坞-by%20仁泉/K1新版-热端-触点-停靠坞-模型.step"><strong>Dock &amp; hotend STEP</strong></a> ·
  <a href="https://oshwhub.com/cxg01/project_cjhtauiq" title="Hotend expansion board">PCB</a>
</p>

仁泉之子 designed and filmed the **K1 contact variant** with five docks spaced 35 mm apart. When a hotend parks, three beryllium copper springs in the dock press against pads on its side. A second set of springs on the toolhead makes contact during pickup.

<p align="center">
  <a href="../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4" title="1080p MP4 · 56 s">
    <img src="../img/overview/k2-a1.webp" width="100%" alt="K2 gears with A1 quick-swap hotends: the latch releases the ball stud, then the toolhead parks T0 and picks up T1">
  </a>
</p>

<p align="center">
  <a href="../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4">Silent video (56 s)</a> ·
  <a href="../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2+锁紧+陶瓷环装配体/新底板适配K2齿轮装备体.STEP"><strong>Toolhead STEP</strong></a> ·
  <a href="../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/">Design notes (in Chinese)</a>
</p>

温柔的海哥 created the **K2 + A1/H2 design**. 杨桃 provided the BOM and tz2.0 adaptation, and 霜叶 made the teardown animation. After docking, a 3.2 mm sideways move pushes the idler arm against a dock pin, releasing both the filament and the hotend. The animation follows the STEP geometry and has not been validated on a real machine.

## Trident R2 300 · Eight hotends

[![Trident R2 300, eight CX36 front docks and the K1 toolhead](../img/overview/trident-k1.png)](https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md)

The design keeps the Voron Trident R2 300 frame and bed position, with one front upright per side. It uses two 380 mm Y rails and eight docks spaced 36 mm apart. The target build volume is **300 × 300 × 250 mm**.

> **[v1.0.0-rc3 pre-release](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3) · Physical validation pending**. Prototype two adjacent docks first. Check engagement, clearance and cable routing with the heaters off before making the other six. The tool-change macros ship locked.

| Stage | RC3 resources (in Chinese) |
| --- | --- |
| Fit | [Build guide][guide] · [Offline 3D viewer][viewer] · [Full STEP][step] · [Y-axis STEP][axis] |
| Parts | [BOM and cut list][bom] · [Shopping list (CSV)][purchase] · [Print list][print] |
| Setup | [Mechanical assembly][assembly] · [Wiring and setup][electrical] · [Dock measurements][stations] · [Validation log][check] |

Extract the full kit and open `START.html` to browse the drawings, parts lists and 3D models offline.

## K1 toolhead · Retrofits

[![Exploded K1 toolhead with the hotend on the left, latch and drive gears in the center, motor, blower and CAN board on the right](../img/overview/k1-exploded.webp)](../img/overview/k1-exploded.webp)

Magnets pull the hotend into position as three rounded contacts seat in three pairs of pins. A dock pin opens the idler arm to release the filament. Choose **carriage A for 2020 extrusion or B for 1020**. RC3 uses A on 2020.

[Retrofit guide](Retrofit.md) · [Toolhead STEP][head] · [CNC parts][cnc] · [General BOM](../BOM/热端换色零件BOM.md) · [Bilingual assembly booklet](../Manual/K1_中英双语装配图册.pdf)

The general Klipper example uses four hotends at 30 mm pitch. For the eight-hotend build, follow the [RC3 configuration and measurement procedure][electrical]. The [Voron 2.4](../Base/2.4/README.md) currently has a partial parts list only.

## Community prints

[![Two-color Benchy, cat, corgi and a five-color tower](../img/overview/samples.jpg)](../img/print-samples/)

These prints come from the original project and community. The [validation log][check] tracks RC3 results separately. [View all samples](../img/print-samples/)

[Contact dock by 仁泉之子](../mod/K1触点停靠坞-by%20仁泉/) · [Rear docks by 叶DM](../mod/后置换热端停靠坞-by%20叶DM/) · [CAN housing and idler by 佑米](../mod/佑米/) · [Archives](Retrofit.md#community-designs-and-archives)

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
