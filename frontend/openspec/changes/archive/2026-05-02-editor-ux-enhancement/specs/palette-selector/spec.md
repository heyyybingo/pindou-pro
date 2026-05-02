## NEW Requirements

### Requirement: 调色板下拉选择器
系统 SHALL 提供自定义样式的调色板下拉选择器，支持在项目中的多个调色板之间切换。

#### Scenario: 切换调色板
- **WHEN** 用户在编辑器右侧栏点击调色板下拉选择器
- **THEN** 系统显示项目中所有调色板的列表（名称 + 颜色预览）
- **WHEN** 用户选择一个调色板
- **THEN** 右侧栏颜色网格更新为所选调色板的颜色

#### Scenario: 自定义下拉样式
- **WHEN** 下拉选择器渲染
- **THEN** 使用自定义 UI（白色背景、圆角、阴影），不使用浏览器原生 select 样式

### Requirement: 自定义颜色添加
系统 SHALL 支持通过颜色选择器向调色板添加自定义颜色。

#### Scenario: 添加自定义颜色
- **WHEN** 用户在调色板区域点击 "Add Custom Color" 按钮
- **THEN** 系统弹出颜色选择器 Popover（含 HexColorPicker 和 hex 输入框）
- **WHEN** 用户选择颜色并确认
- **THEN** 新颜色添加到当前选中的调色板中

#### Scenario: 颜色选择器交互
- **WHEN** 用户在颜色选择器中拖动色相/饱和度
- **THEN** 预览区域实时更新显示选中颜色
- **WHEN** 用户手动输入 hex 值
- **THEN** 颜色选择器同步更新
