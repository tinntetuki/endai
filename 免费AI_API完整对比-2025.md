# 免费AI API完整对比方案 (2025年最新)

## 📊 国内免费AI API汇总

### 1. 阿里云 - 通义千问 (魔塔社区) ⭐⭐⭐⭐⭐

```yaml
官网:
  - 魔塔社区: https://www.modelscope.cn/
  - 阿里云百炼: https://bailian.console.aliyun.com/

免费额度:
  魔塔社区: 每天2000次API调用 (完全免费)
  阿里云百炼: 新用户千万tokens, 每个主流模型限免100万tokens
  有效期: 180天 (自2024年9月19日起调整)

支持模型:
  - Qwen2.5-72B (通义千问旗舰)
  - Qwen2.5-32B
  - Qwen2.5-7B
  - Qwen2.5-VL (多模态视觉)
  - Qwen-VL-Max (视频理解)
  - DeepSeek-R1 (推理)
  - Flux.1 (AI图像生成)

API格式: OpenAI兼容接口
认证方式: ModelScope SDK Token / API Key

特点:
  ✅ 完全免费额度大
  ✅ 国内访问速度快
  ✅ 中文能力顶尖
  ✅ 多模态支持
  ✅ OpenAI兼容易接入
  ✅ 阿里官方稳定性高
```

**Python使用示例**:
```python
from openai import OpenAI

# 魔塔社区
client = OpenAI(
    api_key="YOUR_MODELSCOPE_TOKEN",
    base_url="https://api-inference.modelscope.cn/v1"
)

response = client.chat.completions.create(
    model="qwen-plus",
    messages=[
        {"role": "system", "content": "你是女装带货文案专家"},
        {"role": "user", "content": "生成一段针对25-35岁女性的秋季连衣裙带货文案"}
    ],
    temperature=0.7
)

print(response.choices[0].message.content)
```

**视频分析示例**:
```python
# Qwen-VL-Max 视频理解
response = client.chat.completions.create(
    model="qwen-vl-max",
    messages=[{
        "role": "user",
        "content": [
            {"type": "video", "video": "http://example.com/video.mp4"},
            {"type": "text", "text": "分析这个女装视频的爆点"}
        ]
    }]
)
```

---

### 2. Google Gemini ⭐⭐⭐⭐⭐

```yaml
官网: https://ai.google.dev/

免费额度 (2025):
  Gemini 2.0 Flash:
    - 每分钟: 15次请求
    - 每天: 1500次请求
    - 每分钟tokens: 100万输入 + 4万输出

  Gemini 1.5 Pro:
    - 每分钟: 2次请求
    - 每天: 50次请求

价格 (超出后):
  Flash: $0.075 / 百万tokens (输入)
  Pro: $1.25 / 百万tokens (输入)

支持模型:
  - Gemini 2.0 Flash (最新, 速度快)
  - Gemini 1.5 Pro (质量高)
  - Gemini 1.5 Flash-8B (轻量)

特点:
  ✅ 免费额度超大 (每天1500次)
  ✅ 多模态 (文本+图像+视频+音频)
  ✅ 上下文窗口大 (2M tokens)
  ✅ 速度极快
  ✅ 质量高
  ⚠️ 需要科学上网
```

**使用示例**:
```python
import google.generativeai as genai

genai.configure(api_key="YOUR_GEMINI_API_KEY")

model = genai.GenerativeModel('gemini-2.0-flash')
response = model.generate_content("生成女装带货文案")
print(response.text)
```

---

### 3. 硅基流动 SiliconFlow ⭐⭐⭐⭐⭐

```yaml
官网: https://siliconflow.cn/

免费额度:
  新用户: 赠送一定额度
  每日免费调用: 大量 (具体额度登录查看)

支持模型:
  - Qwen系列 (通义千问)
  - DeepSeek系列
  - Llama系列
  - GLM系列 (智谱)
  - Flux图像生成

API格式: OpenAI兼容
认证: API Key

特点:
  ✅ 国内访问无需翻墙
  ✅ OpenAI兼容接口
  ✅ 模型选择多
  ✅ 免费额度大
  ✅ 速度快
```

