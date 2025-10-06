# RESTful API 接口文档

## 📋 接口设计规范

### 基础规范
- **协议**: HTTPS
- **请求格式**: application/json
- **响应格式**: application/json
- **字符编码**: UTF-8
- **Base URL**: `http://localhost:8080/api`

### 统一响应格式

```json
{
  "code": 200,
  "msg": "操作成功",
  "data": {},
  "timestamp": 1727865600000
}
```

**状态码**:
- `200`: 成功
- `400`: 请求参数错误
- `401`: 未授权
- `403`: 无权限
- `404`: 资源不存在
- `500`: 服务器错误

### 分页响应格式

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "records": [...],
    "total": 100,
    "pageNum": 1,
    "pageSize": 10,
    "pages": 10
  }
}
```

### 请求头

```http
Authorization: Bearer {token}
Content-Type: application/json
```

---

## 1️⃣ 商品管理 API

### 1.1 商品列表

```
GET /api/product/list
```

**请求参数** (Query):
```json
{
  "pageNum": 1,
  "pageSize": 10,
  "keyword": "连衣裙",        // 可选: 商品名称关键词
  "category": "连衣裙",       // 可选: 分类
  "status": 1,               // 可选: 状态
  "isViral": true            // 可选: 是否爆款
}
```

**响应示例**:
```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "records": [
      {
        "id": 1,
        "name": "法式复古连衣裙",
        "price": 159.00,
        "commissionRate": 0.15,
        "category": "连衣裙",
        "tags": "法式,复古,收腰",
        "status": 1,
        "videoCount": 5,
        "totalViews": 50000,
        "createTime": "2025-10-01 10:00:00"
      }
    ],
    "total": 100,
    "pageNum": 1,
    "pageSize": 10
  }
}
```

### 1.2 商品详情

```
GET /api/product/{id}
```

**响应示例**:
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "name": "法式复古连衣裙",
    "price": 159.00,
    "commissionRate": 0.15,
    "category": "连衣裙",
    "kuaishouLink": "https://...",
    "coverImage": "https://...",
    "detailImages": ["url1", "url2"],
    "tags": "法式,复古,收腰",
    "targetAudience": "25-35岁女性",
    "season": "春秋",
    "style": "法式复古",
    "status": 1,
    "isViral": false,
    "videoCount": 5,
    "totalViews": 50000,
    "totalSales": 120,
    "remark": "热卖款",
    "createTime": "2025-10-01 10:00:00"
  }
}
```

### 1.3 创建商品

```
POST /api/product/create
```

**请求Body**:
```json
{
  "name": "法式复古连衣裙",
  "price": 159.00,
  "commissionRate": 0.15,
  "category": "连衣裙",
  "kuaishouLink": "https://...",
  "coverImage": "https://...",
  "detailImages": ["url1", "url2"],
  "tags": "法式,复古,收腰",
  "targetAudience": "25-35岁女性",
  "season": "春秋",
  "style": "法式复古",
  "remark": "热卖款"
}
```

**响应**:
```json
{
  "code": 200,
  "msg": "创建成功",
  "data": {
    "id": 1
  }
}
```

### 1.4 更新商品

```
PUT /api/product/update/{id}
```

**请求Body**: (同创建,字段可选)

### 1.5 删除商品

```
DELETE /api/product/delete/{id}
```

### 1.6 批量删除

```
DELETE /api/product/batch-delete
```

**请求Body**:
```json
{
  "ids": [1, 2, 3]
}
```

### 1.7 商品统计

```
GET /api/product/stats
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "totalCount": 500,
    "activeCount": 300,
    "viralCount": 50,
    "categoryStats": {
      "连衣裙": 200,
      "上衣": 150,
      "裤子": 100
    }
  }
}
```

---

## 2️⃣ AI文案 API

### 2.1 AI生成文案

```
POST /api/ai/script/generate
```

**请求Body**:
```json
{
  "productId": 1,
  "style": "亲切自然",         // 亲切/专业/搞笑/种草
  "duration": 30,             // 15/30/60秒
  "highlights": ["收腰显瘦", "法式复古"],
  "targetAudience": "25-35岁女性"
}
```

