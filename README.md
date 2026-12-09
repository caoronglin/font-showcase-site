# 字境 v2.0 | Ant Design 智能字体展示与排版工作台

本项目是对原 `caoronglin/font-showcase-site` 仓库的全方位重构与升级版本，严格遵循 **Ant Design v6 (`ant.design/design.md`)** 视觉语言，并深度整合蚂蚁体验科技全栈生态：

- **Ant Design v6 (`antd`)**：三层表面模型（Layout / Container / Elevated）、`#1677FF` 品牌色系统、14px 基准字号与 400/600 双字重体系、4px 网格与 6px/8px/4px 圆角规范，支持亮色 / 暗色 / 紧凑模式一键切换。
- **Ant Design X (`@ant-design/x`)**：内置 AI 排版顾问（Welcome、Prompts、Bubble、Sender），支持按业务场景推荐中英文免费商用字体组合并一键预览或加入对比。
- **Ant Design Charts / AntV (`@ant-design/charts`)**：多维字体数据洞察看板（WOFF2/TTF 体积压缩柱状图、分类占比环形图、四维能力雷达图与技术规格表）。
- **Galacean Engine (`@galacean/engine`)**：WebGL 3D 交互式字形空间舞台，实时将选中字体渲染至 3D 字模几何体并支持形态与角速度调节。
- **Ant Motion (`rc-tween-one`)**：基于官方动效时长 Token（0.1s / 0.2s / 0.3s）实现卡片渐进动效与交互反馈。
- **Ant Design CLI (`@ant-design/cli`)**：内置 `lint:antd`、`doctor:antd`、`usage:antd` 与 `design:export` 脚本，持续校验废弃 API 与最佳实践。
- **后端 API 修复与扩展**：修复原 `api/convert.js` 重复 `export default` 的语法错误，新增 `/api/fonts` 多条件检索接口，并扩充至 16 款免费商用字体。

## 快速开始

```bash
npm install
npm run dev
```

## 使用 Ant Design CLI 巡检与优化

```bash
npm install -g @ant-design/cli
npm run check:all
npm run design:export
```
