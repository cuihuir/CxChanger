# Trident R2 300 · CX36 · v1.0.0-rc3

2026-12-22 · 380 mm Y 轨工程样机。目标打印空间为 300 × 300 × 250 mm。装配、热态换头和连续打印均待实测。本次只覆盖 Trident R2 300。

## 从 RC2 迁移

| 项目 | 本版处理 |
|---|---|
| 机框 | 恢复 460 × 460 × 500，每侧一根前角柱。取消短 Z 柱、连接板、附加电机梁和吊柱。上下框和 Y 纵梁回到 420，隔板、底板和两侧裙边用原厂 300 规格 |
| Y 轴 | 换两根 380 mm MGN9H，前端距梁端 5。Y 梁中心仍距顶面 120，比原厂高 20，原机改装需补角柱工具孔，后中柱用 350 |
| 张紧和回零 | 前柱内侧换装 J01 座、J02 U 形件及垫片组，J03 将右后微动前移 7。原厂前张紧器和原 Y 微动座不装 |
| 停靠 | F23 为 380 mm 的 2020 梁，两端由 J01 支承。K1 只装一件滑车 A。保留 36 节距，入口改为 Y−22，移出 14 后到 Y−8，接近点为 Y18。梁端定位尺寸按新站表重测 |
| 验证 | 查看器新增 Y 行程滑块。核对两端余量、皮带、八组挂接和后侧对刀后再标定限位。宏默认锁定，禁止照搬旧坐标 |

## 模型范围

整机分为 35 组，含 1,279 个对象。以[对象索引](lists/assembly-index.csv)的四位编号对照 STEP 和 GLB。VT 对应原厂来源，K 为打印头零件，R 为料仓零件。加工件按 J、K、D、F 系列核对。

建模省略部分紧固件、带齿及夹持折返、磁体胶层、托嘴垫、护罩和活动线管。电路板、风扇和加热垫有简化。螺纹和压配按实际硬件标注。J01、J02 为本版新件，先做冷态样件，确认轴承间隙和螺纹啮合后再加工。

## 资料与许可

- Voron Design 的 [Trident R2 资料树](https://github.com/VoronDesign/Voron-Trident/tree/7fcb3257a3063225934d9608f82037aa6587d844)、[VTr2 发布页](https://github.com/VoronDesign/Voron-Trident/releases/tag/VTr2)及[配置器](https://vorondesign.com/voron_trident)。选件包按固定树提取，保留原目录、GPL-3.0 许可与 SHA-256 清单。RC3 更改总装和物料用量。J03 基于原版 Y 限位座，保留后端固定孔。
- [CxChanger 源仓库](https://github.com/cuihuir/CxChanger/tree/2f481bd4c993d56184992e9c9d15d0fdce5b5cb7)整合自 [cx330-TXY](https://github.com/cx330-TXY/CxChanger)。K1 由火星的水等社区成员整理。采用仓库中的 K1 小螃蟹 CAN 总成、三叉戟 R2 CNC 合集内 K1 装配图、6.11 改坞和八位料盘支架。前张紧器参考 Kino 的三叉戟 R2 短张紧器和 U 形件，J02 的槽宽与螺纹已修改。各社区模型权利归原作者，公开再分发前核对各自授权。
- 参考叶 DM 的 [K1 发布页](https://github.com/ers-ye/cxchanger/releases/tag/11.20-k1-gear)和 [6.11 CAD](https://github.com/ers-ye/cxchanger/releases/tag/6.11-cad) 的资料组织。没有混入后置坞路径、机型和尺寸。
- [Klipper v0.13.0](https://github.com/Klipper3d/klipper/tree/v0.13.0) 用于宏验证。查看器使用 Three.js 0.170.0，MIT 声明随包提供。代码与文档沿用 [GPL-3.0](LICENSE)。
