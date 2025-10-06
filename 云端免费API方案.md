# 女装带货自动化 - 云端免费API方案

## 🎯 核心理念：零成本启动

**不安装本地模型，只用云端免费API**

---

## 🆓 免费AI API对比

### 1. Google Gemini (最推荐) ⭐⭐⭐⭐⭐

```
免费额度：
- Gemini 1.5 Flash: 每分钟15次请求
- Gemini 1.5 Pro: 每分钟2次请求
- 每天1500次请求

价格：
- 完全免费（有额度限制）
- 超出后：$0.075/百万tokens（便宜）

质量：
- 中文能力：⭐⭐⭐⭐
- 代码生成：⭐⭐⭐⭐⭐
- 文案生成：⭐⭐⭐⭐

申请：
1. 访问 https://aistudio.google.com/
2. 登录Google账号
3. 获取免费API Key

使用：
pip install google-generativeai
```

**示例代码**：
```python
import google.generativeai as genai

genai.configure(api_key='YOUR_API_KEY')
model = genai.GenerativeModel('gemini-1.5-flash')

response = model.generate_content("""
生成3个女装带货文案：
- 商品：连衣裙
- 价格：29.9元
- 时长：20秒
""")

print(response.text)
```

---

### 2. 阿里通义千问 (国内推荐) ⭐⭐⭐⭐

```
免费额度：
- 每天100万tokens
- Qwen-Plus: 免费

价格：
- 完全免费（有额度）
- 超出后：¥0.004/1K tokens

质量：
- 中文能力：⭐⭐⭐⭐⭐
- 电商场景：⭐⭐⭐⭐⭐

申请：
1. https://dashscope.aliyun.com/
2. 注册阿里云账号
3. 获取API Key

使用：
pip install dashscope
```

**示例代码**：
```python
import dashscope

dashscope.api_key = 'YOUR_API_KEY'

response = dashscope.Generation.call(
    model='qwen-plus',
    prompt='生成女装带货文案...'
)

print(response.output.text)
```

---

### 3. 百度文心一言 ⭐⭐⭐⭐

```
免费额度：
- 每天10万tokens

价格：
- 免费版够用
- 付费：¥0.012/1K tokens

申请：
https://cloud.baidu.com/product/wenxinworkshop
```

---

### 4. 豆包/字节跳动 ⭐⭐⭐⭐

```
免费额度：
- 每天大量额度

申请：
https://www.volcengine.com/product/doubao
```

---

## 🎬 免费视频处理方案

### FFmpeg (完全免费)

```bash
# Mac安装
brew install ffmpeg

# 不需要额外配置，直接用
```

**常用功能**：
```bash
# 合并视频
ffmpeg -i input1.mp4 -i input2.mp4 -filter_complex concat output.mp4

# 添加文字
ffmpeg -i input.mp4 -vf "drawtext=text='29.9元'" output.mp4

# 添加音频
ffmpeg -i video.mp4 -i audio.mp3 -c:v copy output.mp4

# 调整速度
ffmpeg -i input.mp4 -filter:v "setpts=0.8*PTS" output.mp4
```

### MoviePy (Python库，免费)

```python
pip install moviepy

from moviepy.editor import *

# 简单剪辑
clip1 = VideoFileClip("video1.mp4").subclip(0, 10)
clip2 = VideoFileClip("video2.mp4").subclip(5, 15)

final = concatenate_videoclips([clip1, clip2])
final.write_videofile("output.mp4")
```

---

## 🎙️ 免费语音处理

### 1. Whisper (OpenAI开源，完全免费)

```bash
pip install openai-whisper

# 使用
whisper video.mp4 --model medium --language zh
```

### 2. Edge TTS (微软，完全免费)

```python
pip install edge-tts

import edge_tts
import asyncio

async def generate_voice(text):
    tts = edge_tts.Communicate(text, "zh-CN-XiaoxiaoNeural")
    await tts.save("output.mp3")

asyncio.run(generate_voice("这件裙子只要29.9"))
```

**音色选择**：
- `zh-CN-XiaoxiaoNeural` - 女声，温柔
- `zh-CN-YunxiNeural` - 男声
- `zh-CN-YunyangNeural` - 新闻播音

---

## 📥 免费视频下载

### yt-dlp (支持快手，免费)

```bash
pip install yt-dlp

# 下载快手视频
yt-dlp "https://v.kuaishou.com/xxxxx"

# 批量下载
yt-dlp -a urls.txt
```

---

## 🎨 推荐技术栈（全部免费）