**响应**:
```json
{
  "code": 200,
  "msg": "生成成功",
  "data": {
    "scriptId": 456,
    "content": "姐妹们!这件法式复古连衣裙我必须推荐给你们!收腰设计超显瘦,复古的颜色特别有气质...",
    "aiModel": "qwen-plus",
    "qualityScore": 85,
    "estimatedDuration": 28,
    "referenceScripts": [
      {
        "id": 100,
        "content": "参考文案1...",
        "similarity": 0.85
      }
    ],
    "createTime": "2025-10-02 14:30:00"
  }
}
```

### 2.2 文案列表

```
GET /api/ai/script/list
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 10,
  "productId": 1,          // 可选
  "style": "亲切自然",      // 可选
  "status": 2,             // 可选: 0-草稿 1-待审 2-已通过 3-已使用
  "isViral": true,         // 可选
  "minScore": 80           // 可选: 最低质量分
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "records": [
      {
        "id": 456,
        "productId": 1,
        "productName": "法式复古连衣裙",
        "content": "姐妹们!这件...",
        "style": "亲切自然",
        "duration": 28,
        "aiModel": "qwen-plus",
        "qualityScore": 85,
        "status": 2,
        "isViral": false,
        "usedCount": 3,
        "avgViews": 8000,
        "createTime": "2025-10-02 14:30:00"
      }
    ],
    "total": 50,
    "pageNum": 1,
    "pageSize": 10
  }
}
```

### 2.3 文案详情

```
GET /api/ai/script/{id}
```

### 2.4 更新文案

```
PUT /api/ai/script/update/{id}
```

**请求Body**:
```json
{
  "content": "修改后的文案...",
  "status": 2
}
```

### 2.5 删除文案

```
DELETE /api/ai/script/delete/{id}
```

### 2.6 标记为爆款

```
POST /api/ai/script/mark-viral/{id}
```

**请求Body**:
```json
{
  "isViral": true,
  "avgViews": 50000,
  "avgConversion": 0.08
}
```

### 2.7 RAG相似文案搜索

```
POST /api/ai/script/similar-search
```

**请求Body**:
```json
{
  "query": "法式复古连衣裙显瘦",
  "topK": 5
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "results": [
      {
        "id": 100,
        "content": "相似文案内容...",
        "similarity": 0.92,
        "isViral": true,
        "avgViews": 80000
      }
    ]
  }
}
```

---

## 3️⃣ Prompt模板 API

### 3.1 模板列表

```
GET /api/ai/template/list
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 10,
  "category": "文案生成",   // 可选
  "isActive": true         // 可选
}
```

### 3.2 创建模板

```
POST /api/ai/template/create
```

**请求Body**:
```json
{
  "name": "女装文案模板v1",
  "templateContent": "生成女装带货文案:\n\n商品: {product}\n特点: {features}\n人群: {audience}\n\n要求: 15-30秒,开头吸睛,突出卖点",
  "variables": ["product", "features", "audience"],
  "category": "文案生成",
  "scene": "女装带货",
  "version": "v1.0"
}
```

### 3.3 更新模板

```
PUT /api/ai/template/update/{id}
```

### 3.4 启用/禁用模板

```
POST /api/ai/template/toggle/{id}
```

**请求Body**:
```json
{
  "isActive": true
}
```

---

## 4️⃣ 视频管理 API

### 4.1 视频列表

```
GET /api/video/list
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 10,
  "productId": 1,         // 可选
  "status": 3,            // 可选: 0-草稿 1-待审 2-待发布 3-已发布 4-已下架
  "isViral": true,        // 可选
  "startDate": "2025-10-01",  // 可选: 发布开始日期
  "endDate": "2025-10-31"     // 可选: 发布结束日期
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "records": [
      {
        "id": 789,
        "title": "法式复古连衣裙超显瘦!",
        "coverUrl": "https://...",
        "duration": 30,
        "productId": 1,
        "productName": "法式复古连衣裙",
        "scriptContent": "姐妹们!这件...",
        "status": 3,
        "publishTime": "2025-10-02 18:00:00",
        "viewCount": 50000,
        "likeCount": 3000,
        "commentCount": 500,
        "productClick": 800,
        "conversionCount": 60,
        "isViral": true,
        "createTime": "2025-10-02 15:00:00"
      }
    ],
    "total": 200,
    "pageNum": 1,
    "pageSize": 10
  }
}
```

