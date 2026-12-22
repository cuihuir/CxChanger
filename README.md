# CxChanger 整合版

[English](./EN-translation/README-EN.md)

**CxChanger** 是一套面向 FDM 多材料打印的机械换热端方案。一个随龙门移动的挤出机构取放多只热端，每只热端保留自己的耗材、加热和测温线。仓库提供整机装配、加工图、打印件、采购清单和调试配置。

## Trident R2 300 · K1 八热端整机

[![滑车放回橙色 T5，取走青色 T2，随后 K1 打印头分解并重新组装](Release/Trident-R2-K1-8H/images/cx36-rc3.webp)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4)

[下载有声动画（19 秒，1080p MP4）](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4) · [RC3 预发布与整机资料](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3)

动画演示 T5 → T2 换热端和 K1 打印头拆解。整机仍待实测。

[从 RC3 复刻指南开始](Release/Trident-R2-K1-8H/README.md) · [装配手册 PDF](Release/Trident-R2-K1-8H/output/pdf/CX36-Build-Guide.pdf) · [Y 轴局部 STEP](Release/Trident-R2-K1-8H/CAD/CX36-Y380-at-dock.step.zip) · [整机 STEP](Release/Trident-R2-K1-8H/CAD/CX36-Trident-R2-300.step.zip) · [采购表](Release/Trident-R2-K1-8H/lists/purchase.csv) · [验收记录](Release/Trident-R2-K1-8H/VALIDATION.md)

![Trident R2 300 八热端整机和前置停靠坞](Release/Trident-R2-K1-8H/images/cover.jpg)

目标打印空间为 300 × 300 × 250 mm。沿用 460 × 460 × 500 mm 机框，每侧一根前立柱，Y 轴用两条 380 mm 的 MGN9H 导轨。Y 承梁相对原厂上移 20 mm，后中柱长 350 mm。八座有线坞装在 380 mm 长的 2020 横梁上，整机使用一件滑车 A。1020 横梁选滑车 B。当前处于工程样机阶段，待实机验证。先试装相邻两坞，再批量加工。本机型的尺寸、用量与试车宏以发布目录为准。

