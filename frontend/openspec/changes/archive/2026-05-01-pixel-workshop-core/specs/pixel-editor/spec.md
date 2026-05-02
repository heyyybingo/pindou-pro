## ADDED Requirements

### Requirement: 实时像素编辑
系统 SHALL 允许用户实时编辑拼豆像素图像中的单个像素。

#### Scenario: 选择像素
- **WHEN** 用户点击图像中的某个像素
- **THEN** 系统选中该像素并显示其当前位置和颜色信息

#### Scenario: 修改像素颜色
- **WHEN** 用户选中像素后选择新颜色
- **THEN** 系统将该像素更新为新颜色并实时显示

### Requirement: 画笔颜色选择
系统 SHALL 提供颜色选择功能用于编辑像素。

#### Scenario: 使用颜色选择器
- **WHEN** 用户点击颜色选择区域
- **THEN** 系统显示颜色选择器，用户可选择任意颜色

#### Scenario: 使用拼豆调色板
- **WHEN** 用户打开拼豆调色板
- **THEN** 系统显示预定义的拼豆颜色列表供选择

### Requirement: 编辑操作支持
系统 SHALL 支持基本的编辑操作。

#### Scenario: 重置编辑
- **WHEN** 用户点击重置按钮
- **THEN** 系统将图像恢复到转换后的初始状态

#### Scenario: 撤销操作
- **WHEN** 用户进行编辑操作
- **THEN** 系统支持撤销最近的编辑操作

### Requirement: 编辑状态指示
系统 SHALL 清晰指示当前编辑状态。

#### Scenario: 编辑模式指示
- **WHEN** 用户进入编辑模式
- **THEN** 系统显示当前画笔颜色和编辑工具状态

#### Scenario: 像素悬停预览
- **WHEN** 用户将鼠标悬停在像素上
- **THEN** 系统显示该像素的坐标和当前颜色
