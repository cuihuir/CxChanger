# CxChanger

多个热端共用一套挤出机构的换热端方案。[English](EN-translation/README-EN.md)

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/v1.0.0-rc3/Release/Trident-R2-K1-8H/images/cx36-rc3.webp">
      <img src="img/overview/cxchanger.webp" width="100%" alt="CxChanger 动画 · 放回橙色 T5，取走青色 T2，随后拆解并重组 K1 打印头">
    </picture>
  </a>
</p>

每个热端带着自己的耗材、加热器和温度传感器停在坞上。换料时，打印头靠 XY 运动把当前热端挂回停靠坞，再取走下一个已预热的热端。

## 选择方案

K1 和 K2 是**两种并行方案，没有新旧或升级关系**，按手头的热端和齿轮选择。

| | K1 + X1/P1 | K2 + A1/H2 |
| --- | --- | --- |
| 挤出齿轮 | 创想 K1 | 创想 K2 |
| 热端 | 拓竹 X1 / P1 系列 | 拓竹 A1 / H2 系列快拆热端 |
| 现有资料 | 打印头、停靠坞、配置、BOM、八热端整机 | 工具头、停靠坞、初版 BOM |

### K1 + X1/P1

[![K1 打印头爆炸图，左侧为可更换热端，中部为锁扣和挤出齿轮，右侧为电机、风机和 CAN 板](img/overview/k1-exploded.webp)](Manual/Retrofit.md)

磁铁吸住热端，三组球面和销槽配合定位。入坞时，坞上的销钉推开摆臂，释放耗材。

**[改装指南](Manual/Retrofit.md)** · [打印头 STEP][head] · [CNC 件][cnc] · [BOM](BOM/热端换色零件BOM.md) · [双语装配图册](Manual/K1_中英双语装配图册.pdf)

### K2 + A1/H2

<p align="center">
  <a href="mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4">
    <picture>
      <img src="img/overview/k2-a1.webp" width="100%" alt="K2 齿轮与 A1 快拆热端动画，先演示锁紧机构如何松开球头，再放回 T0、取走 T1">
    </picture>
  </a>
</p>

磁铁吸住热端，锥销定位，球头锁紧。入坞后横移 3.2 mm，坞上的圆柱销顶开摆臂，同时松开耗材和热端。动画按 STEP 几何制作，尚未实机验证。

**[方案说明与 BOM](mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/)** · [工具头 STEP](mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2+锁紧+陶瓷环装配体/新底板适配K2齿轮装备体.STEP) · [56 秒完整动画](mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4)

## K1 八热端整机 · Trident R2 300

[![Trident R2 300 整机、CX36 八联前置停靠坞和 K1 打印头](img/overview/trident-k1.png)](https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md)

沿用 Voron Trident R2 300 的机框和热床位置，前梁布置八个中心距 36 mm 的停靠坞，目标打印空间 **300 × 300 × 250 mm**。

> **[v1.0.0-rc3 预发布](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3) · 整机待实测。** 先试做相邻两座坞，冷态检查挂接、退让和走线，再加工其余六座。换头宏默认锁定。

| # | 整机复刻资料 |
| --- | --- |
| 01 | [复刻指南][guide] · [离线 3D][viewer] · [整机 STEP][step] · [Y 轴 STEP][axis] |
| 02 | [采购与下料][bom] · [采购 CSV][purchase] · [打印清单][print] |
| 03 | [机械装配][assembly] · [电气与调试][electrical] · [八站实测][stations] · [验收记录][check] |

也可以下载[整机包](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-full.zip)，解压后打开 `START.html` 离线查看，或直接看[装配手册 PDF](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CX36-Build-Guide.pdf)。

## K1 触点版

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/main/img/overview/k1-contact-mobile.webp">
      <img src="img/overview/k1-contact.webp" width="100%" alt="仁泉之子的 K1 五工位触点版，展示停靠坞和打印头两侧的铍铜弹片如何接触热端，随后是实机换头">
    </picture>
  </a>
</p>

由仁泉之子设计并实拍，热端不带加热和测温线束。归坞时由坞内的铍铜弹片供电，取出后由打印头上的另一组弹片接通。

**[原理与接线说明](mod/K1触点停靠坞-by%20仁泉/)** · [停靠坞与热端 STEP](mod/K1触点停靠坞-by%20仁泉/K1新版-热端-触点-停靠坞-模型.step) · [扩展板](https://oshwhub.com/cxg01/project_cjhtauiq) · [28 秒原片](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4)

## 社区与旧版

[![双色小船、小猫、柯基和五色换色塔](img/overview/samples.jpg)](img/print-samples/)

- **打印样张：** [查看全部](img/print-samples/)，来自原项目和社区。
- **后置停靠坞：** [叶DM](mod/后置换热端停靠坞-by%20叶DM/)
- **CAN 外壳与摆臂：** [佑米](mod/佑米/)
- **Voron 2.4：** [部分配件清单](Base/2.4/README.md)
- **历史版本：** 6.11 及更早版本仅供维护旧机器，见[旧版资料](Manual/Retrofit.md#社区方案与旧版资料)。

---

基于 [cx330-TXY 的 CxChanger](https://github.com/cx330-TXY/CxChanger) 和 [Voron Trident](https://github.com/VoronDesign/Voron-Trident)，由 [cuihuir](https://github.com/cuihuir) 整合维护。感谢火星的水整理 K1 方案与 BOM，WheelsTheCat 提供英文翻译，以及所有[社区贡献者](Manual/Retrofit.md#致谢与许可)。代码与文档沿用 [GPL-3.0](LICENSE)，模型版权归各自作者。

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
[head]: CAD/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP
[cnc]: Base/三叉戟/k1挤出机cnc零件（适配三叉戟，嘉立创可过）/