**使用示例**:
```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_SILICONFLOW_KEY",
    base_url="https://api.siliconflow.cn/v1"
)

response = client.chat.completions.create(
    model="Qwen/Qwen2.5-72B-Instruct",
    messages=[{"role": "user", "content": "生成女装文案"}]
)
```

---

### 4. 零一万物 Yi API ⭐⭐⭐⭐

```yaml
官网: https://platform.lingyiwanwu.com/

免费额度:
  新用户赠送: $50 免费额度

支持模型:
  - Yi-Large (大模型)
  - Yi-Medium (中等)
  - Yi-Vision (视觉)
  - Yi-Spark (轻量)

价格 (用完$50后):
  Yi-Large: ¥20 / 百万tokens
  Yi-Medium: ¥2.5 / 百万tokens

特点:
  ✅ 中文能力强
  ✅ API稳定
  ✅ $50额度够用很久
  ✅ OpenAI兼容
```

---

### 5. DeepSeek ⭐⭐⭐⭐⭐

```yaml
官网: https://platform.deepseek.com/

价格 (超便宜):
  DeepSeek-V3:
    输入: ¥1 / 百万tokens
    输出: ¥2 / 百万tokens

  DeepSeek-R1 (推理模型):
    输入: ¥0.55 / 百万tokens
    缓存: ¥0.14 / 百万tokens

新用户: 赠送一定免费额度

支持模型:
  - DeepSeek-V3 (最新旗舰)
  - DeepSeek-R1 (推理专用)
  - DeepSeek-Chat

特点:
  ✅ 价格极低 (¥1/百万tokens)
  ✅ 质量高 (对标GPT-4)
  ✅ 推理能力强 (R1模型)
  ✅ 缓存机制省钱
  ✅ OpenAI兼容
```

**使用示例**:
```python
from openai import OpenAI

client = OpenAI(
    api_key="YOUR_DEEPSEEK_KEY",
    base_url="https://api.deepseek.com"
)

# 使用推理模型
response = client.chat.completions.create(
    model="deepseek-reasoner",  # R1推理
    messages=[{"role": "user", "content": "分析女装带货策略"}]
)
```

---

### 6. 百度千帆 ⭐⭐⭐

```yaml
官网: https://qianfan.cloud.baidu.com/

免费额度:
  每天: 10万tokens免费

支持模型:
  - ERNIE 4.0 (文心4.0)
  - ERNIE 3.5
  - ERNIE Speed
  - ERNIE Lite

价格 (超出后):
  ERNIE 4.0: ¥120 / 百万tokens
  ERNIE 3.5: ¥12 / 百万tokens

特点:
  ✅ 国内稳定
  ✅ 中文能力强
  ✅ 官方背景
  ⚠️ 内容审核严格
  ⚠️ 价格较贵
```

---

### 7. 智谱AI - ChatGLM ⭐⭐⭐⭐

```yaml
官网: https://open.bigmodel.cn/

免费额度:
  新用户: 赠送一定tokens
  每日免费: 有限额度

支持模型:
  - GLM-4-Plus (旗舰)
  - GLM-4-Air (快速)
  - GLM-4-Flash (超快)
  - GLM-4V (视觉)
  - CogView (图像生成)

价格:
  GLM-4-Plus: ¥100 / 百万tokens
  GLM-4-Air: ¥1 / 百万tokens
  GLM-4-Flash: ¥0 (限时免费)

特点:
  ✅ 清华背景
  ✅ 中文优秀
  ✅ Flash免费
  ✅ 多模态支持
```

---

### 8. 腾讯混元 Hunyuan ⭐⭐⭐

```yaml
官网: https://cloud.tencent.com/product/hunyuan

免费额度:
  需查看腾讯云官网最新政策

支持模型:
  - 混元-Large
  - 混元-Standard
  - 混元-Lite

特点:
  ✅ 腾讯官方
  ✅ 稳定性高
  ⚠️ 免费额度政策不明确
  ⚠️ 需要实名认证
```

---

## 🎯 推荐组合策略

### 方案1: 完全免费组合 (推荐)

