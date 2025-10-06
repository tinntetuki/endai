const { chromium } = require('playwright');

/**
 * 通用短视频账号分析器
 * 支持快手、抖音等平台
 */
class AccountAnalyzer {
    constructor() {
        this.browser = null;
        this.page = null;
    }

    async init() {
        this.browser = await chromium.launch({
            headless: false, // 设为 false 可以看到浏览器操作过程
            args: ['--start-maximized']
        });
        const context = await this.browser.newContext({
            viewport: { width: 1920, height: 1080 },
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
        });
        this.page = await context.newPage();
    }

    /**
     * 分析快手账号
     */
    async analyzeKuaishou(url) {
        console.log(`\n开始分析快手账号: ${url}\n`);

        await this.page.goto(url, { waitUntil: 'networkidle' });

        // 等待页面加载
        await this.page.waitForTimeout(3000);

        try {
            // 尝试提取账号信息
            const accountData = await this.page.evaluate(() => {
                const data = {
                    platform: 'kuaishou',
                    url: window.location.href,
                    timestamp: new Date().toISOString()
                };

                // 尝试多种选择器提取数据
                // 方法1: 从页面文本中提取
                const bodyText = document.body.innerText;

                // 提取粉丝数
                const fansMatch = bodyText.match(/粉丝[：:]\s*([\d.万千亿]+)/i) ||
                                 bodyText.match(/([\d.万千亿]+)\s*粉丝/i);
                if (fansMatch) data.fans = fansMatch[1];

                // 提取获赞数
                const likesMatch = bodyText.match(/获赞[：:]\s*([\d.万千亿]+)/i) ||
                                  bodyText.match(/([\d.万千亿]+)\s*获赞/i);
                if (likesMatch) data.likes = likesMatch[1];

                // 提取作品数
                const worksMatch = bodyText.match(/作品[：:]\s*([\d]+)/i) ||
                                  bodyText.match(/([\d]+)\s*作品/i);
                if (worksMatch) data.works = worksMatch[1];

                // 提取用户名
                const titleEl = document.querySelector('title');
                if (titleEl) {
                    const titleMatch = titleEl.innerText.match(/(.+?)的快手/);
                    if (titleMatch) data.username = titleMatch[1];
                }

                // 方法2: 尝试从脚本标签中提取JSON数据
                const scripts = document.querySelectorAll('script');
                for (let script of scripts) {
                    const text = script.innerText;

                    // 查找包含用户数据的JSON
                    if (text.includes('window.__INITIAL_STATE__')) {
                        try {
                            const match = text.match(/window\.__INITIAL_STATE__\s*=\s*({.*?});/s);
                            if (match) {
                                const jsonData = JSON.parse(match[1]);
                                data.rawData = jsonData;

                                // 尝试从JSON中提取结构化数据
                                if (jsonData.userInfo) {
                                    data.username = jsonData.userInfo.userName || data.username;
                                    data.fans = jsonData.userInfo.fan || data.fans;
                                    data.works = jsonData.userInfo.photoCount || data.works;
                                    data.likes = jsonData.userInfo.liked || data.likes;
                                    data.description = jsonData.userInfo.profile;
                                }
                            }
                        } catch (e) {
                            console.log('JSON解析失败:', e.message);
                        }
                    }
                }

                // 提取视频列表
                data.videos = [];
                const videoElements = document.querySelectorAll('[class*="video"], [class*="item"]');

                return data;
            });

            // 截图保存
            const timestamp = Date.now();
            await this.page.screenshot({
                path: `./screenshot_kuaishou_${timestamp}.png`,
                fullPage: true
            });

            console.log('\n=== 账号分析结果 ===\n');
            console.log(`平台: ${accountData.platform}`);
            console.log(`用户名: ${accountData.username || '未获取'}`);
            console.log(`粉丝数: ${accountData.fans || '未获取'}`);
            console.log(`获赞数: ${accountData.likes || '未获取'}`);
            console.log(`作品数: ${accountData.works || '未获取'}`);
            console.log(`简介: ${accountData.description || '未获取'}`);
            console.log(`\n截图已保存: screenshot_kuaishou_${timestamp}.png`);

            if (accountData.rawData) {
                console.log('\n=== 原始数据 ===');
                console.log(JSON.stringify(accountData.rawData, null, 2));
            }

            return accountData;

        } catch (error) {
            console.error('分析过程出错:', error);
            throw error;
        }
    }

    /**
     * 分析抖音账号
     */
    async analyzeDouyin(url) {
        console.log(`\n开始分析抖音账号: ${url}\n`);

        await this.page.goto(url, { waitUntil: 'networkidle' });
        await this.page.waitForTimeout(3000);

        const accountData = await this.page.evaluate(() => {
            const data = {
                platform: 'douyin',
                url: window.location.href,
                timestamp: new Date().toISOString()
            };

            const bodyText = document.body.innerText;

            // 抖音的数据提取逻辑
            const fansMatch = bodyText.match(/([\d.万千亿]+)\s*粉丝/i);
            if (fansMatch) data.fans = fansMatch[1];

            const likesMatch = bodyText.match(/([\d.万千亿]+)\s*获赞/i);
            if (likesMatch) data.likes = likesMatch[1];

            return data;
        });

        const timestamp = Date.now();
        await this.page.screenshot({
            path: `./screenshot_douyin_${timestamp}.png`,
            fullPage: true
        });

        console.log('\n=== 抖音账号分析结果 ===\n');
        console.log(JSON.stringify(accountData, null, 2));

        return accountData;
    }

    /**
     * 智能识别平台并分析
     */
    async analyze(url) {
        if (!this.browser) {
            await this.init();
        }

        let result;
        if (url.includes('kuaishou.com')) {
            result = await this.analyzeKuaishou(url);
        } else if (url.includes('douyin.com')) {
            result = await this.analyzeDouyin(url);
        } else {
            throw new Error('不支持的平台，目前仅支持快手和抖音');
        }

        return result;
    }

    async close() {
        if (this.browser) {
            await this.browser.close();
        }
    }
}

// 主函数
async function main() {
    const url = process.argv[2];

    if (!url) {
        console.log('用法: node account_analyzer.js <账号URL>');
        console.log('示例: node account_analyzer.js https://v.kuaishou.com/xxxxx');
        process.exit(1);
    }

    const analyzer = new AccountAnalyzer();

    try {
        const result = await analyzer.analyze(url);

        // 保存结果到JSON文件
        const fs = require('fs');
        const timestamp = Date.now();
        const filename = `analysis_${timestamp}.json`;
        fs.writeFileSync(filename, JSON.stringify(result, null, 2));
        console.log(`\n分析结果已保存到: ${filename}`);

    } catch (error) {
        console.error('分析失败:', error);
    } finally {
        await analyzer.close();
    }
}

// 如果直接运行此文件
if (require.main === module) {
    main();
}

module.exports = AccountAnalyzer;