### 4.2 视频详情

```
GET /api/video/{id}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "id": 789,
    "title": "法式复古连衣裙超显瘦!",
    "coverUrl": "https://...",
    "videoUrl": "https://...",
    "duration": 30,
    "productId": 1,
    "productName": "法式复古连衣裙",
    "scriptId": 456,
    "scriptContent": "姐妹们!这件...",
    "materialIds": "1,2,3",
    "status": 3,
    "publishPlatform": "kuaishou",
    "publishTime": "2025-10-02 18:00:00",
    "kuaishouVideoId": "3xabcd12345",
    "viewCount": 50000,
    "likeCount": 3000,
    "commentCount": 500,
    "shareCount": 200,
    "productClick": 800,
    "conversionCount": 60,
    "isViral": true,
    "createTime": "2025-10-02 15:00:00"
  }
}
```

### 4.3 创建视频

```
POST /api/video/create
```

**请求Body**:
```json
{
  "title": "法式复古连衣裙超显瘦!",
  "coverUrl": "https://...",
  "videoUrl": "https://...",
  "duration": 30,
  "productId": 1,
  "scriptId": 456,
  "materialIds": "1,2,3"
}
```

### 4.4 更新视频

```
PUT /api/video/update/{id}
```

### 4.5 更新视频状态

```
POST /api/video/update-status/{id}
```

**请求Body**:
```json
{
  "status": 3,
  "publishTime": "2025-10-02 18:00:00"
}
```

### 4.6 删除视频

```
DELETE /api/video/delete/{id}
```

### 4.7 更新视频数据

```
POST /api/video/update-stats/{id}
```

**请求Body**:
```json
{
  "viewCount": 50000,
  "likeCount": 3000,
  "commentCount": 500,
  "shareCount": 200,
  "productClick": 800,
  "conversionCount": 60
}
```

### 4.8 视频数据趋势

```
GET /api/video/data-trend/{id}
```

**请求参数**:
```json
{
  "days": 7  // 最近N天
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "trend": [
      {
        "date": "2025-10-02",
        "viewCount": 10000,
        "likeCount": 500,
        "viewIncrement": 10000
      },
      {
        "date": "2025-10-03",
        "viewCount": 25000,
        "likeCount": 1500,
        "viewIncrement": 15000
      }
    ]
  }
}
```

---

## 5️⃣ 素材管理 API

### 5.1 素材列表

```
GET /api/material/list
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 10,
  "category": "商品展示",    // 可选
  "fileType": "video"       // 可选: video/image/audio
}
```

### 5.2 上传素材

```
POST /api/material/upload
```

**请求**: multipart/form-data
- file: 文件
- name: 素材名称
- category: 分类
- tags: 标签

**响应**:
```json
{
  "code": 200,
  "msg": "上传成功",
  "data": {
    "id": 1,
    "name": "商品展示素材1",
    "fileUrl": "https://...",
    "fileType": "video",
    "fileSize": 1048576,
    "duration": 15
  }
}
```

### 5.3 删除素材

```
DELETE /api/material/delete/{id}
```

---

## 6️⃣ 任务调度 API

### 6.1 定时任务列表

```
GET /api/task/list
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 10,
  "taskType": "script_gen",  // 可选
  "status": 1                // 可选: 0-禁用 1-启用
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "records": [
      {
        "id": 1,
        "taskName": "每日文案生成",
        "taskType": "script_gen",
        "cronExpression": "0 0 9 * * ?",
        "status": 1,
        "lastExecuteTime": "2025-10-02 09:00:00",
        "nextExecuteTime": "2025-10-03 09:00:00",
        "executeCount": 30,
        "successCount": 28,
        "failCount": 2
      }
    ],
    "total": 10
  }
}
```

