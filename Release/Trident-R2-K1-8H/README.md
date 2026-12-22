# CxChanger · Trident R2 300 · K1 八热端

![CX36 开架整机及八个前置有线停靠坞的 CAD 渲染](images/cover.jpg)

**v1.0.0-rc3 · 工程样机，待实机验证。** 一套 K1 挤出机构随 XY 龙门移动，八个热端各带自己的耗材、加热和测温线。换料时把整个热端挂回前梁，再取下一只。先打样两座相邻坞，验证后再批量加工。

[图文手册 HTML](BUILD.html)　·　[17 页 A4 装配手册 PDF](output/pdf/CX36-Build-Guide.pdf)　·　[下料表](lists/extrusions.csv)　·　[前柱和 Y 轨定位图](images/columns.jpg)

## 先看三维

[![滑车放回橙色 T5，取走青色 T2，随后 K1 打印头分解并重新组装](images/cx36-rc3.webp)](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4)

[下载有声动画（19 秒，1080p MP4）](https://github.com/cuihuir/CxChanger/releases/download/v1.0.0-rc3/CxChanger-CX36-K1.mp4) · [RC3 预发布与整机资料](https://github.com/cuihuir/CxChanger/releases/tag/v1.0.0-rc3)

动画演示 T5 → T2 换热端和 K1 打印头拆解。整机仍待实测。

- [Y 轴局部 STEP](CAD/CX36-Y380-at-dock.step.zip) 将龙门放在入坞位置 Y−22。可直接检查前柱、张紧器、横梁、两条导轨和右后微动。省略打印头、皮带及电机。
- [整机 STEP 压缩包](CAD/CX36-Trident-R2-300.step.zip) 可按组件编辑。解压约 309 MiB，单位 mm。模型处于空载状态，八头在坞，床下降 80 mm。
- [GLB](CAD/CX36-Trident-R2-300.glb) 可直接预览。解压[离线查看器](CAD/viewer.zip)，双击 `CX36-viewer.html`，选择该 GLB。点「Y 行程 · 380 mm」拖动龙门，查看两端余量。「机架和 Z 柱」显示前柱和梁端支座，「T0 分解」显示挂钩和风扇。
- [Voron R2 选件包](Voron-R2-selected.zip) 含本版采用的原厂 STL、300 床板 STEP 和图纸、原版 Octopus 参考配置及许可。[上游手册](https://github.com/VoronDesign/Voron-Trident/blob/7fcb3257a3063225934d9608f82037aa6587d844/Manual/Assembly_Manual_Trident.pdf) 配合本版改装图使用。

## 这台机器的边界

| 项目 | 本版选型 |
|---|---|
| 打印空间目标 | 300 × 300 × 250 mm，最终以实测安全范围为准 |
| 机框 | 460 × 460 × 500 mm，不含机脚、料架与外设。装料仓后 CAD 总高约 1,037 mm，另留开盖和走线空间 |
| 运动 | CoreXY，X 用 MGN12H 350，Y 用两条 MGN9H 380，三 Z 用 MGN9H 300 和 TR8×4 |
| 前置坞 | CX36 单联坞 ×8，中心距 36 mm，长 380 的 2020 横梁配一件滑车 A。1020 横梁选滑车 B，需重做尺寸核对 |
| 电控参考 | 两块非 Pro Octopus V1.1，八组独立加热与测温，一台 E 电机。试车宏默认锁定 |

**每侧一根前柱。** 前柱背面装 Z 导轨，内侧装 J01 张紧器座，两个座直接支承 F23 坞梁。Y 导轨装在原长 420 的承梁下，前端距梁端 5 mm。承梁比原厂位置高 20 mm，沿用已钻孔机架时需另开工具孔。坞前风扇板超出前柱外表面约 18.3 mm，前门需另留空间。

以打印区前沿为 Y0，停靠入口在 Y−22，后侧 Z 对刀点在 Y306.4。两点相距 328.4 mm。计入滑块端盖螺钉，入坞时前方余量约 3.17 mm，对刀时后方约 7.77 mm。先核对[安装图](images/columns.jpg)和[行程表](lists/y-travel.csv)，限位须按实机设定。

## 复刻顺序

1. 读[版本差异与来源](RELEASE-NOTES.md)，按[采购和下料表](BOM.md)选择材料。普通 Trident 300 套件需要换件。
2. 按[打印清单](PRINT-LIST.md)做冷态样件。对照[机械装配](ASSEMBLY.md)装机、穿带、定位和测量。
3. 按[电气与调试](ELECTRICAL.md)逐路核线，填写[八站实测表](lists/stations.csv)，再解锁低速换头。
4. 用[验收记录](VALIDATION.md)记录碰撞、挂接、温控和打印结果。当前没有整机实测数据，暂不适用于无人值守打印。

![八联停靠坞，从床侧朝前看](images/eight.jpg)

正对机器时，从左到右为 **T7 至 T0**。上图从床侧看，方向相反。此分支仅覆盖 Trident R2 300 的前置有线方案。
