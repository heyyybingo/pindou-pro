## ADDED Requirements

### Requirement: 配置项目默认像素大小
系统 SHALL 允许用户配置项目的默认像素大小。

#### Scenario: 修改默认像素大小
- **WHEN** 用户在项目设置中调整默认像素大小滑块
- **THEN** 系统更新项目默认像素大小并保存

#### Scenario: 新图片使用默认像素大小
- **WHEN** 用户在项目内上传新图片
- **THEN** 系统使用项目的默认像素大小进行初始转换

### Requirement: 查看项目信息
系统 SHALL 显示项目的基本信息。

#### Scenario: 显示项目统计
- **WHEN** 用户查看项目详情
- **THEN** 系统显示项目名称、图片总数、创建时间、最后更新时间
