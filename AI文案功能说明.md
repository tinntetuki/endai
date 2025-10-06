# AI 文案生成功能说明

## ✅ 已完成功能

###  1️⃣ **Spring AI Alibaba 集成**
- ✅ 集成 Spring AI Alibaba 1.0.0-M3.2
- ✅ 支持 ModelScope / Gemini / DeepSeek API
- ✅ 配置化管理（application.properties）

### 2️⃣ **基于快手爆款的 5 套 Prompt 模板**
根据快手女装带货爆款规律设计：

#### 模板 1: 价格对比型 (`price_comparison`)
**适用场景**：低价爆款商品
**特点**：用价格对比制造冲击感
**参数**：
- `productName`: 商品名称
- `productFeatures`: 商品特点
- `price`: 商品价格
- `originalPrice`: 商品原价

**示例**：
```json
{
  "productName": "法式复古连衣裙",
  "productFeatures": "收腰显瘦，优质雪纺面料",
  "templateType": "price_comparison",
  "price": "39.9",
  "originalPrice": "199"
}
```

**生成文案结构**：
```
[0-3秒] 钩子: "同样的连衣裙，某宝要199，这里只要39.9！"
[3-15秒] 展示+痛点: 强调质量不输贵的，性价比优势
[15-25秒] 对比+证明: 买家评价，复购率，细节质量
[25-30秒] 行动召唤: "点击左下角小黄车，手慢无！"
```

---

#### 模板 2: 场景种草型 (`scene_planting`)
**适用场景**：中高价位商品
**特点**：通过具体场景代入激发购买欲
**参数**：
- `productName`: 商品名称
- `productFeatures`: 商品特点
- `scene`: 使用场景（约会/上班/聚会/日常）

**示例**：
```json
{
  "productName": "温柔风针织开衫",
  "productFeatures": "软糯针织，温柔显气质",
  "templateType": "scene_planting",
  "scene": "约会"
}
```

**生成文案结构**：
```
[0-3秒] 场景钩子: "约会穿这套，男朋友眼睛都直了！"
[3-15秒] 搭配展示: 整体搭配建议，风格定位
[15-25秒] 细节特写: 面料质感，剪裁亮点
[25-30秒] 互动引导: "姐妹们觉得好看吗？评论区扣1！"
```

---

#### 模板 3: 避坑测评型 (`review_guide`)
**适用场景**：建立专业度和信任感
**特点**：先抑后扬，指出雷区后推荐正确款式
**参数**：
- `productName`: 商品名称
- `productFeatures`: 商品特点
- `category`: 商品类别（连衣裙/裤子/外套）

**示例**：
```json
{
  "productName": "高腰阔腿裤",
  "productFeatures": "显高显瘦，遮肉百搭",
  "templateType": "review_guide",
  "category": "裤子"
}
```

**生成文案结构**：
```
[0-3秒] 反向钩子: "这3种裤子千万别买！显胖还显矮！"
[3-15秒] 指出问题: 列举常见雷区款式
[15-25秒] 推荐替代: "买这种就对了！"展示正确款式
[25-30秒] 行动召唤: "想要避坑的姐妹赶紧冲！"
```

---

#### 模板 4: 闺蜜推荐型 (`bestfriend_recommend`)
**适用场景**：建立真诚感和信任
**特点**：像朋友分享好物，强调个人真实体验
**参数**：
- `productName`: 商品名称
- `productFeatures`: 商品特点

**示例**：
```json
{
  "productName": "小香风外套",
  "productFeatures": "高级质感，百搭不挑人",
  "templateType": "bestfriend_recommend"
}
```

**生成文案结构**：
```
[0-3秒] 分享式开场: "姐妹们！我必须跟你们分享这件外套！"
[3-15秒] 个人体验: "我上周买的，穿了X次都被问哪买的"
[15-25秒] 细节推荐: 为什么喜欢，适合什么人
[25-30秒] 真诚建议: "姐妹们真的可以冲！我不骗你们！"
```

---

#### 模板 5: 通用型 (`default`)
**适用场景**：大部分商品
**特点**：平衡各种要素，适配性强

---

### 3️⃣ **智能文案质量评分**
基于快手爆款要素自动评分（0-100分）：

**评分标准**：
- ✅ 长度适中（100-200字）：+15分
- ✅ 包含行动号召词（点击/小黄车/姐妹们/冲）：+5分
- ✅ 包含情感词汇（绝了/真的/太/超）：+10分
- ✅ 包含数字或具体描述：+5分
- ✅ 感叹号数量适中（2-5个）：+5分

**示例输出**：
```json
{
  "id": 1,
  "content": "姐妹们！同样的连衣裙...",
  "qualityScore": 92,  // 高质量文案
  ...
}
```

---

### 4️⃣ **批量生成功能**
一次生成 5-10 个文案变体，使用不同模板自动轮换

**API 端点**：
```http
POST /ai/script/batchGenerate?count=5
```

**请求参数**：
```json
{
  "productId": 1001,
  "productName": "法式复古连衣裙",
  "productFeatures": "收腰显瘦，优质雪纺面料"
}
```

