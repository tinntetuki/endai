#!/bin/bash

# 测试 AI 文案生成功能
# 注意：需要先登录获取 token，或者在系统中设置测试 API Key

BASE_URL="http://localhost:82"

echo "============================================"
echo "测试 Snowy AI 文案生成系统"
echo "============================================"
echo ""

# 测试 1: 价格对比型文案
echo "📝 测试 1: 价格对比型文案 (低价爆款)"
echo "--------------------------------------------"
curl -X POST "${BASE_URL}/ai/script/generate" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "productId": 1001,
    "productName": "法式复古连衣裙",
    "productFeatures": "收腰显瘦，优质雪纺面料，法式复古设计",
    "templateType": "price_comparison",
    "price": "39.9",
    "originalPrice": "199"
  }' | jq .

echo ""
echo "--------------------------------------------"

# 测试 2: 场景种草型文案
echo "📝 测试 2: 场景种草型文案 (约会穿搭)"
echo "--------------------------------------------"
curl -X POST "${BASE_URL}/ai/script/generate" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "productId": 1002,
    "productName": "温柔风针织开衫",
    "productFeatures": "软糯针织，温柔显气质，微透薄款",
    "templateType": "scene_planting",
    "scene": "约会"
  }' | jq .

echo ""
echo "--------------------------------------------"

# 测试 3: 批量生成文案
echo "📝 测试 3: 批量生成文案 (生成 5 个变体)"
echo "--------------------------------------------"
curl -X POST "${BASE_URL}/ai/script/batchGenerate?count=5" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "productId": 1003,
    "productName": "高腰阔腿裤",
    "productFeatures": "显高显瘦，遮肉百搭，高腰设计",
    "category": "裤子"
  }' | jq .

echo ""
echo "============================================"
echo "测试完成！"
echo ""
echo "💡 提示："
echo "1. 需要先登录系统获取 Authorization token"
echo "2. 或者配置 ModelScope API Key 到环境变量"
echo "   export MODELSCOPE_API_KEY=your_api_key"
echo "3. 访问 http://localhost:81 登录系统"
echo "   默认账号: superAdmin / 123456"
echo "============================================"
