# 短视频账号分析与二创带货自动化工具

AI驱动的短视频电商自动化工具集，专注于快手/抖音平台的账号分析、内容生产和带货优化。

## 🚀 快速开始

### 分析快手账号

```bash
# 首次使用（需要登录）
node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx

# 后续使用（自动使用已保存的Cookie）
node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx
```

程序会自动打开浏览器，提示你登录，然后保存Cookie供后续使用。

## 📂 项目文件

### 核心工具

- **account_analyzer_with_auth.js** - Cookie登录版账号分析器（推荐）
- **account_analyzer.js** - 基础版分析器（无登录）
- **kuaishou_analyzer.js** - 快手专用爬虫（实验性）

### 文档

- **ACCOUNT_ANALYZER_GUIDE.md** - 详细使用指南
- **CLAUDE.md** - 项目架构说明
- **README.md** - 本文件

### 配置

- **cookies.json** - 保存的登录Cookie（自动生成）
- **package.json** - Node.js依赖配置

## 🛠️ 技术栈

- **Playwright** - 浏览器自动化
- **Node.js** - 运行环境
- **Canva MCP** - 图像设计集成
- **Claude API** - AI能力（规划中）

## 📊 功能特性

### 当前实现

- ✅ 快手账号数据分析
- ✅ Cookie登录绕过限制
- ✅ 自动截图保存
- ✅ JSON数据导出

### 规划中

- 🔄 抖音平台支持
- 🔄 AI脚本生成
- 🔄 视频自动剪辑
- 🔄 批量账号监控
- 🔄 竞品分析
- 🔄 数据可视化

## 💡 使用场景

1. **账号分析** - 分析自己或竞品的账号数据
2. **选品研究** - 找到爆款带货账号，学习选品策略
3. **内容对标** - 批量分析同类账号，找到内容规律
4. **数据监控** - 定时监控关键账号的数据变化

## 📖 详细文档

- **完整使用指南**: [ACCOUNT_ANALYZER_GUIDE.md](./ACCOUNT_ANALYZER_GUIDE.md)
- **项目架构**: [CLAUDE.md](./CLAUDE.md)

## ⚠️ 注意事项

### 法律合规

- 仅用于个人学习和研究
- 不要进行大规模数据抓取
- 遵守平台服务条款
- 保护他人隐私数据

### 技术限制

- Cookie可能失效，需要重新登录
- 可能遇到验证码，需手动完成
- 频率过高可能被限制
- 平台规则可能变化

## 🔧 故障排查

### Cookie失效

```bash
# 清除旧Cookie
node account_analyzer_with_auth.js --clear

# 重新登录
node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx --login
```

### 遇到验证

程序会自动暂停，手动完成验证后按回车继续。

### 分析失败

1. 检查 `screenshot_*.png` 查看页面状态
2. 查看终端错误信息
3. 确认Cookie是否有效
4. 检查网络连接

## 🎯 下一步计划

### 短期（1-2周）

- [ ] 完善快手数据提取选择器
- [ ] 添加抖音平台支持
- [ ] 实现批量分析脚本
- [ ] 优化错误处理

### 中期（1-2个月）

- [ ] 集成AI内容生成
- [ ] 开发视频剪辑模块
- [ ] 构建数据分析Dashboard
- [ ] API抓包方案实现

### 长期（3-6个月）

- [ ] 完整的自动化工作流
- [ ] SAAS产品化
- [ ] Web管理界面
- [ ] 付费API服务

## 🤝 贡献

这是一个个人研究项目，欢迎提出建议和问题。

## 📄 许可

仅供学习研究使用。
