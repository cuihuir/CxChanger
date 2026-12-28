# K1 打印头改装指南

[返回首页](../README.md) · [English](../EN-translation/Retrofit.md) · [八热端整机指南][rc3]

这里介绍如何给现有 XY 打印机加装 K1 换热端机构（K1 齿轮 + X1/P1 热端）。与它并行的 [K2 + A1/H2 方案](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/)是另一套独立设计，零件和步骤请看该方案的说明。通用示例有四座前置停靠坞，中心距 30 mm。**Trident R2 300 RC3** 使用八座 CX36 停靠坞，中心距 36 mm，需按[专用电气与调试步骤][cxconfig]配置。

[![K1 爆炸图，展示热端模块、减速齿轮、CAN 工具板和模型冷却风机](../img/overview/k1-exploded.webp)](../img/overview/k1-exploded.webp)

[下载 19 秒换头与拆解视频（MP4）](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4)

## 选件与加工

| 部件 | 选型与文件 |
| --- | --- |
| 打印头 | [K1 锁扣装配体 STEP][head] 适配小螃蟹 CAN 板。左侧用创想 K1 黑色挤出轮和 HGX 减速齿轮，右侧用 U 型轴承。 |
| 坞梁与滑车 | [K1 CNC 目录][cnc]中有两份沿用「2010」旧文件名的滑车拼版。按型材二选一，2020 用 A，1020 用 B。改用 B 须复核孔位、坞高与行程。 |
| 机架与料路 | [三叉戟 R2 CNC 件][r2] · [八位料盘支架](../CAD/8位料盘支架更新.stp) · [Voron 2.4 配件范围](../Base/2.4/README.md) |
| 用量与装配 | [通用 BOM][bom] 按每台、每热端、每座坞分别计数。[双语图册](K1_中英双语装配图册.pdf) 和[离线 3D 装配图](K1_离线装配图.html)供参考，下载后本地打开，尺寸以对应版本的 CAD 为准。 |

先在 CAD 中确认最外侧坞位、锁扣横移和退坞路径都在机器行程内。检查前门间隙、PTFE 管和线束弯曲余量。先做两座相邻坞，手动试装后再批量加工。

## 冷态装配