```yaml
主力: 魔塔社区 ModelScope
  - 每天2000次完全免费
  - 中文能力最强
  - 国内访问快

备用1: Google Gemini
  - 每天1500次免费
  - 多模态能力强
  - 需要科学上网

备用2: 硅基流动 SiliconFlow
  - 免费额度大
  - 国内访问
  - 模型选择多

应急: DeepSeek
  - ¥1/百万tokens超便宜
  - 质量高
  - 作为低成本付费备选
```

### 方案2: 性价比组合

```yaml
日常: 魔塔社区 (免费2000次/天)
高质量: DeepSeek-V3 (¥1/百万tokens)
推理: DeepSeek-R1 (¥0.55/百万tokens)
多模态: Gemini 2.0 Flash (免费1500次/天)
```

### 方案3: 自动轮询策略

```python
class MultiAPIClient:
    def __init__(self):
        self.apis = [
            {
                'name': 'modelscope',
                'client': OpenAI(
                    api_key=MODELSCOPE_KEY,
                    base_url="https://api-inference.modelscope.cn/v1"
                ),
                'daily_limit': 2000,
                'priority': 1
            },
            {
                'name': 'gemini',
                'client': genai.GenerativeModel('gemini-2.0-flash'),
                'daily_limit': 1500,
                'priority': 2
            },
            {
                'name': 'siliconflow',
                'client': OpenAI(
                    api_key=SILICONFLOW_KEY,
                    base_url="https://api.siliconflow.cn/v1"
                ),
                'daily_limit': 1000,
                'priority': 3
            },
            {
                'name': 'deepseek',
                'client': OpenAI(
                    api_key=DEEPSEEK_KEY,
                    base_url="https://api.deepseek.com"
                ),
                'priority': 4,
                'cost_per_million': 1  # ¥1/百万tokens
            }
        ]

    def generate(self, prompt):
        for api in sorted(self.apis, key=lambda x: x['priority']):
            try:
                # 检查配额
                if self.check_quota(api['name']):
                    response = self.call_api(api, prompt)
                    self.record_usage(api['name'])
                    return response
            except Exception as e:
                print(f"{api['name']} 失败: {e}")
                continue

        raise Exception("所有API都失败")
```

---

## 💰 成本对比 (每月10万次调用)

假设场景: 女装带货自动化系统
- 每天生成文案: 100次
- 每天视频分析: 50次
- 每天标题优化: 50次
- 每月总计: 6000次

### 完全免费方案

```yaml
魔塔社区:
  每天额度: 2000次
  月使用: 6000次 (完全覆盖)
  成本: ¥0

备用Gemini:
  万一魔塔不够用
  成本: ¥0 (免费额度内)

总成本: ¥0
```

### 付费方案对比

```yaml
DeepSeek (性价比最高):
  6000次 × 平均1000 tokens
  = 600万tokens
  成本: 600万 ÷ 100万 × ¥1 = ¥6

通义千问 (阿里云):
  成本: 600万 ÷ 100万 × ¥12 = ¥72

GPT-4 (OpenAI):
  成本: 600万 ÷ 100万 × $30 = $180 ≈ ¥1300

结论: DeepSeek最便宜, 但魔塔免费最香
```

---

## 🚀 快速接入代码

### 统一API调用类