```yaml
AI文案生成:
  - Gemini API (免费额度大)
  - 备选: 通义千问

视频处理:
  - FFmpeg (命令行)
  - MoviePy (Python库)

语音处理:
  - Whisper (语音识别)
  - Edge TTS (文字转语音)

视频下载:
  - yt-dlp

数据库:
  - SQLite (零配置)

后端:
  - Python FastAPI
  - 或 Java Spring Boot (你熟悉)

前端:
  - 简单HTML + JavaScript

部署:
  - 本地运行 (Mac M1 Pro)
```

---

## 🚀 快速开始（今晚30分钟）

### Step 1: 获取Gemini API Key

```bash
# 1. 访问 https://aistudio.google.com/app/apikey
# 2. 登录Google账号
# 3. 点击"Create API Key"
# 4. 复制API Key
```

### Step 2: 安装依赖

```bash
# 基础工具
brew install ffmpeg

# Python库
pip install google-generativeai moviepy openai-whisper edge-tts yt-dlp
```

### Step 3: 测试AI文案生成

```python
# test_gemini.py
import google.generativeai as genai

genai.configure(api_key='YOUR_API_KEY')
model = genai.GenerativeModel('gemini-1.5-flash')

prompt = """
你是快手女装带货文案专家。

商品信息：
- 品类：连衣裙
- 价格：29.9元
- 卖点：显瘦、百搭、舒适

生成3个20秒的带货文案，要求：
1. 开头3秒有价格冲击
2. 中间突出卖点
3. 结尾引导购买

每个文案格式：
[0-3秒] ...
[3-15秒] ...
[15-20秒] ...
"""

response = model.generate_content(prompt)
print(response.text)
```

**运行**：
```bash
python test_gemini.py
```

---

## 💰 成本分析

### 开发成本
- 你的时间：2周业余时间
- 金钱：¥0

### 运营成本（前期）
```
AI API: ¥0 (用免费额度)
FFmpeg: ¥0 (开源)
Whisper: ¥0 (开源)
Edge TTS: ¥0 (免费)
服务器: ¥0 (本地运行)

总计: ¥0
```

### 运营成本（规模化后）
```
假设每天生成10条视频：

Gemini API:
- 每条文案约500 tokens
- 10条 = 5000 tokens/天
- 月用量: 150K tokens
- 免费额度够用！

如果超出免费额度：
- Gemini: $0.075/百万tokens
- 每月成本: 约$0.01 = ¥0.07

仍然几乎免费！
```

---

## 🛠️ 核心代码框架

### 1. AI文案生成器

```python
# script_generator.py
import google.generativeai as genai
from typing import List, Dict

class ScriptGenerator:
    def __init__(self, api_key: str):
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-1.5-flash')

    def generate_scripts(self, product_info: Dict, num: int = 3) -> List[str]:
        """生成多个文案变体"""

        prompt = f"""
你是快手女装带货文案专家。

商品信息：
- 品类：{product_info['category']}
- 价格：{product_info['price']}元
- 卖点：{product_info['features']}

生成{num}个不同风格的20秒带货文案：
1. 价格冲击型
2. 对比种草型
3. 场景穿搭型

每个文案格式：
【文案X - 风格名】
[0-3秒] ...
[3-15秒] ...
[15-20秒] ...
配音文本：...
        """

        response = self.model.generate_content(prompt)
        return self._parse_scripts(response.text)

    def _parse_scripts(self, text: str) -> List[str]:
        """解析AI返回的文案"""
        # 简单分割
        scripts = text.split('【文案')
        return [s.strip() for s in scripts if s.strip()]

# 使用示例
generator = ScriptGenerator(api_key='YOUR_KEY')
scripts = generator.generate_scripts({
    'category': '连衣裙',
    'price': 29.9,
    'features': '显瘦、百搭、舒适'
})

for script in scripts:
    print(script)
    print('-' * 50)
```

### 2. 视频分析器

```python
# video_analyzer.py
import whisper
import google.generativeai as genai

class VideoAnalyzer:
    def __init__(self, gemini_key: str):
        self.whisper_model = whisper.load_model("medium")
        genai.configure(api_key=gemini_key)
        self.gemini = genai.GenerativeModel('gemini-1.5-flash')

    def analyze_video(self, video_path: str) -> Dict:
        """分析视频内容"""

        # 1. 提取文案
        transcript = self.whisper_model.transcribe(
            video_path,
            language='zh'
        )

        # 2. AI分析结构
        analysis_prompt = f"""
分析这个女装带货视频的文案：

{transcript['text']}

提取：
1. 开头钩子（0-3秒说了什么）
2. 核心卖点（3-15秒）
3. 价格信息
4. 行动号召（15-20秒）

JSON格式输出
        """

        response = self.gemini.generate_content(analysis_prompt)

        return {
            'transcript': transcript['text'],
            'analysis': response.text
        }
```

