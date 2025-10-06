-- ================================================
-- 女装带货自动化系统 - 数据库初始化脚本
-- ================================================

-- 1. 启用pgvector扩展 (用于AI文案向量检索)
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. 创建新数据库 (如果需要独立数据库)
-- CREATE DATABASE snowy_video WITH ENCODING='UTF8';
-- \c snowy_video;

-- 或使用现有的dev_db
-- 已连接到 dev_db

-- ================================================
-- 商品管理模块
-- ================================================

-- 商品表
CREATE TABLE IF NOT EXISTS product (
    id                  BIGSERIAL PRIMARY KEY,
    name                VARCHAR(200) NOT NULL,
    price               DECIMAL(10,2) NOT NULL,
    commission_rate     DECIMAL(5,2) NOT NULL,
    category            VARCHAR(50) NOT NULL,
    kuaishou_link       VARCHAR(500),
    cover_image         VARCHAR(500),
    detail_images       TEXT,
    tags                VARCHAR(500),
    target_audience     VARCHAR(100),
    season              VARCHAR(20),
    style               VARCHAR(100),
    status              INTEGER DEFAULT 0,
    is_viral            BOOLEAN DEFAULT FALSE,
    video_count         INTEGER DEFAULT 0,
    total_views         BIGINT DEFAULT 0,
    total_sales         INTEGER DEFAULT 0,
    remark              TEXT,
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE,
    tenant_id           BIGINT
);

COMMENT ON TABLE product IS '商品信息表';
COMMENT ON COLUMN product.status IS '状态: 0-待用 1-使用中 2-已下架';

CREATE INDEX idx_product_category ON product(category);
CREATE INDEX idx_product_status ON product(status);
CREATE INDEX idx_product_is_viral ON product(is_viral);
CREATE INDEX idx_product_create_time ON product(create_time DESC);

-- ================================================
-- AI文案模块
-- ================================================

-- 文案表
CREATE TABLE IF NOT EXISTS script (
    id                  BIGSERIAL PRIMARY KEY,
    product_id          BIGINT,
    product_name        VARCHAR(200),
    content             TEXT NOT NULL,
    style               VARCHAR(50),
    duration            INTEGER,
    ai_model            VARCHAR(50),
    prompt_template_id  BIGINT,
    quality_score       INTEGER,
    status              INTEGER DEFAULT 0,
    is_viral            BOOLEAN DEFAULT FALSE,
    used_count          INTEGER DEFAULT 0,
    avg_views           BIGINT DEFAULT 0,
    avg_conversion      DECIMAL(5,2) DEFAULT 0,
    embedding           VECTOR(1536),
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE,
    tenant_id           BIGINT
);

COMMENT ON TABLE script IS 'AI文案表';
COMMENT ON COLUMN script.status IS '状态: 0-草稿 1-待审核 2-已通过 3-已使用';
COMMENT ON COLUMN script.embedding IS '文案向量(用于RAG检索)';

CREATE INDEX idx_script_product_id ON script(product_id);
CREATE INDEX idx_script_style ON script(style);
CREATE INDEX idx_script_status ON script(status);
CREATE INDEX idx_script_is_viral ON script(is_viral);
CREATE INDEX idx_script_create_time ON script(create_time DESC);

-- 向量索引 (用于相似度搜索)
CREATE INDEX idx_script_embedding ON script
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- Prompt模板表
CREATE TABLE IF NOT EXISTS prompt_template (
    id                  BIGSERIAL PRIMARY KEY,
    name                VARCHAR(100) NOT NULL,
    template_content    TEXT NOT NULL,
    variables           VARCHAR(500),
    category            VARCHAR(50),
    scene               VARCHAR(100),
    version             VARCHAR(20) DEFAULT 'v1.0',
    is_active           BOOLEAN DEFAULT TRUE,
    use_count           INTEGER DEFAULT 0,
    avg_score           DECIMAL(5,2),
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE,
    tenant_id           BIGINT
);

COMMENT ON TABLE prompt_template IS 'Prompt模板表';

CREATE INDEX idx_template_category ON prompt_template(category);
CREATE INDEX idx_template_is_active ON prompt_template(is_active);

