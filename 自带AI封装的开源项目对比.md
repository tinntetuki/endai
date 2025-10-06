# 自带AI封装的Java开源项目对比 (2025)

## 🎯 核心发现

不用从零造轮子,已有多个集成AI能力的Java开源框架:

---

## 1. Spring AI Alibaba ⭐⭐⭐⭐⭐ (强烈推荐)

```yaml
官网: https://java2ai.com/
GitHub: https://github.com/alibaba/spring-ai-alibaba
文档: https://java2ai.com/docs/

定位: AI驱动的Java开发框架 (阿里官方)

技术栈:
  - Spring Boot 3.x
  - Spring AI核心
  - 阿里云百炼平台深度集成
  - 支持国内主流大模型

核心能力:
  ✅ Prompt Template管理
  ✅ ChatModel (对话模型)
  ✅ RAG检索增强
  ✅ Tool Calling (工具调用)
  ✅ AI Agent开发
  ✅ MCP模型上下文协议
  ✅ 向量数据库集成
  ✅ 事件驱动架构
  ✅ 可观测性监控

支持模型:
  - 通义千问 Qwen
  - 百度文心 ERNIE
  - 智谱 ChatGLM
  - DeepSeek
  - Moonshot

优势:
  ✅ 阿里官方维护,稳定可靠
  ✅ 深度集成Spring生态
  ✅ 支持国内所有主流模型
  ✅ 开箱即用,无需复杂配置
  ✅ 文档完善 (中文)
  ✅ 适合企业级应用
```

**快速开始**:

```xml
<!-- pom.xml -->
<dependency>
    <groupId>com.alibaba.cloud.ai</groupId>
    <artifactId>spring-ai-alibaba-starter</artifactId>
    <version>1.0.0-M3.2</version>
</dependency>
```

```java
// 使用示例
@RestController
public class AIController {

    @Autowired
    private ChatClient chatClient;

    @GetMapping("/ai/chat")
    public String chat(@RequestParam String message) {
        return chatClient.prompt()
            .user(message)
            .call()
            .content();
    }

    // RAG检索增强
    @Autowired
    private VectorStore vectorStore;

    @GetMapping("/ai/rag")
    public String ragQuery(@RequestParam String question) {
        List<Document> docs = vectorStore.similaritySearch(question);
        String context = docs.stream()
            .map(Document::getContent)
            .collect(Collectors.joining("\n"));

        return chatClient.prompt()
            .user(u -> u.text("根据以下内容回答: {context}\n问题: {question}")
                .param("context", context)
                .param("question", question))
            .call()
            .content();
    }
}
```

---

## 2. yu-ai-agent (鱼皮AI Agent) ⭐⭐⭐⭐⭐

```yaml
GitHub: https://github.com/liyupi/yu-ai-agent
作者: 编程导航-鱼皮 (知名UP主)

技术栈:
  - Spring Boot 3
  - Java 21
  - Spring AI
  - React模式智能体

项目特点:
  ✅ 2025年最新AI实战项目
  ✅ 完整的AI恋爱大师应用
  ✅ ReAct模式自主规划智能体
  ✅ 完整教程和视频讲解
  ✅ Cursor AI工具集成

覆盖技术:
  - AI大模型接入
  - Spring AI核心特性
  - Prompt工程和优化
  - RAG检索增强
  - 向量数据库
  - Tool Calling工具调用
  - MCP模型上下文协议
  - AI Agent开发 (Manas Java实现)

适合:
  ✅ 学习AI Agent开发
  ✅ 了解完整AI应用架构
  ✅ 快速上手Spring AI
  ✅ 看代码学习最佳实践
```

**代码示例** (从项目中):

```java
// AI Agent with Tools
@Component
public class LoveAdvisorAgent {

    @Autowired
    private ChatClient chatClient;

    public String advise(String situation) {
        return chatClient.prompt()
            .user(situation)
            .function("searchDatingTips", this::searchDatingTips)
            .function("analyzeEmotion", this::analyzeEmotion)
            .call()
            .content();
    }

    // Tool Function
    public String searchDatingTips(String keyword) {
        // 调用向量数据库搜索恋爱技巧
        return vectorStore.similaritySearch(keyword).toString();
    }
}
```

---

## 3. LangChain4j ⭐⭐⭐⭐

```yaml
官网: https://docs.langchain4j.dev/
GitHub: https://github.com/langchain4j/langchain4j
Stars: 7k+

定位: Java版LangChain

技术栈:
  - 纯Java实现
  - 支持Spring Boot集成
  - 模块化设计

核心能力:
  ✅ OpenAI / Azure OpenAI
  ✅ Anthropic Claude
  ✅ 本地LLM (Llama 2)
  ✅ 向量数据库 (Pinecone, Weaviate, Qdrant, Chroma)
  ✅ 文档加载&解析 (PDF, Markdown, HTML, CSV)
  ✅ Agent & Tools
  ✅ Prompt Template管理
  ✅ Agentic AI应用
  ✅ 多智能体工作流

优势:
  ✅ 功能丰富,示例多
  ✅ 不强制绑定Spring
  ✅ 更灵活自由
  ⚠️ 需要学习LangChain概念
```