### 3. 自动剪辑器

```python
# auto_editor.py
from moviepy.editor import *
import edge_tts
import asyncio

class AutoEditor:
    async def create_video(self, materials: List[str], script: Dict) -> str:
        """自动生成视频"""

        # 1. 加载素材
        clips = [VideoFileClip(m) for m in materials]

        # 2. 剪辑（简单拼接）
        intro = clips[0].subclip(0, 3)  # 前3秒
        body = concatenate_videoclips([
            c.subclip(0, 4) for c in clips[1:4]
        ])  # 中间12秒
        outro = clips[-1].subclip(0, 5)  # 结尾5秒

        final_video = concatenate_videoclips([intro, body, outro])

        # 3. 生成配音
        audio_path = await self._generate_voice(script['tts_text'])
        audio = AudioFileClip(audio_path)

        # 4. 合并音频
        final_video = final_video.set_audio(audio)

        # 5. 添加字幕（可选）
        # final_video = self._add_subtitles(final_video, script)

        # 6. 导出
        output_path = f"output_{int(time.time())}.mp4"
        final_video.write_videofile(
            output_path,
            codec='libx264',
            audio_codec='aac'
        )

        return output_path

    async def _generate_voice(self, text: str) -> str:
        """生成配音"""
        output = f"voice_{int(time.time())}.mp3"

        tts = edge_tts.Communicate(
            text,
            "zh-CN-XiaoxiaoNeural",
            rate="+15%"
        )

        await tts.save(output)
        return output
```

### 4. 完整工作流

```python
# workflow.py
from script_generator import ScriptGenerator
from video_analyzer import VideoAnalyzer
from auto_editor import AutoEditor
import asyncio

class VideoWorkflow:
    def __init__(self, gemini_key: str):
        self.script_gen = ScriptGenerator(gemini_key)
        self.analyzer = VideoAnalyzer(gemini_key)
        self.editor = AutoEditor()

    async def process_product(self, product_info: Dict, materials: List[str]):
        """处理一个商品"""

        print("📝 生成文案...")
        scripts = self.script_gen.generate_scripts(product_info, num=3)

        print("🎬 自动剪辑...")
        videos = []
        for script in scripts:
            video_path = await self.editor.create_video(materials, script)
            videos.append(video_path)
            print(f"✅ 生成视频: {video_path}")

        return videos

# 使用
async def main():
    workflow = VideoWorkflow(gemini_key='YOUR_KEY')

    product = {
        'category': '连衣裙',
        'price': 29.9,
        'features': '显瘦、百搭、舒适'
    }

    materials = [
        'video1.mp4',
        'video2.mp4',
        'video3.mp4',
        'video4.mp4',
        'video5.mp4'
    ]

    videos = await workflow.process_product(product, materials)
    print(f"\n✅ 完成！生成了{len(videos)}个视频")

if __name__ == '__main__':
    asyncio.run(main())
```

---

## 📊 实际效果预估

### 使用免费API的限制

**Gemini免费版**：
- 每分钟15次请求
- 每天1500次请求

**实际能做什么**：
```
每次生成3个文案 = 1次请求
每天可生成: 1500次 × 3 = 4500个文案

实际需要: 每天10条视频 = 10次请求

结论: 免费额度完全够用！
```

### 性能测试

```
Mac M1 Pro处理速度:

1. 文案生成: 5秒/次 (Gemini API)
2. 视频下载: 30秒/条
3. 语音识别: 20秒/条 (Whisper)
4. 配音生成: 5秒/条 (Edge TTS)
5. 视频剪辑: 60秒/条 (FFmpeg)

总计: 约2分钟/条视频

每天10条 = 20分钟机器运行时间
```

---

## 🎯 总结

### 优势
✅ 完全免费（至少前期）
✅ 无需安装大模型
✅ API质量高
✅ 开发简单
✅ Mac M1 Pro性能足够

### 劣势
⚠️ 依赖网络
⚠️ 有API调用限制
⚠️ 敏感词审核（国内API）

### 建议
1. **先用Gemini免费版** 验证流程
2. **跑通业务** 开始赚钱
3. **如果每月赚>3000元** 再考虑付费API提效
4. **或者** 到时候再装本地模型

---

## 下一步

**我现在给你**：

选项A：**完整代码包** (可立即运行)
- 包含上面所有模块
- 配置文件
- 使用文档

选项B：**Java版本** (你更熟悉)
- Spring Boot后端
- 调用Python脚本处理视频
- Web界面管理

选项C：**极简MVP** (今晚可用)
- 只做AI文案生成
- 其他手动

你选哪个？