## 1. 多语言系统

- [x] 1.1 创建 `src/i18n/zh.ts` 中文翻译文件
- [x] 1.2 创建 `src/i18n/en.ts` 英文翻译文件
- [x] 1.3 创建 `src/i18n/index.ts` I18nContext + useI18n hook
- [x] 1.4 在 App.tsx 中包裹 I18nProvider
- [x] 1.5 在 Layout.tsx 导航栏右上角添加语言切换按钮 [中/EN]
- [x] 1.6 替换所有页面中的硬编码文本为 t() 调用

## 2. 编辑器布局调整

- [x] 2.1 从 Editor.tsx 中移除 EditorNavRail 组件引用
- [x] 2.2 更新 EditorToolbar，顶部新增固定光标信息区域（Position + Color）
- [x] 2.3 EditorToolbar 接收 cursorInfo prop，无 hover 时显示占位
- [x] 2.4 从 Editor.tsx 中移除画布上方的 hover 信息显示

## 3. 调色板下拉选择器

- [x] 3.1 创建 `src/components/PaletteDropdown.tsx` 自定义下拉组件
- [x] 3.2 实现下拉按钮显示当前调色板名称 + 颜色预览
- [x] 3.3 实现下拉列表显示所有调色板（名称 + 颜色圆点预览）
- [x] 3.4 EditorToolbar 接收 palettes[] 和 activePaletteId，支持切换
- [x] 3.5 Editor 传递完整 palettes 数据到 EditorToolbar

## 4. 自定义颜色添加

- [x] 4.1 创建 `src/components/ColorPickerPopover.tsx`（封装 react-colorful）
- [x] 4.2 实现 HexColorPicker + hex 输入框 + 确认/取消按钮
- [x] 4.3 在调色板区域添加 "Add Custom Color" 按钮
- [x] 4.4 实现添加颜色到当前调色板的逻辑（调用 projectStore.updatePalette）

## 5. Draw 工具拖拽绘制

- [x] 5.1 editorStore 新增 activeTool、isDrawing 状态
- [x] 5.2 PixelCanvas 接收 activeTool prop，根据工具类型改变交互行为
- [x] 5.3 实现 mousedown/mousemove/mouseup 的拖拽绘制逻辑
- [x] 5.4 实现 Bresenham 线插值算法，确保快速拖拽时像素连续
- [x] 5.5 拖拽结束后 pushHistory

## 6. Fill 工具矩形框选

- [x] 6.1 editorStore 新增 fillStart、fillEnd 状态
- [x] 6.2 PixelCanvas 实现 Fill 工具的 mousedown/mousemove/mouseup 逻辑
- [x] 6.3 拖拽过程中在 Canvas 上绘制半透明矩形选区预览
- [x] 6.4 松开鼠标后批量修改选区内像素颜色
- [x] 6.5 操作完成后 pushHistory 并清除 fillStart/fillEnd

## 7. Erase 工具拖拽擦除

- [x] 7.1 PixelCanvas 实现 Erase 工具的拖拽擦除逻辑
- [x] 7.2 mousedown/mousemove 时将像素恢复为 originalColor
- [x] 7.3 同样使用 Bresenham 插值确保连续
- [x] 7.4 mouseup 时 pushHistory

## 8. 快速创作模式

- [x] 8.1 App.tsx 添加 /editor 路由（快速创作模式）
- [x] 8.2 Editor.tsx 支持无 projectId/imageId 时的独立模式
- [x] 8.3 实现 localStorage 暂存（key: "beadcraft-quick-draft"）
- [x] 8.4 编辑操作防抖 2 秒后写入 localStorage
- [x] 8.5 进入 /editor 时检查并恢复暂存数据
- [x] 8.6 "New Canvas" 按钮清除暂存并重置
- [x] 8.7 Layout.tsx "开始创作" 改为 "快速创作"，链接改为 /editor

## 9. 集成测试

- [ ] 9.1 测试调色板切换和自定义颜色添加
- [ ] 9.2 测试 Draw/Fill/Erase 三种工具的交互
- [ ] 9.3 测试快速创作模式的暂存和恢复
- [ ] 9.4 测试多语言切换
- [ ] 9.5 测试项目模式下的完整流程（回归测试）

## 10. 通用 Dropdown 组件

- [x] 10.1 创建 `src/components/ui/Dropdown.tsx` 通用下拉组件
- [x] 10.2 重构 PaletteDropdown 使用通用 Dropdown
- [x] 10.3 重构 LanguageSwitcher 使用通用 Dropdown
- [x] 10.4 创建 PixelSizeDropdown 替换 Projects.tsx 中的原生 `<select>`
- [x] 10.5 替换 ProjectDetail.tsx 中的原生 `<select>` 为 PixelSizeDropdown