### 6.2 创建定时任务

```
POST /api/task/create
```

**请求Body**:
```json
{
  "taskName": "每日文案生成",
  "taskType": "script_gen",
  "cronExpression": "0 0 9 * * ?",
  "params": {
    "productId": 1,
    "style": "亲切自然",
    "count": 5
  }
}
```

### 6.3 更新任务

```
PUT /api/task/update/{id}
```

### 6.4 启用/禁用任务

```
POST /api/task/toggle/{id}
```

**请求Body**:
```json
{
  "status": 1
}
```

### 6.5 手动执行任务

```
POST /api/task/execute/{id}
```

### 6.6 任务执行日志

```
GET /api/task/logs/{taskId}
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 20
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "records": [
      {
        "id": 1,
        "taskName": "每日文案生成",
        "executeTime": "2025-10-02 09:00:00",
        "duration": 5000,
        "status": 1,
        "result": "成功生成5条文案"
      }
    ],
    "total": 30
  }
}
```

---

## 7️⃣ 数据分析 API

### 7.1 数据看板

```
GET /api/analytics/dashboard
```

**请求参数**:
```json
{
  "dateRange": "week"  // today/week/month
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "overview": {
      "totalViews": 500000,
      "totalLikes": 30000,
      "totalVideos": 200,
      "totalScripts": 500,
      "avgConversion": 0.06
    },
    "todayStats": {
      "views": 10000,
      "likes": 500,
      "videos": 5,
      "scripts": 10
    },
    "aiUsage": {
      "totalCalls": 1000,
      "modelscopeUsage": 800,
      "geminiUsage": 150,
      "deepseekUsage": 50,
      "totalCost": 12.50
    },
    "topProducts": [
      {
        "productId": 1,
        "productName": "法式复古连衣裙",
        "totalViews": 100000,
        "conversionRate": 0.08
      }
    ],
    "topVideos": [
      {
        "videoId": 789,
        "title": "法式复古连衣裙超显瘦!",
        "viewCount": 50000,
        "likeCount": 3000
      }
    ]
  }
}
```

### 7.2 视频趋势分析

```
GET /api/analytics/video-trend
```

**请求参数**:
```json
{
  "days": 30
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "trend": [
      {
        "date": "2025-10-01",
        "videoCount": 5,
        "totalViews": 20000,
        "avgViews": 4000
      }
    ]
  }
}
```

### 7.3 爆款分析

```
GET /api/analytics/viral-analysis
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "viralScripts": 50,
    "viralVideos": 30,
    "commonKeywords": ["显瘦", "法式", "气质", "复古"],
    "bestPublishTime": {
      "hour": 18,
      "dayOfWeek": 6
    },
    "avgViralScore": 88
  }
}
```

### 7.4 成本统计

```
GET /api/analytics/cost-stats
```

**请求参数**:
```json
{
  "startDate": "2025-10-01",
  "endDate": "2025-10-31"
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "totalCost": 50.00,
    "breakdown": {
      "modelscope": 0,
      "gemini": 0,
      "deepseek": 50.00
    },
    "dailyStats": [
      {
        "date": "2025-10-01",
        "calls": 100,
        "cost": 1.50
      }
    ]
  }
}
```

---

## 8️⃣ 系统配置 API

### 8.1 配置列表

```
GET /api/config/list
```

**请求参数**:
```json
{
  "configGroup": "ai"  // 可选: ai/system/kuaishou
}
```

### 8.2 获取配置

```
GET /api/config/get
```

**请求参数**:
```json
{
  "configKey": "ai.default_model"
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "configKey": "ai.default_model",
    "configValue": "qwen-plus",
    "description": "默认AI模型"
  }
}
```

### 8.3 更新配置

```
POST /api/config/update
```

**请求Body**:
```json
{
  "configKey": "ai.default_model",
  "configValue": "gemini-flash"
}
```

### 8.4 批量更新AI配置

```
POST /api/config/update-ai
```