**Spring Boot集成**:

```xml
<dependency>
    <groupId>dev.langchain4j</groupId>
    <artifactId>langchain4j-spring-boot-starter</artifactId>
    <version>0.36.2</version>
</dependency>
```

```java
@RestController
public class ChatController {

    @Autowired
    private ChatLanguageModel chatModel;

    @GetMapping("/chat")
    public String chat(String message) {
        return chatModel.generate(message);
    }
}
```

---

## 4. Dify (低代码AI平台) ⭐⭐⭐⭐

```yaml
官网: https://dify.ai/zh
GitHub: https://github.com/langgenius/dify
Stars: 60k+

定位: 企业级低代码AI开发平台

技术栈:
  - Python后端 (Flask)
  - React前端
  - PostgreSQL + Redis
  - 向量数据库

核心能力:
  ✅ 可视化拖拽式工作流
  ✅ Agent编排
  ✅ RAG引擎
  ✅ Prompt编辑器
  ✅ 支持100+模型
  ✅ API接口输出

适合场景:
  ✅ 快速构建AI应用原型
  ✅ 非技术人员也能用
  ✅ 可视化调试工作流
  ✅ 提供API供Java调用

使用方式:
  - 部署Dify平台
  - 可视化创建AI工作流
  - Java后端调用Dify API
```

**Java调用Dify API**:

```java
@Service
public class DifyService {

    @Value("${dify.api.url}")
    private String difyUrl;

    @Value("${dify.api.key}")
    private String apiKey;

    public String chat(String message) {
        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer " + apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> request = Map.of(
            "query", message,
            "user", "user-001"
        );

        HttpEntity<Map<String, Object>> entity = new HttpEntity<>(request, headers);

        ResponseEntity<Map> response = restTemplate.postForEntity(
            difyUrl + "/v1/chat-messages",
            entity,
            Map.class
        );

        return (String) response.getBody().get("answer");
    }
}
```

---

## 5. Spring AI (官方框架) ⭐⭐⭐⭐

```yaml
官网: https://spring.io/projects/spring-ai
GitHub: https://github.com/spring-projects/spring-ai
文档: https://springdoc.cn/spring-ai/

定位: Spring官方AI集成框架

技术栈:
  - Spring Boot 3.x
  - 原生Spring生态

核心能力:
  ✅ ChatModel统一接口
  ✅ Embedding向量化
  ✅ Vector Store向量存储
  ✅ Function Calling
  ✅ Prompt Template
  ✅ ETL Pipeline
  ✅ 可观测性

支持模型:
  - OpenAI / Azure OpenAI
  - Anthropic Claude
  - Google Gemini
  - Ollama (本地)
  - 其他兼容模型

优势:
  ✅ Spring官方出品
  ✅ 无缝集成Spring Boot
  ✅ 统一抽象,切换模型方便
  ⚠️ 国内模型支持不如Spring AI Alibaba
```

---

## 📊 对比总结

| 项目 | 适合场景 | 学习成本 | 国内模型 | 推荐度 |
|------|---------|---------|---------|--------|
| **Spring AI Alibaba** | 女装带货自动化 | 低 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **yu-ai-agent** | 学习AI Agent | 中 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **LangChain4j** | 灵活定制 | 中高 | ⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Dify** | 快速原型 | 低 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |
| **Spring AI** | Spring项目 | 低 | ⭐⭐ | ⭐⭐⭐ |

---

## 🎯 推荐方案: Spring AI Alibaba

**为什么选它?**

1. **阿里官方**: 稳定性和持续维护有保障
2. **国内优化**: 深度支持通义千问、文心、智谱等国内模型
3. **Spring生态**: 完美集成Spring Boot,学习成本低
4. **开箱即用**: 不需要复杂配置,快速上手
5. **企业级**: 提供可观测性、监控等企业级特性
6. **PostgreSQL支持**: 原生支持PostgreSQL作为向量数据库

---

## 🚀 快速实施方案

### 技术架构

```yaml
框架: Spring AI Alibaba
数据库: PostgreSQL (向量存储 + 业务数据)
AI模型: 魔塔社区 Qwen (免费2000次/天)
缓存: Redis
消息队列: RabbitMQ (视频处理异步)
部署: Docker + Jenkins
```

### 项目结构

```
video-automation/
├── pom.xml
├── src/main/java/
│   └── com/video/automation/
│       ├── controller/
│       │   ├── ScriptController.java      # AI文案生成
│       │   ├── VideoController.java       # 视频管理
│       │   └── TaskController.java        # 任务调度
│       ├── service/
│       │   ├── AIScriptService.java       # Spring AI集成
│       │   ├── VideoService.java
│       │   └── RAGService.java            # 检索增强
│       ├── config/
│       │   ├── AIConfig.java              # AI配置
│       │   └── VectorStoreConfig.java     # 向量数据库
│       └── entity/
│           ├── Video.java
│           └── Script.java
└── src/main/resources/
    ├── application.yml
    └── prompts/                            # Prompt模板
        ├── script-generation.st
        └── video-analysis.st
```

