const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

/**
 * 带登录认证的账号分析器
 * 支持Cookie登录、手动登录等方式
 */
class AuthAccountAnalyzer {
    constructor(options = {}) {
        this.browser = null;
        this.page = null;
        this.context = null;
        this.cookiesFile = options.cookiesFile || './cookies.json';
        this.headless = options.headless !== undefined ? options.headless : false;
    }

    async init() {
        console.log('初始化浏览器...');
        this.browser = await chromium.launch({
            headless: this.headless,
            args: [
                '--start-maximized',
                '--disable-blink-features=AutomationControlled'
            ]
        });

        const contextOptions = {
            viewport: { width: 1920, height: 1080 },
            userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
            locale: 'zh-CN'
        };

        // 如果存在Cookie文件，加载它
        if (fs.existsSync(this.cookiesFile)) {
            console.log('发现已保存的Cookie，正在加载...');
            const cookies = JSON.parse(fs.readFileSync(this.cookiesFile, 'utf-8'));
            contextOptions.storageState = { cookies };
        }

        this.context = await this.browser.newContext(contextOptions);

        // 隐藏自动化特征
        await this.context.addInitScript(() => {
            Object.defineProperty(navigator, 'webdriver', {
                get: () => undefined
            });
        });

        this.page = await this.context.newPage();
    }

    /**
     * 手动登录模式
     * 打开浏览器让用户手动登录，然后保存Cookie
     */
    async manualLogin(url) {
        console.log('\n=== 手动登录模式 ===');
        console.log('1. 浏览器将自动打开');
        console.log('2. 请手动完成登录');
        console.log('3. 登录成功后，在终端按回车键继续\n');

        await this.page.goto(url);

        // 等待用户按回车
        await this.waitForUserInput();

        // 保存Cookie
        await this.saveCookies();
        console.log('✓ Cookie已保存\n');
    }

    /**
     * 等待用户输入
     */
    async waitForUserInput() {
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        return new Promise(resolve => {
            rl.question('登录完成后按回车键继续...', () => {
                rl.close();
                resolve();
            });
        });
    }

    /**
     * 保存Cookie到文件
     */
    async saveCookies() {
        const cookies = await this.context.cookies();
        fs.writeFileSync(this.cookiesFile, JSON.stringify(cookies, null, 2));
        console.log(`Cookie已保存到: ${this.cookiesFile}`);
    }