**功能特点**：
- 自动轮换使用 5 种模板
- 每个文案间隔 0.5 秒（避免 API 限流）
- 失败重试机制
- 返回所有成功生成的文案列表

---

## 📡 API 接口

### 1. 生成单个文案
```http
POST /ai/script/generate
Content-Type: application/json
Authorization: Bearer {token}

{
  "productId": 1001,
  "productName": "法式复古连衣裙",
  "productFeatures": "收腰显瘦，优质雪纺面料，法式复古设计",
  "templateType": "price_comparison",
  "price": "39.9",
  "originalPrice": "199"
}
```

### 2. 批量生成文案
```http
POST /ai/script/batchGenerate?count=5
Content-Type: application/json
Authorization: Bearer {token}

{
  "productId": 1002,
  "productName": "温柔风针织开衫",
  "productFeatures": "软糯针织，温柔显气质"
}
```

### 3. 查询文案列表
```http
GET /ai/script/page?current=1&size=10
Authorization: Bearer {token}
```

### 4. 查询文案详情
```http
GET /ai/script/detail?id=1
Authorization: Bearer {token}
```

### 5. 删除文案
```http
POST /ai/script/delete
Content-Type: application/json
Authorization: Bearer {token}

1  // 文案ID
```

---

## 🔧 配置说明

### 1. 获取 ModelScope API Key
访问：https://www.modelscope.cn/

1. 注册/登录阿里云账号
2. 进入 ModelScope 控制台
3. 创建 API Key
4. **免费额度：2000次/天**

### 2. 配置 API Key

**方式 1：环境变量（推荐）**
```bash
export MODELSCOPE_API_KEY=sk-your-api-key-here
```

**方式 2：修改 application.properties**
```properties
spring.ai.alibaba.api-key=sk-your-api-key-here
```

**方式 3：Docker 环境变量**
在 `/Users/tinn/Desktop/claude/deploy/docker-compose.yml` 中添加：
```yaml
services:
  snowy-video-automation:
    environment:
      MODELSCOPE_API_KEY: sk-your-api-key-here
```

---

## 🚀 快速开始

### 1. 启动系统
```bash
cd /Users/tinn/Desktop/claude/deploy
docker-compose up -d
```

### 2. 访问系统
- 前端：http://localhost:81
- 后端：http://localhost:82
- 默认账号：`superAdmin` / `123456`

### 3. 配置 API Key
设置环境变量：
```bash
export MODELSCOPE_API_KEY=sk-your-api-key-here
docker-compose restart snowy-video-automation
```

### 4. 测试 API
运行测试脚本：
```bash
/Users/tinn/Desktop/claude/think/test_ai_script.sh
```

---

## 📊 数据库表结构

### AI_SCRIPT 表
| 字段 | 类型 | 说明 |
|------|------|------|
| ID | BIGINT | 主键 |
| PRODUCT_ID | BIGINT | 商品ID |
| CONTENT | TEXT | 文案内容 |
| STYLE | VARCHAR | 文案风格（模板名称） |
| AI_MODEL | VARCHAR | 使用的AI模型 |
| QUALITY_SCORE | INT | 质量评分（0-100） |
| LIKE_COUNT | INT | 点赞数 |
| USAGE_COUNT | INT | 使用次数 |
| IS_FAVORITE | BOOLEAN | 是否收藏 |
| CREATE_TIME | DATETIME | 创建时间 |
| CREATE_USER_ID | BIGINT | 创建用户ID |

---

## 💡 使用建议

### 1. 日常工作流
```
1. 早上选择 5-10 个商品
2. 批量生成文案（每个商品生成 5 个变体）
3. 筛选高质量文案（质量评分 > 85）
4. 编辑优化后用于视频制作
5. 根据视频数据反馈，调整模板
```

### 2. 模板选择建议
- **低价爆款（<50元）**：使用 `price_comparison`
- **中高价位（50-200元）**：使用 `scene_planting` 或 `bestfriend_recommend`
- **新品推广**：使用 `review_guide` 建立专业度
- **不确定**：使用批量生成，让系统自动尝试所有模板

### 3. API 配额管理
- ModelScope 免费：2000次/天
- 单次批量生成 5 个文案 = 5 次调用
- 建议每天生成 300-400 个文案（够用 5-7 天）
- 超出免费额度可切换到 Gemini（1500次/天）或 DeepSeek（付费但便宜）

---

## 🎯 下一步计划

### 阶段 2：快手账号分析与素材采集
- 使用 Playwright MCP 自动化分析快手爆款
- 提取热门文案和视频素材
- 建立爆款素材库

### 阶段 3：视频管理模块
- 视频素材库管理
- 定时发布任务
- 发布结果跟踪

### 阶段 4：InVideo 视频自动剪辑
- 集成 InVideo MCP
- AI 驱动的视频二创
- 批量生成视频变体

### 阶段 5：数据分析与优化
- 视频数据回流
- 爆款内容分析
- 数据驱动迭代

---

## 📞 技术支持

- 系统访问：http://localhost:81
- Swagger API 文档：http://localhost:82/doc.html
- 项目文档：`/Users/tinn/Desktop/claude/think/CLAUDE.md`
- 测试脚本：`/Users/tinn/Desktop/claude/think/test_ai_script.sh`