-- AI调用日志表
CREATE TABLE IF NOT EXISTS ai_call_log (
    id                  BIGSERIAL PRIMARY KEY,
    api_provider        VARCHAR(50) NOT NULL,
    model_name          VARCHAR(50),
    biz_type            VARCHAR(50),
    biz_id              BIGINT,
    prompt              TEXT,
    response            TEXT,
    input_tokens        INTEGER,
    output_tokens       INTEGER,
    cost                DECIMAL(10,4),
    status              INTEGER DEFAULT 1,
    error_msg           TEXT,
    duration            INTEGER,
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    tenant_id           BIGINT
);

COMMENT ON TABLE ai_call_log IS 'AI调用日志表';
COMMENT ON COLUMN ai_call_log.status IS '状态: 1-成功 2-失败';

CREATE INDEX idx_ai_log_provider ON ai_call_log(api_provider);
CREATE INDEX idx_ai_log_biz ON ai_call_log(biz_type, biz_id);
CREATE INDEX idx_ai_log_create_time ON ai_call_log(create_time DESC);

-- ================================================
-- 视频管理模块
-- ================================================

-- 视频表
CREATE TABLE IF NOT EXISTS video (
    id                  BIGSERIAL PRIMARY KEY,
    title               VARCHAR(200) NOT NULL,
    cover_url           VARCHAR(500),
    video_url           VARCHAR(500),
    duration            INTEGER,
    product_id          BIGINT,
    script_id           BIGINT,
    script_content      TEXT,
    material_ids        VARCHAR(500),
    status              INTEGER DEFAULT 0,
    publish_platform    VARCHAR(50) DEFAULT 'kuaishou',
    publish_time        TIMESTAMP,
    kuaishou_video_id   VARCHAR(100),
    view_count          BIGINT DEFAULT 0,
    like_count          BIGINT DEFAULT 0,
    comment_count       BIGINT DEFAULT 0,
    share_count         BIGINT DEFAULT 0,
    product_click       INTEGER DEFAULT 0,
    conversion_count    INTEGER DEFAULT 0,
    is_viral            BOOLEAN DEFAULT FALSE,
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE,
    tenant_id           BIGINT
);

COMMENT ON TABLE video IS '视频信息表';
COMMENT ON COLUMN video.status IS '状态: 0-草稿 1-待审 2-待发布 3-已发布 4-已下架';

CREATE INDEX idx_video_product_id ON video(product_id);
CREATE INDEX idx_video_script_id ON video(script_id);
CREATE INDEX idx_video_status ON video(status);
CREATE INDEX idx_video_publish_time ON video(publish_time DESC);
CREATE INDEX idx_video_is_viral ON video(is_viral);

-- 视频素材表
CREATE TABLE IF NOT EXISTS material (
    id                  BIGSERIAL PRIMARY KEY,
    name                VARCHAR(200) NOT NULL,
    file_url            VARCHAR(500) NOT NULL,
    file_type           VARCHAR(20),
    file_size           BIGINT,
    duration            INTEGER,
    category            VARCHAR(50),
    tags                VARCHAR(500),
    use_count           INTEGER DEFAULT 0,
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE,
    tenant_id           BIGINT
);

COMMENT ON TABLE material IS '视频素材表';

CREATE INDEX idx_material_category ON material(category);
CREATE INDEX idx_material_file_type ON material(file_type);

