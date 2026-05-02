## ADDED Requirements

### Requirement: 导出拼豆图纸
系统 SHALL 允许用户导出拼豆像素图像。

#### Scenario: 导出为 PNG 图片
- **WHEN** 用户点击导出按钮
- **THEN** 系统生成并下载 PNG 格式的拼豆图纸

#### Scenario: 导出图片质量
- **WHEN** 用户导出图片
- **THEN** 系统使用当前像素大小导出高清图片，保持所有编辑效果

### Requirement: 导出设置选项
系统 SHALL 提供导出设置选项。

#### Scenario: 导出尺寸选择
- **WHEN** 用户点击导出前
- **THEN** 系统允许选择导出尺寸（1x、2x、4x）

#### Scenario: 包含统计信息
- **WHEN** 用户选择导出统计信息
- **THEN** 系统在导出图片中包含颜色统计表格

### Requirement: 导出状态反馈
系统 SHALL 提供导出过程的状态反馈。

#### Scenario: 导出进度显示
- **WHEN** 图片正在生成中
- **THEN** 系统显示导出进度或加载状态

#### Scenario: 导出完成提示
- **WHEN** 图片导出完成
- **THEN** 系统显示成功提示并开始下载
