# Retrofitting a K1 toolhead

[Project overview](README-EN.md) · [中文](../Manual/Retrofit.md) · [Eight-hotend build guide][rc3]

This guide covers fitting a K1 hotend changer (K1 gears with X1/P1 hotends) to an existing XY printer. The parallel [K2 + A1/H2 design](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/) is independent and has its own parts and notes (in Chinese). The general example has four front docks at 30 mm pitch. **Trident R2 300 RC3** uses eight CX36 docks at 36 mm pitch. Follow the [RC3 wiring and setup procedure][cxconfig] for that build.

[![Exploded K1 showing the hotend, reduction gears, CAN board and part cooling blower](../img/overview/k1-exploded.webp)](../img/overview/k1-exploded.webp)

[Download the 19 s swap and teardown video (MP4)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4)

## Choose the hardware

| Part | Selection and files |
| --- | --- |
| Toolhead | The [K1 latch assembly STEP][head] fits the 小螃蟹 CAN board. Use a black Creality K1 drive wheel and HGX reduction gears on the left, with a U-groove idler bearing on the right. |
| Dock rail and carriage | Both carriage files in the [CNC directory][cnc] retain the old “2010” label. Choose A for 2020 extrusion or B for 1020. Check hole spacing, dock height and travel again if using B. |
| Frame and filament path | [Trident R2 CNC parts][r2] · [Eight-spool rack](../CAD/8位料盘支架更新.stp) · [Voron 2.4 parts coverage](../Base/2.4/README.md) |
| Quantities and assembly | The [general BOM][bom] lists quantities per machine, hotend or dock. Download the [bilingual booklet](../Manual/K1_中英双语装配图册.pdf) and [offline 3D assembly viewer](../Manual/K1_离线装配图.html) for reference. Check dimensions against the CAD for your revision. |

Check the outermost docks, latch movement and exit path in CAD against the machine's travel limits. Allow room for the front door, PTFE tubes and cable bends. Test-fit two adjacent docks before making the rest.

## Assemble with the heaters off