> 本仓库 fork 自 [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger)（原版 CxChanger 作者：[cx330-TXY](https://github.com/cx330-TXY)），当前由 [cuihuir](https://github.com/cuihuir/CxChanger) 维护；在原版基础上整合了群内伙伴分享的多个改进方案、模型和资料，方便大家选型与使用。整合已征得各位作者同意，各方案版权归原作者所有，详见文末[致谢](#致谢与许可)。

<img src="img/manual/01-toolhead-exploded.png" alt="K1 打印头总成爆炸图" width="860">

<p align="center"><sub>K1 / Voron 打印头总成爆炸图（图源：<a href="Manual/K1_中英双语装配图册.pdf">K1 中英双语装配图册</a>）</sub></p>

---

## 当前推荐方案：K1 挤出机（最新版）

版本发展路线：**5.1 → 5.5 → 6.11 → K1**。6.11 及更早版本均已过时，仅保留作历史参考；K1 之前的版本（5.1 / 5.5 / 6.11）均只使用 HGX 挤出机齿轮组，K1 使用 **1 个创想 K1 齿轮（黑色挤出轮）+ HGX 齿轮组**。目前这版 K1 方案主要由群内「火星的水」整理。

| 项目 | 说明 | 文件 |
| --- | --- | --- |
| 挤出机齿轮组 | 1 个创想 K1 齿轮（黑色挤出轮，左侧齿轮）+ HGX 挤出机齿轮组 | `BOM/热端换色零件BOM.md` →「1.1 K1 挤出机 CNC 件与核心件」 |
| 齿轮固定 | U 型轴承（内 3 外 10 厚 4，槽宽 2.0×0.5 mm）作为右侧被动轮 | 同上 |
| K1 打印头装配体 | K1 挤出齿轮 + 锁扣测试打印头（适配 Voron 小螃蟹 CAN 版） | [`CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP`](CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP) |
| K1 挤出机 CNC 件 | 适配三叉戟，嘉立创可过：顶部磁铁固定板、滑车 A（2020）或 B（1020）、K1 背板 | [`Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/`](Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/) |
| 料盘支架 | 8 位料盘支架更新 | [`CAD/8位料盘支架更新.stp`](CAD/8位料盘支架更新.stp) |

<img src="img/manual/04-compound-gear.png" alt="双联齿轮与挤出轴" width="720">

<p align="center"><sub>双联齿轮与挤出轴爆炸图（图源：装配图册第 4 页）</sub></p>

### 旧版文件（6.11 及更早，已过时，仅供追溯）

- 6.11 打印头修正：[`CAD/old/打印头6.11修正.STEP`](CAD/old/打印头6.11修正.STEP)
- 6.11 热端停靠坞改：[`CAD/old/热端停靠坞6.11改.STEP`](CAD/old/热端停靠坞6.11改.STEP)
- 5.1 单件拼版（背板、盖板 PB1、摆臂 PB2）：[`CAD/old/拼版（5.5和5.1版本）/`](CAD/old/拼版（5.5和5.1版本）/)
- 5.5 版本 BOM：[`BOM/old/5.5版本BOM.md`](BOM/old/5.5版本BOM.md)

## 方案与文件总览

| 方案 / 内容 | 作者 / 来源 | 状态 | 位置 |
| --- | --- | --- | --- |
| 原版 CxChanger 固件配置与说明（fork 自 [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger)） | 原版作者 [cx330-TXY](https://github.com/cx330-TXY) | 基础 | `klipper/`、`EN-translation/` |
| K1 挤出机（1 个 K1 齿轮 + HGX 齿轮组）+ K1 打印头 / CNC 件 | 群内「火星的水」整理；BOM 由火星的水编辑 | 当前推荐 | `CAD/`、[`Base/三叉戟/`](Base/三叉戟/)、`BOM/` |
| 6.11 及更早版本（5.1 / 5.5 / 6.11，仅 HGX 齿轮组） | 原版及群内分享 | 已过时，仅供参考 | `CAD/old/`、`BOM/old/`、`EN-translation/old/` |
| Trident R2 · K1 八热端（目标 300×300×250） | 整机装配、STL、CNC、BOM 与调试 | RC3，待实机验证 | [`Release/Trident-R2-K1-8H/`](Release/Trident-R2-K1-8H/) |
| 三叉戟 R2 CNC 件合集（张紧器、AB 电机座、X 轴、Z 电机座、3Z 热床连接件、K1 工具头、CAN/风道支架） | 群内分享（嘉立创可打） | 可用 | [`Base/三叉戟/三叉戟R2 CNC件合集/`](Base/三叉戟/三叉戟R2%20CNC件合集/) |
| Voron 2.4 专用零件 / 停靠坞 | BOM 分表（仓库暂无 2.4 专用 CAD） | 参考 | `BOM/`、[`Base/2.4/`](Base/2.4/) |
| K1 触点停靠坞 | 仁泉 | 作者分享 | [`mod/K1触点停靠坞-by 仁泉/`](mod/K1触点停靠坞-by%20仁泉/) |
| 后置换热端停靠坞（含 Fly SHT36 v3 Eddy 包裹外壳适配、运动逻辑参数、小螃蟹对刀仪） | 叶DM（[ers-ye/cxchanger](https://github.com/ers-ye/cxchanger)） | 作者自用分享 | [`mod/后置换热端停靠坞-by 叶DM/`](mod/后置换热端停靠坞-by%20叶DM/) |
| K1 挤出齿轮 + 锁扣测试打印头 + 小螃蟹 CAN 外壳（适配 Voron）；三叉戟 K1 摆臂无支撑打印版 | 佑米 | 作者自用分享 | [`mod/佑米/`](mod/佑米/) |
| 神秘 K2 挤出轮 + CNC 加固板 + 方形磁铁版本 | 群友分享 | ⚠️ 未打印，作者不建议尝试，仅供研究 | [`mod/神秘K2-不建议/`](mod/神秘K2-不建议/) |
| K1 中英双语装配图册 / 离线 3D 装配图 | 群友整理制作（仅供参考，不一定完全准确，后续可修订） | 可用 | `Manual/` |
| 多色打印样张 | 原仓库及群内分享 | 参考 | `img/print-samples/` |

## 目录结构

```text
.
├── README.md                     # 本文件（中文）
├── EN-translation/               # 英文 README、英文 Klipper 配置；old/ 为历史英文 BOM（5.5）
├── Base/                         # 按打印机机型整理的适配文件（每机型一个子目录，后续可扩展）
│   ├── 2.4/                      # Voron 2.4：暂无专用 CAD，仅有 BOM 配件表（见该目录 README）
│   └── 三叉戟/                    # Voron 三叉戟：K1 挤出机 CNC 零件（适配三叉戟）、三叉戟 R2 CNC 件合集
├── CAD/                          # 本项目核心 CAD（与机型无关，当前版本）
│   ├── k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP
│   ├── 8位料盘支架更新.stp
│   └── old/                      # 历史版本 CAD：6.11 打印头/停靠坞、5.1 单件拼版（已过时）
│       └── 拼版（5.5和5.1版本）/   # 旧版 5.1 单件 STEP（背板、盖板 PB1、摆臂 PB2）
├── STL/                          # 按发布版索引直接打印件
├── BOM/                          # BOM 主文档（Markdown）
│   ├── 热端换色零件BOM.md         # 当前维护的 BOM（直接修改此文件）
│   └── old/                      # 历史 BOM：5.5 版本、原始 Excel 归档
├── Manual/                       # K1 中英双语装配图册（PDF，11 页）与离线 3D 装配图（HTML）
├── klipper/                      # Klipper 配置：printer.cfg / toolchange.cfg / calibration.cfg
├── mod/                          # 群内伙伴的改进方案
│   ├── K1触点停靠坞-by 仁泉/
│   ├── 后置换热端停靠坞-by 叶DM/
│   ├── 佑米/
│   └── 神秘K2-不建议/
├── img/
│   ├── manual/                   # 从装配图册导出的爆炸图 / 分图 / 零件表
│   ├── print-samples/            # 多色打印样张（已按日期重命名并压缩）
│   └── diagrams/                 # 停靠坞坐标示意图
└── tools/
    └── old/
        └── bom_to_md.py          # 已归档：旧版 Excel → Markdown BOM 同步脚本
```

> 原 `拼版（5.5和5.1版本）/` 中的三叉戟 R2 CNC 件已整理到 `Base/三叉戟/`；当前版本文件保留在各目录根下，历史版本统一放进同级 `old/` 目录。最新 K1 挤出机 CNC 零件位于 `Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/`。目录约定见 [`Base/README.md`](Base/README.md) 与 [`STL/README.md`](STL/README.md)。

## BOM

BOM 以 Markdown 为主文档，直接编辑维护；群友提供的原始 Excel 与旧版 BOM 统一归档在各目录的 `old/` 下，仅作参考：

| BOM | 主文档（Markdown） | 归档（Excel / 旧版） |
| --- | --- | --- |
| 热端换色零件 BOM（12 月 15 日更新版，最新） | [`BOM/热端换色零件BOM.md`](BOM/热端换色零件BOM.md) | [`BOM/old/热端换色零件BOM（12月15日更新版）.xlsx`](BOM/old/热端换色零件BOM（12月15日更新版）.xlsx) |
| 5.5 版本 BOM（旧版参考） | [`BOM/old/5.5版本BOM.md`](BOM/old/5.5版本BOM.md) | [`BOM/old/5.5版本BOM.xlsx`](BOM/old/5.5版本BOM.xlsx) |
| 5.5 BOM（英文，旧版参考） | [`EN-translation/old/bom_v5.5.md`](EN-translation/old/bom_v5.5.md) | [`EN-translation/old/bom_v5.5.xlsx`](EN-translation/old/bom_v5.5.xlsx) |

最新 BOM 按用途分为 **打印机挤出配件** 和 **换热端套件配件** 两大部分，并附机型专用配件（三叉戟 300 R1 / R2 张紧器、300 增高件、三叉戟 R2 CNC 件合集、2.4 卧龙专配零件与 2.4 版本停靠坞）、对刀与校准配件、购买链接与更新记录；数量按「每台 / 每热端 / 每停靠坞」标注。BOM 中涉及 CAD 文件的条目已直接链接到对应 STEP/拼版/CNC 文件（K1 为当前版本，6.11/5.1 为 `CAD/old/` 中的旧版）；2.4 目前仅在 BOM 中列出配件，专属 CAD 说明见 [`Base/2.4/README.md`](Base/2.4/README.md)。

装配图册第 11 页也提供了整套打印头的零件索引与单套用量（图册由群友整理，仅供参考，可能有误）：

<img src="img/manual/11-parts-list.png" alt="零件索引与单套用量" width="760">

## 打印效果样张

多色打印样张（原 `img/` 照片已按日期重命名并压缩，完整尺寸可查看原图）：

<table>
  <tr>
    <td align="center"><img src="img/print-samples/2026-03-07-benchy.jpg" width="240"><br><sub>3DBenchy（黑白双色）</sub></td>
    <td align="center"><img src="img/print-samples/2026-03-07-cat-bw.jpg" width="240"><br><sub>黑白小猫</sub></td>
    <td align="center"><img src="img/print-samples/2026-03-07-yx-cube.jpg" width="240"><br><sub>YX 测试方块</sub></td>
    <td align="center"><img src="img/print-samples/2026-04-04-duck.jpg" width="240"><br><sub>棕白小鸭</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="img/print-samples/2026-04-04-corgi.jpg" width="240"><br><sub>棕白柯基</sub></td>
    <td align="center"><img src="img/print-samples/2026-03-15-tower-bw.jpg" width="240"><br><sub>黑白换色塔</sub></td>
    <td align="center"><img src="img/print-samples/2026-03-26-tower-5color.jpg" width="240"><br><sub>五色换色塔</sub></td>
    <td align="center"></td>
  </tr>
</table>

---

## 核心特性

- **自动预热**：开启 OrcaSlicer 中的 Ooze 预防功能，会根据自己设定的预热时间提前在切换材料前插入预热命令，切换时释放旧热端并切换到待机温度然后抓取已经预热好的热端，若下一次切换的时间短于加热时间则保持温度不降温。
- **欠驱动切换机构**：采用欠驱动设计不需要额外增加主动元件，利用打印头自身的 XY 轴运动与停靠坞机械交互来实现热端切换和耗材丝夹紧松开。
- **磁吸麦克斯韦定位耦合机构**：热端模块锁定采用 N52 磁铁磁吸配合[麦克斯韦耦合](https://en.wikipedia.org/wiki/Kinematic_coupling)定位机构，打印头端有定位销组成的三个槽口，热端模块端有圆头销头部组成的球头。磁吸配合时实现对热端模块空间六自由度的限位，不存在过定位所以即使有加工装配误差以及磨损变形热端模块都能自适应消隙精确定位。
- **自动喷嘴偏移量校准**：采用校准器校准每个头 XYZ 轴相对 T0 的偏移量，可以使用如[小球微动接触式喷嘴偏移量校准](https://github.com/Noisyfox/FoxChanger/tree/main/NozzleProbe)或者[无接触涡流喷嘴偏移量校准](https://oshwhub.com/cxg01/project_lbabffjk)，接触式需要清理干净喷嘴才能获得正确喷嘴偏移量，无接触可以不清理喷嘴。不需要每次打印前都校准，通常在刚装配好或者出现撞头等情况需要校准。

<img src="img/manual/07-magnets-pins.png" alt="磁铁与定位销" width="720">

<p align="center"><sub>麦克斯韦耦合定位所需的磁铁与定位销（图源：装配图册第 7 页）</sub></p>

## 通用硬件与软件需求

Trident R2 300 请直接使用 [RC3 电气与试车说明](Release/Trident-R2-K1-8H/ELECTRICAL.md)。该版采用双主板、手动喷嘴偏移标定和每坞一只风扇。下文的通用零件、坐标和配置适用于其他改装组合。

### 硬件

- **打印机**：原理上支持打印头具有 XY 移动能力的机型（如 Voron 2.4、Voron 三叉戟、大鱼 TT 等）。其他机型需按各自机框、坞梁和可用行程做适配。最新 K1 挤出机 CNC 零件、三叉戟 R2 CNC 件合集、K1 工具头、X 轴、Z 电机座等已整理在 `Base/三叉戟/`；2.4 目前仅有 BOM 配件分表，详见 `Base/2.4/README.md`。
- **主板**：由于采用有线加热，每个热端模块具有一个加热片和热敏，可利用主板空余接口来扩展少量热端模块；若需要扩展更多热端模块需要制作[扩展板](https://oshwhub.com/rayzark/project_qxihkkhj)来增加主板的加热棒接口和热敏接口。

### 软件

- **固件**：整体热端切换通过 Klipper 宏命令实现；若需使用喷嘴偏移量校准则需要下载 [toolchange](https://github.com/viesturz/klipper-toolchanger) 插件，配合自动校准宏来实现。
- **切片软件**：采用 OrcaSlicer，其他切片软件可自行探索。

## 组成概览

### 组成部分

- **打印头**：除热端以外的其他部分
- **热端模块**：包含热端，接有铁氟龙管和加热片和热敏的线
- **停靠坞**：用于存放停靠的热端，可以堵住停靠热端的嘴防止漏料，以及有散热风扇给停靠的热端进行散热（无封箱的采用侧面离心风扇对所有热端进行散热、有封箱的采用每个停靠坞一个轴流风扇）

<img src="img/manual/08-hotend-mount.png" alt="热端固定件" width="720">

<p align="center"><sub>热端固定件（图源：装配图册第 8 页）</sub></p>

### 零件（打印版摘要）

> 完整规格与数量以 [BOM](BOM/热端换色零件BOM.md) 为准，[装配图册](Manual/K1_中英双语装配图册.pdf) 供装配参考（由群友整理，不一定完全准确，后续可修订）。

- 1.5×5（直径×长）圆柱销：用于构成麦克斯韦耦合定位的槽（×6）
- 3×4 / 3×6（直径×长）圆头销：用于构成麦克斯韦耦合定位的球（一个热端 3 个；新版可用 3.5 钢球二选一）
- 5×20（直径×长）内螺纹圆头销：装配于停靠坞上用于撑开挤出机摆臂（一个停靠坞 1 个）
- 6×4（直径×厚）N52 磁铁：用于吸附热端模块到打印头上和停靠坞上（一个热端 3 个，一个停靠坞 1 个，打印头 3 个）；另有背板用 6×6 磁铁
- M3×6 沉头螺丝、M3×25 螺丝、M3×8 螺丝、M3×10 螺丝、M3×12 螺丝、M3×14 螺丝、M3×20 螺丝
- M2.5×16 螺丝、M2×8 螺丝、M3×4×4 热熔螺母
- **HGX 挤出机齿轮组**（新版 K1 方案：HGX 出轮 + 1 个创想 K1 齿轮 + U 型轴承）
- 4020 涡轮风扇、2510 轴流风扇、欧姆龙微动开关
- 10×2（宽×厚）自粘耐热硅胶条

**CNC 版**：最新 K1 挤出机 CNC 零件见 `Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/`；旧版 6.11/5.1 文件保留在 `CAD/old/`（其中 5.1 单件在 `CAD/old/拼版（5.5和5.1版本）/`）。详见 [BOM](BOM/热端换色零件BOM.md)。

## 安装与配置指南

### 装配图册

- [`Manual/K1_中英双语装配图册.pdf`](Manual/K1_中英双语装配图册.pdf)：11 页，含打印头总成爆炸图、A–I 分图、装配核对要点和完整零件表（中英双语）。
- [`Manual/K1_离线装配图.html`](Manual/K1_离线装配图.html)：离线可交互 3D 装配图，请用 Chrome 或 Safari 打开。

> 说明：装配图册与离线 3D 装配图由群友整理制作，内容不一定完全准确，后续可能根据反馈修订；如发现错误欢迎指出，以 BOM 和实际模型为准。

### printer.cfg

Printer.cfg 主体可以沿用自己以前的，参考我的 printer.cfg 里的格式和下面的提示修改，也可以直接用我的然后改成自己主板的引脚（英文版见 `EN-translation/klipper/`）。

1. 引用 `toolchange.cfg` 和 `calibration.cfg`。
2. 仿照 extruder1 格式定义增加的热端，加热棒热敏引脚按自己主板接线来，共用 E0 的挤出机，其他的为虚拟挤出机。
3. probe 采用固定微动，开始打印时热端全部停放于停靠坞中用耐高温硅胶垫堵嘴，加热到目标温度才拿出来解决初始漏料问题，不需要擦嘴；调平时未抓取热端，此时微动为打印头最低点。还未支持其他调平方式，建议直接参考我的 probe 相关配置包括网床和调平的配置（主要是增加了调平前释放抓取的热端）。
4. 添加停靠坞散热风扇配置，停靠坞散热风扇和喉管冷却风扇关联的挤出机里添加所有挤出机。
5. 修改打印开始 G-code，实现打印前自动给要使用的热端进行挤出划线。
6. 修改打印结束 G-code，添加 `UNTOOL` 命令保证打印完自动卸载热端，让下次打印时不用自己手动取下热端；增加关闭所有热端加热命令。

### toolchange.cfg

1. 添加 `toolchange.cfg`。添加成功后仪表盘界面会出现 T0、T1、T2 以及 `UNTOOL` 命令（没调坐标先别点，会直接撞）。点击 T0 是抓取 T0，抓取 T0 后再点击 T1 坐标会自动卸载 T0 然后抓取 T1，点击 `UNTOOL` 是卸载当前热端。
2. 固定停靠坞以及调整停靠坞坐标：手动把热端装到打印头上，把打印头拖动到 X 轴最右边，再往前拖动，然后把第一个停靠坞固定在能刚好让热端锁定螺丝穿过停靠坞大孔的位置（这个位置即为第一个停靠坞的坐标），然后取下热端，点击全部归位，再把热端装到打印头上，慢慢移动打印头到刚才找到的停靠坞位置让锁定螺丝穿过停靠坞大孔，记下此时的坐标将其填入 toolchange 里 T0 的停靠坞位置。一个停靠坞占 30 mm 宽度，其他停靠坞坐标用等差数列得到，如有误差可自己微调每一个停靠坞的坐标。

   <img src="img/diagrams/dock-coordinates.png" alt="停靠坞坐标与移动距离示意" width="760">

   <sub>图中英文标注：Travel Distance = 移动距离；Safe Distance = 安全距离；Lateral Movement Distance = 横向移动距离；Docking Thickness = 停靠坞厚度；Docking Coordinates = 停靠坞坐标。</sub>

3. 正确设置坐标后，注释正常速度，解除测试速度注释，用慢速进行切换测试（方便看到没对齐直接点急停）。
4. 测试速度切换正常后，注释测试速度，解除正常速度注释（可以根据自己机器情况自己测试出更为合适的速度）。

### calibration.cfg

1. 下载 [toolchange](https://github.com/viesturz/klipper-toolchanger) 插件。
2. 添加 `calibration.cfg`。
3. 归位 XYZ，调平完成后，固定好校准器，点击 T0 抓取第一个热端，移动至喷嘴尖端刚好位于校准器中心正上方距离 1 mm 左右，记下这个时候的坐标，填入 calibration.cfg 里校准器坐标处，然后还需要在里面自己定义一个停靠坞范围外的安全位置，防止校准的时候撞到停靠坞里的其他热端。
4. 坐标设置好后输入 `CALIBRATE_TOOL TOOL=_` 可以校准指定热端（需要先校准 T0），输入 `CALIBRATE_ALL_TOOLS` 可以校准全部（需要设定好有哪些热端），校准完成会自动存储偏移量。

### orcaslicer

1. 修改打印机 G-code 里起始和耗材丝更换 G-code、设置更多挤出机（根据自己热端数填写）、设置各挤出机切换耗材时回抽量（我设置的长度 2 mm）。

- 打印起始 G-code（根据自己的热端数修改）：

```Gcode
PRINT_START BED=[first_layer_bed_temperature] INITIAL_TOOL=[initial_tool] T0_TEMP={nozzle_temperature_initial_layer[0]} T0_USED={is_extruder_used[0]} T1_TEMP={nozzle_temperature_initial_layer[1]} T1_USED={is_extruder_used[1]} T2_TEMP={nozzle_temperature_initial_layer[2]} T2_USED={is_extruder_used[2]} T3_TEMP={nozzle_temperature_initial_layer[3]} T3_USED={is_extruder_used[3]} T4_TEMP={nozzle_temperature_initial_layer[4]} T4_USED={is_extruder_used[4]}
```

- 耗材更换 G-code：

```Gcode
M104 S{nozzle_temperature[next_extruder]} T{next_extruder}
T{next_extruder}
```

2. 工艺栏里开启擦拭塔（如果料和参数调得好，且模型不涉及快速微小挤出，可以把模型拖到停靠坞旁边关掉擦料塔尝试无擦料塔打印）和 Ooze 自动预热（我设置的软化温度负 180，预热时间 35 s，根据自己热端加热速度修改）。

## 注意事项

- 打印件采用 ABS 打印，4 层墙，60% 填充。
- 挤出机弹簧需要拧得比常规挤出机更紧（因为为了压缩空间，力臂长度有限，相同预紧力下挤出机夹紧力不如正常挤出机）。
- 为了减少热量传导效率，用到的 TZ2.0 热端需要去掉固定加热块的两个螺丝，仅靠侧面顶丝固定。
- 磁铁安装严格按图来（有的是压到底，有的是与某一面共面），装配正确应该是只有热端组件端的圆头销与背板端的圆柱销槽接触，磁铁之间有一点间隙，才能实现麦克斯韦耦合定位的自动消隙功能。可以自己晃动热端感觉有没有虚位，有虚位需要检查安装是否正确。当出现打印着精度变差的情况，需检查定位装配，容易出现磁铁没粘牢滑出与另一端的磁铁接触造成麦克斯韦耦合失效。
- 热端组件上用来挂在停靠坞孔里的挂钩螺丝用 12.9 级的杯头螺丝方便磁吸到停靠坞内，304 材质螺丝无法正常吸附。
- `mod/` 下的方案均为作者个人分享，部分标注为自用或未验证：
  - 叶DM 的「后置换热端完整全套」导出 STEP 在 Fusion 中单位异常，切片/导入时需 **100% 缩放到 10%**；另附「修复版本」STL 和分体 STL/STEP。运动逻辑参数见同目录 `后置换热端停靠坞逻辑.txt`。
  - 神秘 K2 版本**未打印，作者不建议尝试**，仅供参考，不要照着打。
  - 仁泉的 K1 触点停靠坞、佑米的打印头/摆臂均为作者分享的个人方案，使用前请先核对与自己的打印头、CAN 板和停靠坞版本是否匹配。

## 相关方案

- 整头换（Prusa XL 系）
  - [Voron TapChanger](https://github.com/viesturz/tapchanger)
  - [StealthChanger](https://github.com/DraftShift/StealthChanger)（基于 TapChanger，最火）
  - [MissChanger](https://github.com/VIN-y/MissChanger)（Voron SB 换头）
- 换热端（Prusa Core INDX 系）
  - [Bondtech AB 推出的 INDX](https://github.com/cuihuir/INDX)
  - [CxChanger](https://github.com/cx330-TXY/CxChanger)（cx330 换头）
  - [Ronin](https://github.com/jaak0b/Ronin)（cx330 改）
  - [LineuxHotswap](https://github.com/3dfiyMyLife/Lineux-Hotswap)（纯打印件换热端）

## 致谢与许可

- 本仓库 fork 自 [cx330-TXY/CxChanger](https://github.com/cx330-TXY/CxChanger)；原版 CxChanger 作者为 [cx330-TXY](https://github.com/cx330-TXY) 及上游贡献者。
- 当前仓库维护与群内方案整合：[cuihuir](https://github.com/cuihuir/CxChanger)。
- 英文翻译（README、Klipper 配置注释、BOM、文件名）：[WheelsTheCat](https://github.com/WheelsTheCat/CxChanger)。
- 群内方案与资料分享：火星的水（当前 K1 版本整理、BOM 编辑与上传）、群友（K1 中英双语装配图册与离线 3D 装配图整理制作）、仁泉（K1 触点停靠坞）、叶DM（后置换热端停靠坞，项目：[ers-ye/cxchanger](https://github.com/ers-ye/cxchanger)）、佑米（K1 挤出齿轮/摆臂/小螃蟹 CAN 外壳）、神秘 K2 方案分享者，以及群内参与讨论和验证的各位伙伴。
- 本仓库仅做整理整合，各模型与方案版权归原作者所有；整合已征得作者同意。代码与文档沿用上游 [GPL-3.0](./LICENSE) 许可。
