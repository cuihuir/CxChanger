# K1 + X1/P1 方案

创想 K1 挤出齿轮，配拓竹 X1 / P1 系列热端。磁铁吸住热端，三组球面和销槽定位。入坞时，坞上的销钉推开摆臂，释放耗材。

[返回首页](../README.md) · [English manual](Manual/Assembly-EN.md) · 并行方案：[K2 + A1/H2](../K2-A1H2/README.md)

[![K1 打印头爆炸图](../img/overview/k1-exploded.webp)](https://cuihuir.github.io/CxChanger/k1/)

| 需要什么 | 位置 |
|---|---|
| **完整装配体** | [`装配体/`](装配体/)：[K1 打印头 STEP](装配体/k1挤出齿轮+锁扣测试打印头装配体（适配voron小螃蟹can版）.STEP)，适配小螃蟹 CAN 板 |
| **BOM** | [`BOM.md`](BOM.md)：按每台、每热端、每座坞计数 |
| **装配说明** | [`Manual/装配说明.md`](Manual/装配说明.md) · [English](Manual/Assembly-EN.md) · [双语图册 PDF](Manual/K1_中英双语装配图册.pdf) · [在线 3D 装配图](https://cuihuir.github.io/CxChanger/k1/) |
| CNC 件 | [`CNC/`](CNC/)：背板、顶部板各 1 件，滑车按坞梁二选一，2020 用 A，1020 用 B |
| 机型适配 | [`机型适配/`](机型适配/README.md)：三叉戟 R2 CNC 件、八位料盘支架、Voron 2.4 配件范围 |
| Klipper 配置 | [`klipper/`](../klipper/)：通用示例为四热端、30 mm 坞距 |

**八热端整机 Trident R2 300：** [复刻指南](https://github.com/cuihuir/CxChanger/blob/v1.0.0-rc3/Release/Trident-R2-K1-8H/README.md) · [整机包](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-Trident-R2-300-K1-8H-v1.0.0-rc3-full.zip)。RC3 预发布，整机待实测。

## 社区改件

均为作者个人方案，使用前先核对板型、安装孔和坞位。

| 改件 | 作者 | 内容 |
|---|---|---|
| [触点停靠坞](<社区改件/K1触点停靠坞-by 仁泉/README.md>) | 仁泉 | 热端不带加热和测温线束，靠触点供电和通信 |
| [后置停靠坞](<社区改件/后置换热端停靠坞-by 叶DM/>) | 叶DM | 外壳、对刀仪和后置运动参数 |
| [打印头、CAN 外壳与免支撑摆臂](社区改件/佑米/) | 佑米 | 自用版打印头装配体和摆臂 |

6.11 及更早版本已是历史版本，见 [`archive/`](../archive/README.md)。