1. **Extruder.** The original printed parts used ABS, four walls and 60% infill. Increase spring preload gradually on the short K1 arm. Check that it grips the filament during feeding and releases it in the dock.
2. **Locating surfaces.** Fit six 1.5 × 5 mm dowel pins in three pairs. Use three round-head pins or three 3.5 mm steel balls on the hotend, as specified in its CAD. Check magnet polarity and seating depth. The rounded contacts should seat on the dowels with a small gap between the magnets. If the hotend rocks or loses repeatability, look for a magnet working loose. See [Maxwell coupling](https://en.wikipedia.org/wiki/Kinematic_coupling).
3. **Parking and cooling.** Use a magnetic grade 12.9 socket head screw for the hook. Check that the 5 × 20 mm pin opens the arm, the heat-resistant silicone strip seals the nozzle and the fans cool the parked hotends. Verify heater block retention for your TZ2.0 variant before powering it.

## Wiring and Klipper

Start from the printer's working configuration and compare it with [printer.cfg](../klipper/printer.cfg). Each hotend needs its own heater output and temperature input. All share one E0 motor. Verify power supply capacity and channel ratings. An [expansion board](https://oshwhub.com/rayzark/project_qxihkkhj) can provide additional channels.

- Set board pins and sensor types for the actual wiring. Verify heater and thermistor pairs one at a time. Check that both the heatbreak and dock fans respond to each hotend.
- Merge [toolchange.cfg](../klipper/toolchange.cfg) using `[include toolchange.cfg]`. Include [calibration.cfg](../klipper/calibration.cfg) once the calibration plugin is installed. The [English examples](klipper/) have a `-EN` suffix and some different settings. Match include directives to the files you install.
- The example uses a fixed microswitch. Both `Z_TILT_ADJUST` and `BED_MESH_CALIBRATE` call `UNTOOL` before probing. Confirm the switch is the lowest point on the empty toolhead. Check homing, limits and the parking path before running either macro.

## Locate the docks and test slowly

![Dock engagement, lateral travel, clearance and safe distance](../img/diagrams/dock-coordinates.png)

1. With the heaters off, align the hook screw manually with the large opening in T0. Check that the empty carriage can home safely. Home the axes, then jog in small increments to reproduce that alignment and record the machine coordinates.
2. Set `variable_t0_dock_x` and `variable_t0_dock_y` in `_toolchanger_cfg`. Measure the remaining docks individually. Check the direction and clearance for `variable_dock_shift_x`, `variable_dock_dodge_y`, `variable_dock_safe_y` and `variable_z_hop`.
3. **Reduce speeds before testing.** Lower both `variable_feed_fast` and `variable_feed_slow` in mm/min and `variable_accel_toolchange` in mm/s². Save, run `RESTART`, check that the restored tool state matches the hardware and home safely again.
4. Once the paths are clear, run one command at a time. `T0` picks up the first hotend, `T1` parks it and picks up the next, and `UNTOOL` parks the active hotend. Be ready to stop the machine. Repeat the checks for latching, clearance and cable routing before increasing speed. The main example sets `variable_enable_sensor_check` to 0. Verify the switch logic and enable detection before relying on it.

## Nozzle offsets and slicing

Install [klipper-toolchanger](https://github.com/viesturz/klipper-toolchanger) and configure `[tools_calibrate]`. Options include a [contact probe](https://github.com/Noisyfox/FoxChanger/tree/main/NozzleProbe) or an [eddy-current sensor](https://oshwhub.com/cxg01/project_lbabffjk). Clean the nozzle before contact probing.

Home and level the printer, then use T0 to locate the sensor center. Set the sensor XY, a safe XYZ outside the dock area and the actual tool count in `_TOOL_CALIB_VARS`. Check probe travel and the feed rates in the macro. Run `CALIBRATE_TOOL TOOL=0` to establish the reference before `CALIBRATE_TOOL TOOL=1`. Use `CALIBRATE_ALL_TOOLS` once all stations are verified. Recheck offsets after disassembly or a collision.

<details>
<summary>OrcaSlicer example for four hotends</summary>

Match the extruder count to the installed tools. Check slicer retraction and extra restart length against `variable_pickup_retract_len` in the macro. Start with a prime tower and set ooze prevention preheat timing from measured heat-up times.

Pass first-layer temperatures and tool usage to the start macro as a single line.

```gcode
PRINT_START BED=[first_layer_bed_temperature] INITIAL_TOOL=[initial_tool] T0_TEMP={nozzle_temperature_initial_layer[0]} T0_USED={is_extruder_used[0]} T1_TEMP={nozzle_temperature_initial_layer[1]} T1_USED={is_extruder_used[1]} T2_TEMP={nozzle_temperature_initial_layer[2]} T2_USED={is_extruder_used[2]} T3_TEMP={nozzle_temperature_initial_layer[3]} T3_USED={is_extruder_used[3]}
```

Set the next hotend temperature before requesting a swap in the filament change G-code.

```gcode
M104 S{nozzle_temperature[next_extruder]} T{next_extruder}
T{next_extruder}
```

Check the sliced tool numbers, preheat order and prime line positions. The end macro should shut down all heaters. To park automatically, add `UNTOOL` at a verified safe point. The general `PRINT_END` example omits that call.

</details>

## Community designs and archives

- Check board type, mounting holes and dock geometry when using [仁泉’s contact dock](<../mod/K1触点停靠坞-by 仁泉/README.md>) or [佑米’s toolhead, CAN case and support-free arm](../mod/佑米/).
- [叶DM’s rear dock][rear] includes an enclosure, a probe and [rear-dock motion settings][logic]. The full STEP may import ten times too large. Measure a known dimension before scaling it to 10%. Check the repaired STL separately.
- Parallel to K1: [K2 gears with A1/H2 quick-swap hotends by 温柔的海哥 and 杨桃](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/) includes the toolhead, dock, CNC and printed parts, a first-draft BOM and a teardown animation by 霜叶. Check the BOM quantities and spring locations against its notes (in Chinese) first.
- [The experimental K2 design](../mod/神秘K2-不建议/) remains unprinted. Its author advises against building it.
- Revision 6.11 and earlier, including 5.1 and 5.5, are historical and used HGX gears. For repairs, see [archived CAD](../CAD/old/), [historical BOMs and spreadsheets](../BOM/old/) and the [English 5.5 BOM](old/bom_v5.5.md).

## Credits and license

[cx330-TXY](https://github.com/cx330-TXY/CxChanger) and upstream contributors created CxChanger. [霜叶 (cuihuir)](https://github.com/cuihuir) maintains this collection. [WheelsTheCat](https://github.com/WheelsTheCat/CxChanger) provided the original English documentation, configuration comments and BOM. Thanks to 火星的水 for the K1 collection and BOM, 仁泉, [叶DM](https://github.com/ers-ye/cxchanger), 佑米, 温柔的海哥, 杨桃, the K2 contributor, and everyone who prepared the booklet, created the offline viewer or tested the designs.

The designs are included with permission and remain the property of their authors. Code and documentation follow the upstream [GPL-3.0](../LICENSE) license.

Related projects include [TapChanger](https://github.com/viesturz/tapchanger), [StealthChanger](https://github.com/DraftShift/StealthChanger), [MissChanger](https://github.com/VIN-y/MissChanger), [INDX](https://github.com/cuihuir/INDX), [Ronin](https://github.com/jaak0b/Ronin) and [LineuxHotswap](https://github.com/3dfiyMyLife/Lineux-Hotswap).

[rc3]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md
[cxconfig]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/ELECTRICAL.md
[head]: ../CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP
[cnc]: ../Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/
[r2]: ../Base/三叉戟/三叉戟R2%20CNC件合集/
[bom]: ../BOM/热端换色零件BOM.md
[rear]: ../mod/后置换热端停靠坞-by%20叶DM/
[logic]: ../mod/后置换热端停靠坞-by%20叶DM/后置换热端停靠坞逻辑.txt
