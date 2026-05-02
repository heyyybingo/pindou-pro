## MODIFIED Requirements

### Requirement: Draw 工具支持拖拽连续绘制
系统 SHALL 支持 Draw 工具按下鼠标拖动连续绘制像素。

#### Scenario: 拖拽绘制
- **WHEN** 用户选择 Draw 工具并按下鼠标左键
- **THEN** 系统开始绘制，将当前像素颜色改为画笔颜色
- **WHEN** 用户按住鼠标移动
- **THEN** 系统连续绘制鼠标路径上的所有像素（含 Bresenham 插值，防止快速移动时跳跃）
- **WHEN** 用户松开鼠标
- **THEN** 系统结束绘制并保存历史记录

#### Scenario: Bresenham 插值
- **WHEN** 用户快速拖拽鼠标
- **THEN** 系统在两个采样点之间进行线性插值，确保像素连续无间隔

### Requirement: Fill 工具矩形框选填充
系统 SHALL 支持 Fill 工具通过拖拽矩形选区批量填充颜色。

#### Scenario: 框选填充
- **WHEN** 用户选择 Fill 工具并按下鼠标左键
- **THEN** 系统记录矩形起点
- **WHEN** 用户拖拽鼠标
- **THEN** 系统显示半透明矩形选区预览
- **WHEN** 用户松开鼠标
- **THEN** 选区内的所有像素颜色改为当前画笔颜色，保存历史记录

#### Scenario: 选区预览
- **WHEN** 用户拖拽过程中
- **THEN** Canvas 上显示虚线矩形框，表示选区范围

### Requirement: Erase 工具支持拖拽连续擦除
系统 SHALL 支持 Erase 工具按下鼠标拖动连续擦除像素（恢复原始颜色）。

#### Scenario: 拖拽擦除
- **WHEN** 用户选择 Erase 工具并按下鼠标左键
- **THEN** 系统将当前像素颜色恢复为原始颜色（originalColor）
- **WHEN** 用户按住鼠标移动
- **THEN** 系统连续擦除鼠标路径上的所有像素
- **WHEN** 用户松开鼠标
- **THEN** 系统结束擦除并保存历史记录

### Requirement: Hover 信息固定显示
系统 SHALL 将鼠标悬停时的像素信息固定显示在右侧栏顶部，不导致布局抖动。

#### Scenario: 显示光标信息
- **WHEN** 用户将鼠标悬停在画布像素上
- **THEN** 右侧栏顶部固定区域显示像素坐标 (x, y) 和颜色值
- **WHEN** 用户移出画布
- **THEN** 固定区域显示占位信息（"--"），不改变布局
