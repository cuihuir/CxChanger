# 在线 3D 装配指南

网站：<https://cuihuir.github.io/CxChanger/>，由 GitHub Pages 从 `main` 分支的 `docs/` 发布。

| 位置 | 内容 |
|---|---|
| `docs/index.html` | 网站首页 |
| `docs/k1/` | K1 3D 装配图 |
| `docs/k2/index.html` | K2 装配指南，由本目录构建，也可单独下载离线使用 |
| `web/src/text.json` | K2 步骤文字，中英文各一份。提示类型：`m` 由模型推导，`q` 待确认，`a` 作者说明 |
| `web/src/parts.json` | 零件中英文名和 BOM 序号 |
| `web/src/data.json` | 网格、装配顺序、BOM 和联动数据 |
| `web/docs.mjs` | 生成 `K2-A1H2/BOM.md` 和 `K2-A1H2/Manual/` 里的中英文装配说明 |

修改后重新构建：

```bash
cd web
npm ci
node build.mjs ../docs/k2/index.html
node docs.mjs
```
