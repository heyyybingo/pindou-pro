## Context

当前编辑器基于 Canvas API 实现像素绘制，使用 Zustand 管理状态。编辑器右侧栏（EditorToolbar）显示工具按钮、上传区、网格大小滑块和调色板。左侧有 EditorNavRail 导航栏。项目模式下编辑器从 IndexedDB 加载图片数据，支持自动保存。

**现有架构**:
- PixelCanvas: Canvas 渲染 + 鼠标事件处理（单击绘制）
- EditorToolbar: 工具按钮 + 上传 + 调色板（拍平所有调色板颜色）
- EditorNavRail: 4 个 section 按钮（实际功能未实现）
- editorStore: 管理像素数据、历史记录、画笔颜色

## Goals / Non-Goals

**Goals:**
- 调色板支持下拉切换 + 自定义颜色添加
- Draw 支持拖拽连续绘制（含插值）
- Fill 支持矩形框选批量填充
- Erase 支持拖拽连续擦除
- Hover 信息移至右侧栏固定显示
- 移除编辑器左侧导航栏
- 快速创作模式（/editor + localStorage 暂存）
- 中英文多语言支持

**Non-Goals:**
- 不实现撤销/重做历史的持久化
- 不实现魔棒填充（仅矩形框选）
- 不实现图层系统
- 不实现多人协作

## Decisions

### 1. 调色板下拉选择器

**选择**: 自定义下拉组件，非原生 `<select>`

**实现**:
- 新建 `src/components/PaletteDropdown.tsx`
- 点击按钮展开下拉列表，显示调色板名称 + 颜色预览圆点
- 选中后更新 `activePaletteId`，EditorToolbar 只显示该调色板的颜色
- 下拉样式：白色背景、圆角、阴影、bead 风格

**数据流**:
```
Project.palettes[] → Editor → EditorToolbar → PaletteDropdown
                                        ↓
                              activePaletteId → 过滤显示颜色
```

### 2. 自定义颜色添加

**选择**: 使用 `react-colorful` 的 `HexColorPicker`

**实现**:
- 调色板区域底部添加 "Add Custom Color" 按钮
- 点击弹出 Popover，内含 HexColorPicker + hex 输入框
- 确认后调用 `addColorToPalette(projectId, paletteId, color)`
- 颜色转换：hex → BeadColor 对象（id 自动生成，name 使用 hex 值）

**组件结构**:
```
src/components/
  ColorPickerPopover.tsx   ← react-colorful 封装
  PaletteDropdown.tsx      ← 调色板选择器
```

### 3. Canvas 工具交互模型

**选择**: 在 PixelCanvas 中实现三种工具的交互模式

**状态管理**:
```typescript
// editorStore 新增
activeTool: 'draw' | 'fill' | 'erase'
isDrawing: boolean          // 鼠标是否按下
fillStart: {x,y} | null    // Fill 工具的矩形起点
fillEnd: {x,y} | null      // Fill 工具的矩形终点
```

**Draw 工具**:
```
mousedown → 记录 isDrawing=true, 绘制当前像素
mousemove → if isDrawing, 绘制路径上的所有像素（Bresenham 插值）
mouseup   → isDrawing=false, pushHistory
```

**Fill 工具**:
```
mousedown → 记录 fillStart
mousemove → 更新 fillEnd, 绘制矩形选区预览（半透明覆盖层）
mouseup   → 计算矩形范围, 批量改色, 清除 fillStart/fillEnd, pushHistory
```

**Erase 工具**:
```
mousedown → 记录 isDrawing=true, 擦除当前像素（恢复 originalColor）
mousemove → if isDrawing, 擦除路径上的所有像素
mouseup   → isDrawing=false, pushHistory
```

**Bresenham 插值**: 防止快速拖拽时像素跳跃
```typescript
function getLinePixels(x0: number, y0: number, x1: number, y1: number): {x: number, y: number}[]
```

### 4. Hover 信息迁移

**选择**: 移至 EditorToolbar 顶部固定区域

**实现**:
- EditorToolbar 新增 `cursorInfo` prop
- 顶部固定显示 Position + Color 信息
- 无 hover 时显示 "--" 占位
- 不影响其他元素布局

### 5. 快速创作模式

**选择**: 独立 `/editor` 路由 + localStorage 暂存

**持久化策略**:
```
localStorage key: "beadcraft-quick-draft"
内容: {
  pixels: PixelData[][],
  pixelSize: number,
  originalSrc: string | null,
  brushColor: string,
  timestamp: number
}
```

**行为**:
- 进入 /editor 时检查 localStorage，有暂存则恢复
- 编辑操作防抖 2 秒后写入 localStorage
- 导航离开不清除暂存
- 用户点击 "New Canvas" 时清除暂存
- 项目编辑模式不使用此机制（已有 IndexedDB）

**路由变更**:
```
/editor                              → 快速创作（无项目上下文）
/project/:projectId/image/:imageId   → 项目编辑（保持不变）
```

### 6. 多语言系统

**选择**: 轻量级 Context + Hook 方案，不引入 i18next

**实现**:
```typescript
// src/i18n/index.ts
const I18nContext = createContext({ lang: 'zh', t: (key: string) => key })

// src/i18n/zh.ts, src/i18n/zh.ts
export const zh = {
  'nav.myProjects': '我的项目',
  'nav.quickCreate': '快速创作',
  'editor.tools': '工具',
  'editor.draw': '绘制',
  'editor.fill': '填充',
  'editor.erase': '擦除',
  // ...
}
```

**语言切换**: 导航栏右上角 [中/EN] 按钮，点击切换
**存储**: localStorage "beadcraft-lang"
**默认**: navigator.language 优先，中文环境默认中文，否则英文

## Risks / Trade-offs

**[风险] Canvas 性能**
- 大尺寸图片 + 快速拖拽可能导致重绘卡顿
- 缓解：requestAnimationFrame 节流，仅重绘变化区域

**[权衡] localStorage 容量**
- localStorage 通常 5-10MB，大图片 base64 可能超限
- 缓解：快速创作模式限制图片尺寸，超限时提示用户

**[权衡] Fill 工具复杂度**
- 矩形框选比魔棒填充实现简单，但功能有限
- V1 先实现矩形框选，后续可扩展魔棒
