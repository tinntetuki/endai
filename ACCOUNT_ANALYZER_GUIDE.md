# 账号分析工具使用指南

## 方案3：Cookie登录方式

### 快速开始

#### 第一次使用（需要登录）

```bash
node account_analyzer_with_auth.js https://v.kuaishou.com/J3mnhlvc
```

程序会：
1. 自动打开浏览器
2. 提示你手动登录
3. 登录后按回车，Cookie会自动保存
4. 开始分析账号

#### 后续使用（已有Cookie）

```bash
node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx
```

直接使用保存的Cookie，无需再次登录。

#### 强制重新登录

```bash
node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx --login
```

#### 清除Cookie

```bash
node account_analyzer_with_auth.js --clear
```

### Cookie手动获取方法

如果自动保存Cookie失败，可以手动获取：

#### 方法1：Chrome DevTools

1. 打开 Chrome 浏览器
2. 访问 https://live.kuaishou.com
3. 手动登录你的快手账号
4. 按 F12 打开开发者工具
5. 进入 "Application" 标签页
6. 左侧选择 "Cookies" → "https://live.kuaishou.com"
7. 复制所有Cookie

#### 方法2：浏览器插件

安装 "EditThisCookie" 或 "Cookie-Editor" 插件：
1. 登录快手网页版
2. 点击插件图标
3. 导出Cookie为JSON格式
4. 保存为 `cookies.json` 文件

### Cookie格式示例

```json
[
  {
    "name": "kpf",
    "value": "PC_WEB",
    "domain": ".kuaishou.com",
    "path": "/",
    "expires": -1,
    "httpOnly": false,
    "secure": false,
    "sameSite": "Lax"
  },
  {
    "name": "userId",
    "value": "你的用户ID",
    "domain": ".kuaishou.com",
    "path": "/",
    "expires": 1234567890,
    "httpOnly": true,
    "secure": true,
    "sameSite": "Lax"
  }
]
```

保存为 `cookies.json` 放在项目根目录。

### 输出结果

程序会生成：
1. **JSON文件**: `analysis_时间戳.json` - 结构化数据
2. **截图**: `screenshot_时间戳.png` - 页面截图

---

## 方案4：移动端API抓包

### 工具准备

#### iOS设备

1. **安装Charles Proxy**
   - 官网下载：https://www.charlesproxy.com
   - 或使用 Stream 等替代工具

2. **配置步骤**
   ```
   1. Mac安装Charles
   2. iPhone连接同一WiFi
   3. iPhone设置代理指向Mac的IP
   4. 安装Charles证书到iPhone
   5. 信任证书（设置 → 通用 → 关于本机 → 证书信任设置）
   ```

#### Android设备

使用 **Fiddler** 或 **mitmproxy**

### 抓包操作

1. **启动抓包工具**
   - 打开Charles/Fiddler
   - 开始录制

2. **在手机上操作**
   - 打开快手APP
   - 访问目标账号主页
   - 滚动查看作品

3. **找到API请求**
   查找类似的URL：
   ```
   https://live.kuaishou.com/live_api/profile/public
   https://api.kuaishou.com/rest/n/feed/profile
   ```

4. **记录关键信息**
   - 请求URL
   - 请求Headers（包含token）
   - 请求参数
   - 响应数据结构

### API调用脚本模板

基于抓包结果创建：

```javascript
// api_fetcher.js
const https = require('https');

async function fetchAccountData(userId) {
    const options = {
        hostname: 'api.kuaishou.com',
        path: `/rest/n/feed/profile?principalId=${userId}`,
        method: 'GET',
        headers: {
            'User-Agent': '从抓包中复制',
            'Cookie': '从抓包中复制',
            'Token': '从抓包中复制',
            // ... 其他headers
        }
    };

    return new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(JSON.parse(data)));
        });
        req.on('error', reject);
        req.end();
    });
}

// 使用
fetchAccountData('3xtzev2ix3cg9ui').then(data => {
    console.log('粉丝数:', data.userInfo.fan);
    console.log('作品数:', data.userInfo.photoCount);
    // ...
});
```

### 关键字段映射

根据API响应，常见字段：

| 字段名 | 含义 |
|--------|------|
| `fan` / `fanCount` | 粉丝数 |
| `liked` / `likeCount` | 获赞数 |
| `photoCount` / `workCount` | 作品数 |
| `profile` / `description` | 简介 |
| `feeds` / `videos` | 视频列表 |

### 优势

- ✅ 绕过网页端限制
- ✅ 获取更完整的数据
- ✅ 可批量分析多个账号
- ✅ 稳定性更高

### 注意事项

⚠️ **法律风险**
- 仅用于个人学习研究
- 不要大规模爬取
- 遵守平台服务条款
- 不要泄露他人隐私数据

⚠️ **技术限制**
- API可能随时变化
- Token可能有过期时间
- 频率过高会被封IP
- 需要定期更新

---

## 对比与选择

| 方案 | 难度 | 稳定性 | 数据完整性 | 推荐度 |
|------|------|--------|-----------|--------|
| 方案3 Cookie登录 | ⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| 方案4 API抓包 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |

**建议**：
- **单次/少量分析**: 用方案3
- **批量/长期分析**: 投入时间搞定方案4
- **商业使用**: 购买飞瓜数据API

---

## 常见问题

### Q: Cookie多久失效？
A: 一般7-30天，失效后重新登录即可。

### Q: 遇到验证码怎么办？
A: 程序会暂停，手动完成验证后按回车继续。

### Q: 能同时分析多个账号吗？
A: 可以，写个循环脚本：
```bash
#!/bin/bash
urls=(
    "https://v.kuaishou.com/xxxxx"
    "https://v.kuaishou.com/yyyyy"
    "https://v.kuaishou.com/zzzzz"
)

for url in "${urls[@]}"; do
    node account_analyzer_with_auth.js "$url"
    sleep 5  # 间隔5秒，避免频率过高
done
```

### Q: 分析失败怎么排查？
A:
1. 查看截图确认页面状态
2. 检查Cookie是否过期
3. 检查是否触发验证
4. 看终端报错信息

---

## 下一步优化

后续可以添加：
- [ ] 支持抖音平台
- [ ] 自动绕过验证码（使用打码平台）
- [ ] 数据可视化报告
- [ ] 竞品对比分析
- [ ] 定时任务监控账号变化
- [ ] API接口封装
- [ ] Web管理界面

---

**需要帮助？** 查看终端输出的错误信息，或提供截图寻求支持。
