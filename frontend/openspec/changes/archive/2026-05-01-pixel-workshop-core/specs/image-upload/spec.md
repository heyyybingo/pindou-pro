## ADDED Requirements

### Requirement: 用户可上传图片文件
系统 SHALL 支持用户通过点击或拖拽方式上传图片文件。

#### Scenario: 点击上传图片
- **WHEN** 用户点击上传区域
- **THEN** 系统打开文件选择对话框，显示支持的图片格式（JPG、PNG、WebP）

#### Scenario: 拖拽上传图片
- **WHEN** 用户将图片文件拖拽到上传区域
- **THEN** 系统接收文件并开始处理

#### Scenario: 文件格式验证
- **WHEN** 用户上传不支持的文件格式
- **THEN** 系统显示错误提示"请上传 JPG、PNG 或 WebP 格式的图片"

### Requirement: 图片预览显示
系统 SHALL 在上传后立即显示图片预览。

#### Scenario: 成功上传后显示预览
- **WHEN** 图片文件验证通过
- **THEN** 系统在画布区域显示图片预览，保持原始宽高比

#### Scenario: 大图片自动缩放
- **WHEN** 上传的图片尺寸超过 2000x2000 像素
- **THEN** 系统自动将图片缩小到 2000x2000 像素以内，保持宽高比

### Requirement: 上传状态反馈
系统 SHALL 提供清晰的上传状态反馈。

#### Scenario: 上传进度显示
- **WHEN** 图片正在处理中
- **THEN** 系统显示加载动画或进度指示

#### Scenario: 上传失败提示
- **WHEN** 图片处理失败
- **THEN** 系统显示错误信息并允许重新上传