    /**
     * 分析快手账号（带登录）
     */
    async analyzeKuaishou(url) {
        console.log(`\n开始分析快手账号: ${url}\n`);

        await this.page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });

        // 检查是否需要验证
        await this.page.waitForTimeout(3000);

        const needsVerification = await this.page.evaluate(() => {
            return document.body.innerText.includes('安全验证') ||
                   document.body.innerText.includes('请完成验证');
        });

        if (needsVerification) {
            console.log('⚠️  检测到安全验证，请手动完成...');
            await this.waitForUserInput();
        }

        // 提取账号数据
        const accountData = await this.page.evaluate(() => {
            const data = {
                platform: 'kuaishou',
                url: window.location.href,
                timestamp: new Date().toISOString()
            };

            // 从页面DOM中提取
            try {
                // 用户名
                const usernameEl = document.querySelector('[class*="username"]') ||
                                  document.querySelector('[class*="name"]');
                if (usernameEl) data.username = usernameEl.innerText.trim();

                // 粉丝数
                const fansEl = document.querySelector('[class*="fan"]');
                if (fansEl) data.fans = fansEl.innerText.trim();

                // 获赞数
                const likesEl = document.querySelector('[class*="like"]');
                if (likesEl) data.likes = likesEl.innerText.trim();

                // 作品数
                const worksEl = document.querySelector('[class*="photo"]');
                if (worksEl) data.works = worksEl.innerText.trim();

                // 简介
                const descEl = document.querySelector('[class*="profile"]') ||
                              document.querySelector('[class*="desc"]');
                if (descEl) data.description = descEl.innerText.trim();

                // 从文本中提取（备用方案）
                const bodyText = document.body.innerText;

                if (!data.fans) {
                    const fansMatch = bodyText.match(/([\d.万千亿]+)\s*粉丝/i);
                    if (fansMatch) data.fans = fansMatch[1];
                }

                if (!data.likes) {
                    const likesMatch = bodyText.match(/([\d.万千亿]+)\s*获赞/i);
                    if (likesMatch) data.likes = likesMatch[1];
                }

                if (!data.works) {
                    const worksMatch = bodyText.match(/([\d]+)\s*作品/i);
                    if (worksMatch) data.works = worksMatch[1];
                }

                // 提取视频列表
                data.videos = [];
                const videoCards = document.querySelectorAll('[class*="video-card"]');
                videoCards.forEach((card, index) => {
                    if (index < 10) { // 只取前10个
                        const video = {};

                        // 视频标题
                        const titleEl = card.querySelector('[class*="title"]');
                        if (titleEl) video.title = titleEl.innerText.trim();

                        // 播放量
                        const playEl = card.querySelector('[class*="play"]');
                        if (playEl) video.plays = playEl.innerText.trim();

                        // 点赞数
                        const likeEl = card.querySelector('[class*="like"]');
                        if (likeEl) video.likes = likeEl.innerText.trim();

                        if (Object.keys(video).length > 0) {
                            data.videos.push(video);
                        }
                    }
                });

            } catch (error) {
                console.error('DOM提取失败:', error);
            }

            return data;
        });

        // 截图
        const timestamp = Date.now();
        const screenshotPath = `./screenshot_${timestamp}.png`;
        await this.page.screenshot({
            path: screenshotPath,
            fullPage: true
        });

        console.log('\n=== 账号分析结果 ===\n');
        console.log(`用户名: ${accountData.username || '未获取'}`);
        console.log(`粉丝数: ${accountData.fans || '未获取'}`);
        console.log(`获赞数: ${accountData.likes || '未获取'}`);
        console.log(`作品数: ${accountData.works || '未获取'}`);
        console.log(`简介: ${accountData.description || '未获取'}`);

        if (accountData.videos && accountData.videos.length > 0) {
            console.log(`\n近期作品 (${accountData.videos.length}个):`);
            accountData.videos.forEach((video, index) => {
                console.log(`  ${index + 1}. ${video.title || '无标题'}`);
                console.log(`     播放: ${video.plays || '?'} | 点赞: ${video.likes || '?'}`);
            });
        }

        console.log(`\n截图已保存: ${screenshotPath}`);

        return accountData;
    }

    /**
     * 通用分析接口
     */
    async analyze(url, skipLogin = false) {
        if (!this.browser) {
            await this.init();
        }

        // 如果没有保存的Cookie且不跳过登录，进入手动登录模式
        if (!fs.existsSync(this.cookiesFile) && !skipLogin) {
            await this.manualLogin(url);
        }

        let result;
        if (url.includes('kuaishou.com')) {
            result = await this.analyzeKuaishou(url);
        } else if (url.includes('douyin.com')) {
            // TODO: 实现抖音分析
            console.log('抖音分析功能开发中...');
        } else {
            throw new Error('不支持的平台');
        }

        return result;
    }

    async close() {
        if (this.browser) {
            await this.browser.close();
        }
    }
}

// 命令行工具
async function main() {
    const args = process.argv.slice(2);
    const url = args[0];

    if (!url) {
        console.log('用法: node account_analyzer_with_auth.js <URL> [选项]');
        console.log('\n选项:');
        console.log('  --login        强制进入手动登录模式');
        console.log('  --clear        清除已保存的Cookie');
        console.log('\n示例:');
        console.log('  node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx');
        console.log('  node account_analyzer_with_auth.js https://v.kuaishou.com/xxxxx --login');
        process.exit(1);
    }

    const forceLogin = args.includes('--login');
    const clearCookies = args.includes('--clear');

    if (clearCookies) {
        const cookiesFile = './cookies.json';
        if (fs.existsSync(cookiesFile)) {
            fs.unlinkSync(cookiesFile);
            console.log('✓ Cookie已清除');
        }
        process.exit(0);
    }

    const analyzer = new AuthAccountAnalyzer({ headless: false });

    try {
        if (forceLogin) {
            await analyzer.init();
            await analyzer.manualLogin(url);
        }

        const result = await analyzer.analyze(url, forceLogin);

        // 保存结果
        const timestamp = Date.now();
        const filename = `analysis_${timestamp}.json`;
        fs.writeFileSync(filename, JSON.stringify(result, null, 2), 'utf-8');
        console.log(`\n✓ 分析结果已保存: ${filename}\n`);

    } catch (error) {
        console.error('\n✗ 分析失败:', error.message);
        console.error(error.stack);
    } finally {
        await analyzer.close();
    }
}

if (require.main === module) {
    main();
}

module.exports = AuthAccountAnalyzer;
