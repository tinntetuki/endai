const https = require('https');

// 快手账号URL
const accountUrl = 'https://v.kuaishou.com/J3mnhlvc';

// 使用HTTPS请求获取页面内容
https.get(accountUrl, {
    headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'
    }
}, (res) => {
    let data = '';

    // 处理重定向
    if (res.statusCode === 301 || res.statusCode === 302) {
        console.log('重定向到:', res.headers.location);

        https.get(res.headers.location, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'
            }
        }, (res2) => {
            res2.on('data', (chunk) => {
                data += chunk;
            });

            res2.on('end', () => {
                console.log('\n=== 页面内容分析 ===\n');

                // 提取可能的数据
                const patterns = {
                    用户名: /"userName"\s*:\s*"([^"]+)"/,
                    粉丝数: /"fan"\s*:\s*"?(\d+)"?/,
                    关注数: /"follow"\s*:\s*"?(\d+)"?/,
                    作品数: /"photoCount"\s*:\s*"?(\d+)"?/,
                    获赞数: /"liked"\s*:\s*"?(\d+)"?/,
                    简介: /"profile"\s*:\s*"([^"]+)"/
                };

                for (const [key, pattern] of Object.entries(patterns)) {
                    const match = data.match(pattern);
                    if (match) {
                        console.log(`${key}: ${match[1]}`);
                    }
                }

                // 查找JSON数据
                const jsonMatch = data.match(/window\.__INITIAL_STATE__\s*=\s*({.*?});/s);
                if (jsonMatch) {
                    try {
                        const jsonData = JSON.parse(jsonMatch[1]);
                        console.log('\n=== 提取的结构化数据 ===\n');
                        console.log(JSON.stringify(jsonData, null, 2));
                    } catch (e) {
                        console.log('JSON解析失败');
                    }
                }

                // 输出原始HTML的前1000字符用于调试
                console.log('\n=== 页面HTML片段 ===\n');
                console.log(data.substring(0, 1000));
            });
        }).on('error', (err) => {
            console.error('请求失败:', err.message);
        });
    } else {
        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            console.log(data);
        });
    }
}).on('error', (err) => {
    console.error('请求失败:', err.message);
});
