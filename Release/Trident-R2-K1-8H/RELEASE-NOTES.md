# Release Notes · Trident R2 K1 · 8 热端

## v1.0.0-rc1 · 2026-12-22

**状态：候选发布（RC）。** 文档、BOM 和 Klipper 配置已整理；STL 导出和实机验收尚未完成。

### 包含

- 方案说明与核心参数：[README.md](README.md)
- 8 热端 BOM、9 热端差异、待核对项：[BOM.md](BOM.md)
- 打印件清单与打印参数：[PRINT-LIST.md](PRINT-LIST.md)
- 装配、接线、校准、切片流程：[ASSEMBLY.md](ASSEMBLY.md)
- 验收测试表：[VALIDATION.md](VALIDATION.md)
- 8 热端换刀配置：[`klipper/toolchange-8H.cfg`](klipper/toolchange-8H.cfg)
- 300 机型限位与 9 路挤出机模板：[`klipper/printer-8H-snippets.cfg`](klipper/printer-8H-snippets.cfg)

### 关键设计

- Trident R2 300 × 300 × 300，8 热端（T0–T7），可扩 9（T8）。
- 停靠坞在前侧 Y < 0 区域，30 mm 间距，T0 = 270，打印范围不减少。
- Y 软限位放宽到 -40。
- 换刀前热床下移 10 mm，换刀后恢复，避免中途换刀撞模型。
- 8 热端扩展板 + 主板 E0 = 9 路加热/测温。

### 未包含 / 已知问题

| 问题 | 影响 | 计划 |
| --- | --- | --- |
| 打印件 STL 未导出 | 不能直接打印 | 从总装 STEP 导出后放入 `STL/K1/` |
| 实机未验证 | 不能称为稳定版 | 按 [VALIDATION.md](VALIDATION.md) 测试 |
| K1 背板「适配三叉戟未验证」 | 可能干涉 | 干行程测试后记录 |
| 坞位 CNC 件数未确认 | 采购数量可能错 | 拼版图/实物核对 |
| 部分 K1 CNC STEP 有几何修复警告 | 导入 CAD 会提示边/面间隙；CNC 加工一般不受影响，导出 STL 前需修面 | SolidWorks/SolidCraft 修复后导出 |
| 主 BOM 缺若干总装件 | 采购漏件 | 见 [BOM.md](BOM.md) H 节 |
| 同时加热路数无上限 | 电源过载风险 | 实测后写入配置 |
| T8 第 9 路扩展 | 依赖扩展板实际路数 | 按实际板子核对 |

### 升级到正式版的条件

1. STL 全部导出并验证尺寸。
2. VALIDATION 的 A–F 全部通过。
3. 坞位坐标、BOM 数量、扩展板路数三项定稿。
4. 打 tag `v1.0.0` 并附测试记录。

### 变更记录

| 日期 | 变更 |
| --- | --- |
| 2026-12-22 | 建立 rc1：方案、BOM、打印清单、装配、验收、8 热端配置 |

### 许可与致谢

GPL-3.0。整理自 CxChanger 社区资料：原版作者 cx330-TXY，维护 cuihuir，K1 版本由火星的水整理，装配图册由群友制作，各模型版权归原作者。
