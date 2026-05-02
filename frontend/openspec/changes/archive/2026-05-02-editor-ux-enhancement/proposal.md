## Why

当前编辑器存在多个 UX 问题：调色板选择不清晰、工具交互不完善（Draw 不支持拖拽、Fill/Erase 功能缺失）、hover 信息导致布局抖动、缺少快速创作模式、无多语言支持。本次改动全面提升编辑器的可用性和用户体验。

## What Changes

- 调色板下拉选择器：自定义样式，支持切换项目中的不同调色板
- 自定义颜色添加：集成 react-colorful 颜色选择器，支持向调色板添加任意颜色
- 移除编辑器左侧导航栏（项目模式下无用）
- Hover 信息移至右侧栏顶部固定显示，消除布局抖动
- Draw 工具：支持按下拖动连续绘制（含 Bresenham 插值）
- Fill 工具：按下拖出矩形选区，松开后批量填充
- Erase 工具：按下拖动连续擦除，恢复原始颜色
- 快速创作模式：/editor 路由，localStorage 暂存编辑进度，刷新不丢失
- 多语言支持：中英文切换，语言切换按钮在导航栏右上角

## Capabilities

### New Capabilities

- `palette-selector`: 调色板下拉选择器 + 自定义颜色添加
- `tool-interactions`: Draw/Fill/Erase 工具的拖拽和框选交互
- `quick-create`: 快速创作模式（/editor 路由 + localStorage 暂存）
- `i18n`: 中英文多语言支持

### Modified Capabilities

- `pixel-editor`: 移除左侧导航栏，hover 信息移至右侧栏，工具交互增强
- `image-upload`: 适配快速创作模式的上传流程

## Impact

- **新增依赖**: `react-colorful`（已安装）
- **路由变更**: 新增 `/editor` 快速创作路由
- **导航变更**: 右上角新增语言切换按钮，"开始创作"改为"快速创作"
- **状态管理**: editorStore 新增工具状态（activeTool、isDrawing、fillSelection）
- **Canvas 重构**: PixelCanvas 支持三种工具的交互模式
