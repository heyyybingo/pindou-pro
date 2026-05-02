## ADDED Requirements

### Requirement: 创建新项目
系统 SHALL 允许用户创建新项目。

#### Scenario: 成功创建项目
- **WHEN** 用户点击"新建项目"按钮并输入项目名称
- **THEN** 系统创建新项目并跳转到项目详情页

#### Scenario: 项目名称验证
- **WHEN** 用户输入空名称或已存在的名称
- **THEN** 系统显示错误提示，不允许创建

### Requirement: 项目列表展示
系统 SHALL 在首页展示所有项目的列表。

#### Scenario: 显示项目列表
- **WHEN** 用户访问首页
- **THEN** 系统显示所有项目的卡片列表，包含项目名称、图片数量、创建时间

#### Scenario: 空状态提示
- **WHEN** 用户没有任何项目
- **THEN** 系统显示空状态引导用户创建第一个项目

### Requirement: 编辑项目信息
系统 SHALL 允许用户编辑项目名称。

#### Scenario: 修改项目名称
- **WHEN** 用户点击项目名称进行编辑
- **THEN** 系统更新项目名称并保存

### Requirement: 删除项目
系统 SHALL 允许用户删除项目。

#### Scenario: 确认删除项目
- **WHEN** 用户点击删除项目按钮
- **THEN** 系统显示确认对话框，确认后删除项目及其所有图片数据

### Requirement: 进入项目编辑
系统 SHALL 允许用户从项目列表进入项目详情页。

#### Scenario: 点击项目卡片
- **WHEN** 用户点击项目卡片
- **THEN** 系统跳转到项目详情页，显示图片列表和颜色盘