### 核心代码示例

**application.yml**:

```yaml
spring:
  ai:
    alibaba:
      api-key: ${MODELSCOPE_API_KEY}
      chat:
        model: qwen-plus
        options:
          temperature: 0.7

  datasource:
    url: jdbc:postgresql://localhost:5432/video_automation
    username: admin
    password: ${DB_PASSWORD}

  ai:
    vectorstore:
      pgvector:
        enabled: true
        dimension: 1536
```

**AIScriptService.java**:

```java
@Service
public class AIScriptService {

    @Autowired
    private ChatClient chatClient;

    @Autowired
    private VectorStore vectorStore;

    // 生成文案
    public String generateScript(String productName, String features, String targetAudience) {

        // Prompt模板
        String prompt = """
            你是女装带货文案专家。生成15-30秒视频文案:

            商品: {productName}
            特点: {features}
            目标: {targetAudience}

            要求:
            1. 开头3秒吸引注意
            2. 突出卖点
            3. 制造紧迫感
            4. 引导购买
            """;

        return chatClient.prompt()
            .user(u -> u.text(prompt)
                .param("productName", productName)
                .param("features", features)
                .param("targetAudience", targetAudience))
            .call()
            .content();
    }

    // RAG增强 - 基于爆款文案生成
    public String generateScriptWithRAG(String productName) {

        // 1. 向量检索相似爆款文案
        List<Document> similarScripts = vectorStore.similaritySearch(
            SearchRequest.query(productName).withTopK(3)
        );

        String context = similarScripts.stream()
            .map(Document::getContent)
            .collect(Collectors.joining("\n"));

        // 2. 结合上下文生成
        return chatClient.prompt()
            .user(u -> u.text("""
                参考以下爆款文案风格:
                {context}

                为商品"{productName}"生成类似风格的文案
                """)
                .param("context", context)
                .param("productName", productName))
            .call()
            .content();
    }

    // 视频分析
    public VideoAnalysis analyzeVideo(String videoUrl) {

        // 使用多模态模型分析
        return chatClient.prompt()
            .user(u -> u.text("分析这个女装视频的爆点、风格、文案特征")
                .media(MimeTypeUtils.VIDEO_MP4, videoUrl))
            .call()
            .entity(VideoAnalysis.class);
    }
}
```

**VectorStoreConfig.java** (向量数据库):

```java
@Configuration
public class VectorStoreConfig {

    @Bean
    public VectorStore vectorStore(
            DataSource dataSource,
            EmbeddingModel embeddingModel) {

        // 使用PostgreSQL作为向量存储
        return new PgVectorStore.Builder(dataSource, embeddingModel)
            .withSchemaName("public")
            .withTableName("vector_store")
            .withDimensions(1536)
            .build();
    }

    // 导入爆款文案到向量库
    @Bean
    @EventListener(ApplicationReadyEvent.class)
    public void loadViralScripts(VectorStore vectorStore) {

        List<Document> documents = List.of(
            new Document("姐妹们!这件连衣裙我必须推荐..."),
            new Document("老粉都知道,我从不乱推荐..."),
            new Document("这个价格你敢信?...")
        );

        vectorStore.add(documents);
    }
}
```

---

## 📦 依赖配置

**pom.xml**:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
    </parent>

    <dependencies>
        <!-- Spring AI Alibaba -->
        <dependency>
            <groupId>com.alibaba.cloud.ai</groupId>
            <artifactId>spring-ai-alibaba-starter</artifactId>
            <version>1.0.0-M3.2</version>
        </dependency>

        <!-- PostgreSQL向量存储 -->
        <dependency>
            <groupId>org.springframework.ai</groupId>
            <artifactId>spring-ai-pgvector-store-spring-boot-starter</artifactId>
        </dependency>

        <!-- PostgreSQL -->
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
        </dependency>

        <!-- MyBatis-Plus -->
        <dependency>
            <groupId>com.baomidou</groupId>
            <artifactId>mybatis-plus-boot-starter</artifactId>
            <version>3.5.5</version>
        </dependency>

        <!-- Redis -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-redis</artifactId>
        </dependency>

        <!-- RabbitMQ -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-amqp</artifactId>
        </dependency>
    </dependencies>
</project>
```

---

## 🎯 总结

**最佳选择: Spring AI Alibaba**

- ✅ 阿里官方,稳定可靠
- ✅ 深度集成国内模型 (魔塔/通义/文心)
- ✅ Spring Boot无缝集成
- ✅ PostgreSQL原生向量存储
- ✅ 开箱即用,学习成本低
- ✅ 企业级特性完善

**完全符合你的需求**:
- 不需要从零造轮子 ✅
- AI能力已封装好 ✅
- 响应式异步处理 (配合@Async + RabbitMQ) ✅
- PostgreSQL原生支持 ✅
- Docker + Jenkins部署 ✅

准备好开始了吗?