```python
# ai_service/api_client.py
from openai import OpenAI
import google.generativeai as genai
from typing import Optional
import os

class UnifiedAIClient:
    """统一AI API客户端 - 自动轮询多个免费API"""

    def __init__(self):
        # 魔塔社区
        self.modelscope = OpenAI(
            api_key=os.getenv('MODELSCOPE_API_KEY'),
            base_url="https://api-inference.modelscope.cn/v1"
        )

        # Google Gemini
        genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
        self.gemini = genai.GenerativeModel('gemini-2.0-flash')

        # 硅基流动
        self.siliconflow = OpenAI(
            api_key=os.getenv('SILICONFLOW_API_KEY'),
            base_url="https://api.siliconflow.cn/v1"
        )

        # DeepSeek (低价备用)
        self.deepseek = OpenAI(
            api_key=os.getenv('DEEPSEEK_API_KEY'),
            base_url="https://api.deepseek.com"
        )

    def generate_script(self, prompt: str, model: str = "auto") -> str:
        """生成带货文案"""
        try:
            # 优先魔塔
            response = self.modelscope.chat.completions.create(
                model="qwen-plus",
                messages=[{"role": "user", "content": prompt}]
            )
            return response.choices[0].message.content
        except Exception as e:
            print(f"魔塔失败: {e}, 切换到Gemini")

            # 备用Gemini
            try:
                response = self.gemini.generate_content(prompt)
                return response.text
            except Exception as e:
                print(f"Gemini失败: {e}, 切换到DeepSeek")

                # 最后用DeepSeek (便宜)
                response = self.deepseek.chat.completions.create(
                    model="deepseek-chat",
                    messages=[{"role": "user", "content": prompt}]
                )
                return response.choices[0].message.content

    def analyze_video(self, video_url: str) -> dict:
        """分析视频内容 (使用Gemini多模态)"""
        response = self.gemini.generate_content([
            "分析这个女装视频的爆点、服装特征、文案风格",
            {"mime_type": "video/mp4", "data": video_url}
        ])
        return {"analysis": response.text}

    def generate_image(self, prompt: str) -> str:
        """生成AI图片 (魔塔Flux模型)"""
        response = self.modelscope.images.generate(
            model="flux-schnell",
            prompt=prompt,
            n=1,
            size="1024x1024"
        )
        return response.data[0].url
```

### FastAPI服务接口

```python
# ai_service/main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from api_client import UnifiedAIClient

app = FastAPI(title="女装带货AI服务")
ai_client = UnifiedAIClient()

class ScriptRequest(BaseModel):
    product_name: str
    features: list[str]
    target_audience: str
    style: str = "亲切自然"

@app.post("/api/generate-script")
async def generate_script(req: ScriptRequest):
    """生成带货文案"""
    prompt = f"""
    生成女装带货视频文案:

    商品: {req.product_name}
    特点: {', '.join(req.features)}
    目标人群: {req.target_audience}
    风格: {req.style}

    要求:
    1. 开头3秒吸引注意力
    2. 突出产品卖点
    3. 制造紧迫感
    4. 引导购买
    5. 15-30秒完整文案
    """

    script = ai_client.generate_script(prompt)
    return {"script": script}

@app.post("/api/analyze-video")
async def analyze_video(video_url: str):
    """分析竞品视频"""
    analysis = ai_client.analyze_video(video_url)
    return analysis

@app.get("/health")
async def health():
    return {"status": "ok"}
```

---

## 📝 环境配置

### .env 文件

```bash
# .env
# 魔塔社区 (主力免费)
MODELSCOPE_API_KEY=your_modelscope_token

# Google Gemini (备用免费)
GEMINI_API_KEY=your_gemini_key

# 硅基流动 (备用免费)
SILICONFLOW_API_KEY=your_siliconflow_key

# DeepSeek (低价付费备用)
DEEPSEEK_API_KEY=your_deepseek_key

# 可选
YI_API_KEY=your_yi_key
ZHIPU_API_KEY=your_zhipu_key
```

### requirements.txt

```txt
fastapi==0.109.0
uvicorn==0.27.0
openai==1.12.0
google-generativeai==0.3.2
python-dotenv==1.0.0
pydantic==2.6.0
httpx==0.26.0
```

---

## 🎯 总结

### 最佳实践建议

1. **主力使用魔塔社区**: 每天2000次完全免费, 中文最强
2. **备用Google Gemini**: 多模态能力, 免费额度大
3. **付费首选DeepSeek**: 超便宜(¥1/百万tokens), 质量高
4. **自动轮询机制**: API失败自动切换, 保证服务可用性
5. **成本监控**: 记录每个API使用量, 避免超额

### 推荐配置

```yaml
女装带货自动化系统:
  文案生成: 魔塔社区 Qwen2.5
  视频分析: Gemini 2.0 Flash (多模态)
  图片生成: 魔塔社区 Flux.1
  推理决策: DeepSeek-R1 (便宜)

前期完全免费运行, 扩大后每月成本<¥50
```