**请求Body**:
```json
{
  "modelscopeApiKey": "sk-xxx",
  "geminiApiKey": "AIza-xxx",
  "deepseekApiKey": "sk-xxx",
  "defaultModel": "qwen-plus"
}
```

---

## 9️⃣ AI调用日志 API

### 9.1 调用日志列表

```
GET /api/ai/log/list
```

**请求参数**:
```json
{
  "pageNum": 1,
  "pageSize": 20,
  "apiProvider": "modelscope",  // 可选
  "bizType": "script",          // 可选
  "status": 1,                  // 可选
  "startDate": "2025-10-01",
  "endDate": "2025-10-31"
}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "records": [
      {
        "id": 1,
        "apiProvider": "modelscope",
        "modelName": "qwen-plus",
        "bizType": "script",
        "bizId": 456,
        "inputTokens": 200,
        "outputTokens": 300,
        "cost": 0.005,
        "status": 1,
        "duration": 3000,
        "createTime": "2025-10-02 14:30:00"
      }
    ],
    "total": 1000
  }
}
```

### 9.2 调用详情

```
GET /api/ai/log/{id}
```

**响应**:
```json
{
  "code": 200,
  "data": {
    "id": 1,
    "apiProvider": "modelscope",
    "modelName": "qwen-plus",
    "prompt": "生成女装带货文案...",
    "response": "姐妹们!这件...",
    "inputTokens": 200,
    "outputTokens": 300,
    "cost": 0.005,
    "duration": 3000,
    "createTime": "2025-10-02 14:30:00"
  }
}
```

---

## 🔐 权限控制

### 接口权限标识

| 接口分类 | 权限标识 | 说明 |
|---------|---------|-----|
| 商品管理 | `product:list` | 查看商品列表 |
| | `product:detail` | 查看商品详情 |
| | `product:create` | 创建商品 |
| | `product:update` | 更新商品 |
| | `product:delete` | 删除商品 |
| AI文案 | `ai:script:generate` | AI生成文案 |
| | `ai:script:list` | 查看文案列表 |
| | `ai:script:update` | 修改文案 |
| | `ai:script:delete` | 删除文案 |
| 视频管理 | `video:list` | 查看视频列表 |
| | `video:create` | 创建视频 |
| | `video:update` | 更新视频 |
| | `video:publish` | 发布视频 |
| 数据分析 | `analytics:view` | 查看数据看板 |
| 系统配置 | `config:view` | 查看配置 |
| | `config:update` | 更新配置 |

---

## 📝 前端对接指南

### 1. 统一封装Request

```typescript
// src/utils/request.ts
import axios from 'axios';

const request = axios.create({
  baseURL: '/api',
  timeout: 10000
});

// 请求拦截器
request.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

// 响应拦截器
request.interceptors.response.use(
  response => {
    const { code, data, msg } = response.data;
    if (code === 200) {
      return data;
    } else {
      Message.error(msg);
      return Promise.reject(msg);
    }
  },
  error => {
    Message.error('请求失败');
    return Promise.reject(error);
  }
);

export default request;
```

### 2. API封装示例

```typescript
// src/api/product.ts
import request from '@/utils/request';

export const productApi = {
  // 列表
  list: (params) => request.get('/product/list', { params }),

  // 详情
  detail: (id) => request.get(`/product/${id}`),

  // 创建
  create: (data) => request.post('/product/create', data),

  // 更新
  update: (id, data) => request.put(`/product/update/${id}`, data),

  // 删除
  delete: (id) => request.delete(`/product/delete/${id}`)
};
```

### 3. 使用示例

```vue
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { productApi } from '@/api/product';

const productList = ref([]);
const loading = ref(false);

const loadProducts = async () => {
  loading.value = true;
  try {
    const data = await productApi.list({
      pageNum: 1,
      pageSize: 10
    });
    productList.value = data.records;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  loadProducts();
});
</script>
```

---

## ✅ 接口设计完成

完成内容:
1. ✅ 9大模块完整API设计
2. ✅ 统一响应格式规范
3. ✅ 权限控制标识
4. ✅ 前端对接指南

下一步: 后端核心模块开发