1. **挤出机构**。旧版打印件的参考设置为 ABS、4 道墙、60% 填充。K1 摆臂较短，逐步增加弹簧预紧力，检查送丝时能夹紧、进坞时能松开。
2. **定位面**。将六根 1.5 × 5 mm 圆柱销装成三组槽。热端端面按模型选三颗圆头销或三颗 3.5 mm 钢球。核对磁铁极性和压入深度。吸合后只有球面和销槽接触，磁铁之间应留微隙。若有晃动或重复定位漂移，先查磁铁是否滑出。参见[麦克斯韦耦合原理](https://en.wikipedia.org/wiki/Kinematic_coupling)。
3. **挂接与散热**。挂钩用可磁吸的 12.9 级杯头螺丝。检查坞上的 5 × 20 mm 圆头销能推开摆臂，耐热硅胶条能贴合喷嘴，风扇能冷却停放的热端。TZ2.0 有不同固定方式，按手中版本确认加热块已可靠锁紧后再通电。

## 接线与 Klipper

保留原机已验证的配置，逐项对照 [printer.cfg](../klipper/printer.cfg)。每个热端需要一组独立的加热输出和测温输入，所有热端共用 E0 挤出电机。检查电源和各路负载，接口不足时可参考[扩展板](https://oshwhub.com/rayzark/project_qxihkkhj)。

- 按接线修改主板引脚和传感器类型。逐路核对加热器与热敏的配对关系，确认喉管和停靠坞风扇能响应每个热端。
- 合并 [toolchange.cfg](../klipper/toolchange.cfg)，按实际文件名设置 `[include toolchange.cfg]`。仅在装好对刀插件后引入 [calibration.cfg](../klipper/calibration.cfg)。[英文注释版](../EN-translation/klipper/)的文件名带 `-EN`，部分参数不同，引用名和实际文件名需一致。
- 示例用固定微动探针，`Z_TILT_ADJUST` 和 `BED_MESH_CALIBRATE` 会先执行 `UNTOOL`。调平前确认打印头空载时探针为最低点。先核对归位、限位和换头路径，再运行这些宏。

## 定位和低速试车

![挂钩入孔、横移、退让和安全距离示意](../img/diagrams/dock-coordinates.png)

1. 关闭加热，手动将热端挂钩对准 T0 坞的大孔。确认空载归位路径畅通，归位后用小步点动复现对齐位置，记录机器坐标。
2. 在 `_toolchanger_cfg` 中填写 `variable_t0_dock_x` 和 `variable_t0_dock_y`，逐站实测其余坐标。核对 `variable_dock_shift_x`、`variable_dock_dodge_y`、`variable_dock_safe_y` 和 `variable_z_hop` 的方向与余量。
3. **首次试车先降速**。示例的 `variable_feed_fast`、`variable_feed_slow` 单位为 mm/min，`variable_accel_toolchange` 单位为 mm/s²。三项都要调低。保存后执行 `RESTART`，检查恢复的工具状态与实物是否一致，重新安全归位。
4. 仅在路径确认后逐条测试 `T0` 取件、`T1` 先放再取、`UNTOOL` 归还。随时准备急停。确认锁扣、退让和走线连续多次正常后再提速。示例中 `variable_enable_sensor_check` 默认为 0，依赖抓取检测前须验证开关逻辑并启用检测。

## 喷嘴偏移与切片

装好 [klipper-toolchanger](https://github.com/viesturz/klipper-toolchanger) 后配置 `[tools_calibrate]`。可参考[接触式对刀仪](https://github.com/Noisyfox/FoxChanger/tree/main/NozzleProbe)或[涡流方案](https://oshwhub.com/cxg01/project_lbabffjk)。接触式对刀前先清洁喷嘴。

归位、调平后，用 T0 找到传感器中心。在 `_TOOL_CALIB_VARS` 中填写传感器 XY、坞外安全 XYZ 和实际工具数，核对探测行程及宏里的移动速度。先运行 `CALIBRATE_TOOL TOOL=0` 建立基准，再运行 `CALIBRATE_TOOL TOOL=1`。各站验证后可用 `CALIBRATE_ALL_TOOLS`。拆装或碰撞后重测偏移。

<details>
<summary>OrcaSlicer 四热端示例</summary>

按实际工具数配置挤出机，核对切片回抽、额外挤出补偿和宏内的 `variable_pickup_retract_len`。先启用擦拭塔，再按实测升温时间调整防渗漏预热。

在打印起始 G-code 中传入首层温度与使用标志。以下是一条命令。

```gcode
PRINT_START BED=[first_layer_bed_temperature] INITIAL_TOOL=[initial_tool] T0_TEMP={nozzle_temperature_initial_layer[0]} T0_USED={is_extruder_used[0]} T1_TEMP={nozzle_temperature_initial_layer[1]} T1_USED={is_extruder_used[1]} T2_TEMP={nozzle_temperature_initial_layer[2]} T2_USED={is_extruder_used[2]} T3_TEMP={nozzle_temperature_initial_layer[3]} T3_USED={is_extruder_used[3]}
```

在耗材更换 G-code 中设置下一个热端的温度，再取件。

```gcode
M104 S{nozzle_temperature[next_extruder]} T{next_extruder}
T{next_extruder}
```

打印前检查切片生成的工具号、预热顺序和划线位置。结束宏应关闭所有加热器。如需自动归还热端，请在验证过的安全位置加入 `UNTOOL`，仓库的通用 `PRINT_END` 尚未调用它。

</details>

## 社区方案与旧版资料

- [仁泉的 K1 触点停靠坞](<../mod/K1触点停靠坞-by 仁泉/README.md>)和[佑米的打印头、CAN 外壳与免支撑摆臂](../mod/佑米/)均为个人方案，先核对板型、安装孔和坞位。
- [叶DM 的后置停靠坞][rear]包含外壳、对刀仪和[后置运动参数][logic]。完整 STEP 可能放大十倍。导入后先量已知尺寸，确认异常才缩到 10%。修复版 STL 另行核对。
- 与 K1 并行的方案：[温柔的海哥、杨桃的 K2 齿轮 + A1/H2 快拆热端](../mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/)包含工具头、停靠坞、CNC 与打印件、初版 BOM 和霜叶制作的拆解动画。BOM 数量和弹簧位置先按方案说明核对。
- [神秘 K2](../mod/神秘K2-不建议/) 尚未试打，作者不建议制作。
- 6.11 及更早版本（含 5.1、5.5）已是历史版本，使用 HGX 齿轮组。维护旧机器请查[旧版 CAD](../CAD/old/)、[历史 BOM 与原始表格](../BOM/old/)和[英文 5.5 BOM](../EN-translation/old/bom_v5.5.md)。

## 致谢与许可

原项目由 [cx330-TXY](https://github.com/cx330-TXY/CxChanger) 及上游贡献者开发，[霜叶（cuihuir）](https://github.com/cuihuir) 负责整合维护，[WheelsTheCat](https://github.com/WheelsTheCat/CxChanger) 提供初版英文文档、配置注释和 BOM。感谢火星的水整理 K1 和 BOM，仁泉、[叶DM](https://github.com/ers-ye/cxchanger)、佑米、温柔的海哥、杨桃、K2 分享者及制作图册、离线模型和参与测试的社区成员。

本仓库经作者同意整合相关方案。模型和设计版权归各自作者，代码和文档沿用上游 [GPL-3.0](../LICENSE)。

相关项目包括 [TapChanger](https://github.com/viesturz/tapchanger)、[StealthChanger](https://github.com/DraftShift/StealthChanger)、[MissChanger](https://github.com/VIN-y/MissChanger)、[INDX](https://github.com/cuihuir/INDX)、[Ronin](https://github.com/jaak0b/Ronin) 和 [LineuxHotswap](https://github.com/3dfiyMyLife/Lineux-Hotswap)。

[rc3]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md
[cxconfig]: https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/ELECTRICAL.md
[head]: ../CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP
[cnc]: ../Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/
[r2]: ../Base/三叉戟/三叉戟R2%20CNC件合集/
[bom]: ../BOM/热端换色零件BOM.md
[rear]: ../mod/后置换热端停靠坞-by%20叶DM/
[logic]: ../mod/后置换热端停靠坞-by%20叶DM/后置换热端停靠坞逻辑.txt