-- 视频数据历史表
CREATE TABLE IF NOT EXISTS video_data_history (
    id                  BIGSERIAL PRIMARY KEY,
    video_id            BIGINT NOT NULL,
    view_count          BIGINT DEFAULT 0,
    like_count          BIGINT DEFAULT 0,
    comment_count       BIGINT DEFAULT 0,
    share_count         BIGINT DEFAULT 0,
    product_click       INTEGER DEFAULT 0,
    conversion_count    INTEGER DEFAULT 0,
    view_increment      INTEGER DEFAULT 0,
    snapshot_time       TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE video_data_history IS '视频数据历史表';

CREATE INDEX idx_history_video_id ON video_data_history(video_id);
CREATE INDEX idx_history_snapshot_time ON video_data_history(snapshot_time DESC);

-- ================================================
-- 任务调度模块
-- ================================================

-- 定时任务表
CREATE TABLE IF NOT EXISTS scheduled_task (
    id                  BIGSERIAL PRIMARY KEY,
    task_name           VARCHAR(100) NOT NULL,
    task_type           VARCHAR(50) NOT NULL,
    cron_expression     VARCHAR(100),
    params              TEXT,
    status              INTEGER DEFAULT 1,
    last_execute_time   TIMESTAMP,
    next_execute_time   TIMESTAMP,
    execute_count       INTEGER DEFAULT 0,
    success_count       INTEGER DEFAULT 0,
    fail_count          INTEGER DEFAULT 0,
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE,
    tenant_id           BIGINT
);

COMMENT ON TABLE scheduled_task IS '定时任务表';
COMMENT ON COLUMN scheduled_task.status IS '状态: 0-禁用 1-启用';

CREATE INDEX idx_task_type ON scheduled_task(task_type);
CREATE INDEX idx_task_status ON scheduled_task(status);

-- 任务执行日志表
CREATE TABLE IF NOT EXISTS task_execution_log (
    id                  BIGSERIAL PRIMARY KEY,
    task_id             BIGINT NOT NULL,
    task_name           VARCHAR(100),
    execute_time        TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    duration            INTEGER,
    status              INTEGER,
    result              TEXT,
    error_msg           TEXT
);

COMMENT ON TABLE task_execution_log IS '任务执行日志表';

CREATE INDEX idx_exec_log_task_id ON task_execution_log(task_id);
CREATE INDEX idx_exec_log_time ON task_execution_log(execute_time DESC);

-- ================================================
-- 系统配置模块
-- ================================================

-- 系统配置表
CREATE TABLE IF NOT EXISTS system_config (
    id                  BIGSERIAL PRIMARY KEY,
    config_key          VARCHAR(100) NOT NULL UNIQUE,
    config_value        TEXT,
    config_type         VARCHAR(20) DEFAULT 'string',
    config_group        VARCHAR(50),
    description         VARCHAR(500),
    is_encrypted        BOOLEAN DEFAULT FALSE,
    creator             VARCHAR(64),
    create_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updater             VARCHAR(64),
    update_time         TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted             BOOLEAN DEFAULT FALSE
);

COMMENT ON TABLE system_config IS '系统配置表';

CREATE INDEX idx_config_group ON system_config(config_group);

-- 初始配置数据
INSERT INTO system_config (config_key, config_value, config_group, description) VALUES
('ai.modelscope.api_key', '', 'ai', 'ModelScope API密钥'),
('ai.gemini.api_key', '', 'ai', 'Google Gemini API密钥'),
('ai.deepseek.api_key', '', 'ai', 'DeepSeek API密钥'),
('ai.default_model', 'qwen-plus', 'ai', '默认AI模型'),
('system.auto_publish', 'false', 'system', '是否自动发布'),
('kuaishou.account_cookie', '', 'kuaishou', '快手账号Cookie')
ON CONFLICT (config_key) DO NOTHING;

-- ================================================
-- 视图创建
-- ================================================

-- 爆款文案视图
CREATE OR REPLACE VIEW v_viral_scripts AS
SELECT
    s.*,
    p.name as product_name,
    p.category
FROM script s
LEFT JOIN product p ON s.product_id = p.id
WHERE s.is_viral = TRUE AND s.deleted = FALSE
ORDER BY s.quality_score DESC;

-- 视频数据汇总视图
CREATE OR REPLACE VIEW v_video_stats AS
SELECT
    v.*,
    p.name as product_name,
    s.content as script_full_content,
    CASE
        WHEN v.view_count > 10000 THEN '爆款'
        WHEN v.view_count > 5000 THEN '优质'
        ELSE '普通'
    END as performance_level
FROM video v
LEFT JOIN product p ON v.product_id = p.id
LEFT JOIN script s ON v.script_id = s.id
WHERE v.deleted = FALSE;

-- ================================================
-- 完成
-- ================================================

SELECT 'Database initialized successfully!' as message;
SELECT 'Tables created: ' || count(*) as tables_count
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'BASE TABLE';
