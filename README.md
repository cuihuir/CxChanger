<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4" title="1080p MP4 · 19 s">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/v1.0.0-rc3/Release/Trident-R2-K1-8H/images/cx36-rc3.webp">
      <img src="img/overview/cxchanger.webp" width="100%" alt="CxChanger 动画 · 放回橙色 T5，取走青色 T2，随后拆解并重组 K1 打印头">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4">19 秒有声原片</a> ·
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-full.zip"><strong>RC3 整机包</strong></a> ·
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CX36-Build-Guide.pdf">装配手册</a> ·
  <a href="EN-translation/README-EN.md">English</a>
</p>

**CxChanger** 让多个热端共用一套挤出机构。每个热端带着自己的耗材、加热器和温度传感器停在前梁上。换料时，打印头靠 XY 运动把当前热端挂回停靠坞，再取走下一个已预热的热端。

## 两种并行方案

K1 和 K2 是目前热门的两种方案，**各自独立，没有新旧或升级关系**。按手头的热端和齿轮选择即可。

| 方案 | 挤出齿轮 | 热端 | 资料 |
| --- | --- | --- | --- |
| **K1 + X1/P1** | 创想 K1 | 拓竹 X1 / P1 系列 | [改装指南](Manual/Retrofit.md) · [打印头 STEP][head] · [BOM](BOM/热端换色零件BOM.md) |
| **K2 + A1/H2** | 创想 K2 | 拓竹 A1 / H2 系列快拆热端 | [方案说明、STEP 与 BOM](mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/) |

6.11 及更早版本已是历史版本，仅供维护旧机器，见[旧版资料](Manual/Retrofit.md#社区方案与旧版资料)。

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4" title="1080p MP4 · 28 s">
    <picture>
      <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/cuihuir/CxChanger/main/img/overview/k1-contact-mobile.webp">
      <img src="img/overview/k1-contact.webp" width="100%" alt="仁泉之子的 K1 五工位触点版，展示停靠坞和打印头两侧的铍铜弹片如何接触热端，随后是实机换头">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-K1-Contact.mp4">28 秒有声原片</a> ·
  <a href="mod/K1触点停靠坞-by%20仁泉/K1新版-热端-触点-停靠坞-模型.step"><strong>停靠坞与热端 STEP</strong></a> ·
  <a href="https://oshwhub.com/cxg01/project_cjhtauiq" title="小螃蟹换热端扩展板">扩展板</a>
</p>

**K1 触点版**由仁泉之子设计并实拍。五个停靠坞的中心距为 35 mm。热端归坞时，坞内的三片铍铜弹片压住热端侧面的触点。取出时，打印头上的另一组弹片接通热端。

<p align="center">
  <a href="mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4" title="1080p MP4 · 56 s">
    <img src="img/overview/k2-a1.webp" width="100%" alt="K2 齿轮与 A1 快拆热端动画，先演示锁紧机构如何松开球头，再放回 T0、取走 T1">
  </a>
</p>

<p align="center">
  <a href="mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2-A1-换头动画.mp4">56 秒无声原片</a> ·
  <a href="mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/K2+锁紧+陶瓷环装配体/新底板适配K2齿轮装备体.STEP"><strong>工具头 STEP</strong></a> ·
  <a href="mod/K2齿轮+A1快拆热端-by%20温柔的海哥、杨桃/">方案说明</a>
</p>

**K2 + A1/H2 方案**由温柔的海哥设计，杨桃提供 BOM 和 tz2.0 适配，霜叶制作拆解动画。入坞后横移 3.2 mm，坞上的圆柱销顶开摆臂，同时松开耗材和热端。动画按 STEP 几何制作，尚未实机验证。

## Trident R2 300 · 八热端整机

[![Trident R2 300 整机、CX36 八联前置停靠坞和 K1 打印头](img/overview/trident-k1.png)](https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md)

沿用 Voron Trident R2 300 的机框和热床位置，每侧一根前立柱。两条 Y 导轨加长到 380 mm，前梁布置八个中心距 36 mm 的停靠坞。目标打印空间为 **300 × 300 × 250 mm**。

> **[v1.0.0-rc3 预发布](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3) · 整机待实测。** 先试做相邻两座坞，冷态检查挂接、退让和走线，再加工其余六座。换头宏默认锁定。

| # | 整机复刻资料 |
| --- | --- |
| 01 | [复刻指南][guide] · [离线 3D][viewer] · [整机 STEP][step] · [Y 轴 STEP][axis] |
| 02 | [采购与下料][bom] · [采购 CSV][purchase] · [打印清单][print] |
| 03 | [机械装配][assembly] · [电气与调试][electrical] · [八站实测][stations] · [验收记录][check] |

解压整机包后打开 `START.html`，可离线查看图纸、清单和三维模型。

## K1 打印头 · 现有机器改装

[![K1 打印头爆炸图，左侧为可更换热端，中部为锁扣和挤出齿轮，右侧为电机、风机和 CAN 板](img/overview/k1-exploded.webp)](img/overview/k1-exploded.webp)

磁铁吸住热端，三组球面和销槽配合定位。入坞时，停靠坞上的销钉推开摆臂，释放耗材。滑车按坞梁截面二选一，**2020 配 A，1020 配 B**。RC3 选用 A。

[改装指南](Manual/Retrofit.md) · [打印头 STEP][head] · [CNC 件][cnc] · [通用 BOM](BOM/热端换色零件BOM.md) · [双语装配图册](Manual/K1_中英双语装配图册.pdf)

通用 Klipper 示例为四热端、30 mm 间距。复刻八热端整机请使用 [RC3 专用配置与实测流程][electrical]。目前 [Voron 2.4](Base/2.4/README.md) 仅提供部分配件清单。

## 社区作品

[![双色小船、小猫、柯基和五色换色塔](img/overview/samples.jpg)](img/print-samples/)

样张来自原项目和社区。RC3 整机测试进度见[验收记录][check]。 [查看全部样张](img/print-samples/)

[仁泉之子 · 触点停靠坞](mod/K1触点停靠坞-by%20仁泉/) · [叶DM · 后置停靠坞](mod/后置换热端停靠坞-by%20叶DM/) · [佑米 · CAN 外壳与摆臂](mod/佑米/) · [旧版资料](Manual/Retrofit.md#社区方案与旧版资料)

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
