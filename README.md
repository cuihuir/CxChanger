# CxChanger

多个热端共用一套挤出机构，换料时直接换热端。 [English](README-EN.md)

K1 与 K2 是目前最热门的两种换热端方案，分别适配不同系列的拓竹热端。每种方案一个目录，里面各有一个完整装配体、一份 BOM 和一套装配说明。

**[打开在线 3D 装配指南](https://cuihuir.github.io/CxChanger/)**

## K1 + X1/P1

[![K1 方案换头动画，放回橙色 T5，取走青色 T2](img/overview/cxchanger.webp)](K1-X1P1/README.md)

创想 K1 齿轮，配拓竹 X1 / P1 系列热端。

- **[方案目录](K1-X1P1/README.md)：** [装配体 STEP](K1-X1P1/装配体/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP) · [BOM](K1-X1P1/BOM.md) · [装配说明](K1-X1P1/Manual/装配说明.md) · [在线 3D 装配图](https://cuihuir.github.io/CxChanger/k1/)
- **八热端整机 Trident R2 300：** [复刻指南](https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md) · [整机包](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-full.zip)（RC3 预发布，整机待实测）
- **触点供电版，仁泉之子：** [原理与接线说明](<K1-X1P1/社区改件/K1触点停靠坞-by 仁泉/README.md>)

## K2 + A1/H2

[![K2 方案动画，先演示锁紧机构，再放回橙色 T0、取走蓝色 T1](img/overview/k2-a1.webp)](K2-A1H2/README.md)

创想 K2 齿轮，配拓竹 A1 / H2 系列快拆热端。

- **[方案目录](K2-A1H2/README.md)：** [装配体 STEP](K2-A1H2/装配体/新底板适配K2齿轮装备体.STEP) · [BOM](K2-A1H2/BOM.md) · [装配说明](K2-A1H2/Manual/装配说明.md) · [在线 3D 装配指南](https://cuihuir.github.io/CxChanger/k2/)（初版，未经实机验证）

## 更多

[Klipper 配置](klipper/) · [K1 社区改件](K1-X1P1/README.md#社区改件) · [打印样张](img/print-samples/) · [6.11 及更早的历史版本](archive/README.md) · [致谢](K1-X1P1/Manual/装配说明.md#致谢与许可)

基于 [cx330-TXY 的 CxChanger](https://github.com/cx330-TXY/CxChanger)，由[霜叶（cuihuir）](https://github.com/cuihuir) 维护。代码与文档采用 [GPL-3.0](LICENSE)，模型版权归各自作者。
