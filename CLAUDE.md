# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**AI-powered automation system for women's clothing e-commerce** (女装二创带货) on Kuaishou (快手) platform. Based on Snowy Admin framework with custom AI plugin for script generation and video automation.

**Current Status**: Production deployment with MySQL database, AI plugin implemented

## Technology Stack

### Backend
- **Snowy Admin v3.0.0** (Spring Boot 3 + MyBatis-Plus + Sa-Token)
- **Spring AI Alibaba 1.0.0-M3.2** - AI integration framework
- **MySQL 8.0** - Primary database (switched from PostgreSQL for case-sensitivity compatibility)
- **Redis 7** - Caching & session management
- **RocketMQ 5.1.4** - Message queue for async video processing

### Frontend
- **Vue 3 + Ant Design Vue 4 + Vite 5**
- **Pinia** - State management
- **Vue Router 4** - Routing

### Free AI APIs (Planned)
1. **ModelScope (魔塔社区)**: 2000 calls/day free
2. **Google Gemini**: 1500 calls/day free
3. **DeepSeek**: ¥1/million tokens (fallback)

## Project Structure

```
snowy-video-automation/          # Main project directory
├── snowy-admin-web/            # Frontend (Vue3 + Ant Design Vue)
├── snowy-common/               # Common utilities
├── snowy-plugin/               # Plugin modules
│   ├── snowy-plugin-sys/       # System plugin (RBAC, users, orgs)
│   ├── snowy-plugin-auth/      # Authentication plugin (login, Sa-Token)
│   ├── snowy-plugin-dev/       # Dev tools (config, monitoring, logs)
│   ├── snowy-plugin-biz/       # Business plugin (notices, positions)
│   ├── snowy-plugin-ai/        # ⭐ AI plugin (script generation) - Custom added
│   ├── snowy-plugin-gen/       # Code generator
│   ├── snowy-plugin-mobile/    # Mobile management
│   └── snowy-plugin-client/    # Client-side features
├── snowy-plugin-api/           # Plugin API interfaces
│   ├── snowy-plugin-ai-api/    # AI plugin API - Custom added
│   └── [other plugin APIs]
└── snowy-web-app/              # Main application entry point
    └── src/main/resources/
        ├── application.properties  # Main config (DB, server port)
        └── _sql/
            └── snowy_mysql.sql     # MySQL initialization script
```

## Development Commands

### Backend Development

**Working directory**: `/Users/tinn/Desktop/claude/think/snowy-video-automation`

```bash
# Build entire project (skip tests)
mvn clean package -DskipTests

# Build only AI plugin
mvn clean package -DskipTests -pl snowy-plugin/snowy-plugin-ai -am

# Run backend locally (port 82)
cd snowy-web-app
mvn spring-boot:run

# Check MyBatis-Plus SQL logs
# Set logging.level.vip.xiaonuo=debug in application.properties
```

### Frontend Development

**Working directory**: `/Users/tinn/Desktop/claude/think/snowy-video-automation/snowy-admin-web`

```bash
# Install dependencies (use Taobao mirror for China)
npm install --registry=https://registry.npmmirror.com

# Development server (Vite)
npm run dev  # Runs on port 5173 by default

# Production build
npm run build  # Output to dist/
```

### Docker Deployment

**Working directory**: `/Users/tinn/Desktop/claude/deploy`

```bash
# Start all services (MySQL, Redis, RocketMQ, Backend, Frontend)
docker-compose up -d

# View service status
docker-compose ps

# View backend logs
docker-compose logs -f snowy-video-automation

# View frontend logs
docker-compose logs -f snowy-admin-web

# Rebuild and restart backend after code changes
cd /Users/tinn/Desktop/claude/think/snowy-video-automation
mvn clean package -DskipTests
cd /Users/tinn/Desktop/claude/deploy
docker-compose build snowy-video-automation
docker-compose up -d snowy-video-automation

# Rebuild and restart frontend (takes 2-3 minutes)
docker-compose build --no-cache snowy-admin-web
docker-compose up -d snowy-admin-web

# Access MySQL database
docker exec dev-mysql mysql -uroot -pCz123456 -D snowy

# Clear Redis cache
docker exec dev-redis redis-cli FLUSHALL

# Restart specific services
docker-compose restart snowy-video-automation snowy-admin-web

# Stop all services
docker-compose down
```

**Container Names:**
- `dev-mysql` - MySQL database
- `dev-redis` - Redis cache
- `snowy-video-automation` - Backend Spring Boot app
- `snowy-admin-web` - Frontend Nginx server

## Configuration Files

### Database Configuration

**File**: `snowy-web-app/src/main/resources/application.properties`

```properties
# MySQL connection (current production config)
spring.datasource.dynamic.datasource.master.driver-class-name=com.mysql.cj.jdbc.Driver
spring.datasource.dynamic.datasource.master.url=jdbc:mysql://localhost:3306/snowy?useUnicode=true&characterEncoding=utf-8&useSSL=false&allowPublicKeyRetrieval=true&nullCatalogMeansCurrent=true&useInformationSchema=true&rewriteBatchedStatements=true
spring.datasource.dynamic.datasource.master.username=root
spring.datasource.dynamic.datasource.master.password=Cz123456
```

**Important**: When deploying with Docker, the database host changes from `localhost` to service name (e.g., `mysql`) via environment variables in docker-compose.yml.

### Docker Environment

**File**: `/Users/tinn/Desktop/claude/deploy/docker-compose.yml`

Key services:
- **mysql** (port 3307 → 3306): Database
- **redis** (port 6380 → 6379): Cache
- **rocketmq-namesrv** (port 9877): MQ name server
- **rocketmq-broker** (port 10912, 10911, 10909): MQ broker
- **snowy-video-automation** (port 82): Backend API
- **snowy-admin-web** (port 81): Frontend

Environment variables are loaded from `.env` file in `/Users/tinn/Desktop/claude/deploy/.env`

## Access Points

- **Frontend**: http://localhost:81 (Docker) or http://localhost:5173 (dev mode)
- **Backend API**: http://localhost:82
- **Default credentials**: `superAdmin` / `123456`

## Database

### Connection (Docker environment)
```bash
# MySQL via Docker container
docker exec dev-mysql mysql -uroot -pCz123456 -D snowy

# Execute SQL file
docker exec -i dev-mysql mysql -uroot -pCz123456 snowy < /path/to/file.sql

# Quick query
docker exec dev-mysql mysql -uroot -pCz123456 -D snowy -e "SELECT * FROM SYS_USER LIMIT 5;"
```

### Schema Initialization

Database initialized with `/Users/tinn/Desktop/claude/think/snowy-video-automation/snowy-web-app/src/main/resources/_sql/snowy_mysql.sql`

Key tables:
- **RBAC System**: `SYS_USER`, `SYS_ROLE`, `SYS_ORG`, `SYS_RESOURCE` (menus), `SYS_RELATION` (role-resource mapping)
- **Dev Tools**: `DEV_CONFIG`, `DEV_JOB`
- **Custom AI Tables**: `PRODUCT` (products), `script` (AI scripts)

## Plugin Architecture

### Snowy Plugin Pattern

Each plugin follows Snowy's modular architecture:

```
snowy-plugin-{name}/
├── controller/          # REST API endpoints (@RestController)
├── service/            # Business logic (@Service)
│   └── impl/           # Service implementations
├── mapper/             # MyBatis-Plus mappers (@Mapper)
├── entity/             # Database entities (@TableName)
├── param/              # Request parameters
├── enums/              # Enumerations
└── config/             # Plugin-specific configuration
```

**Key patterns**:
- Each plugin has a corresponding API module in `snowy-plugin-api/`
- Use `@TableName("TABLE_NAME")` for MyBatis-Plus entity mapping
- Controllers return `CommonResult<T>` for consistent API responses
- Services extend `ServiceImpl<Mapper, Entity>` from MyBatis-Plus

### AI Plugin Implementation

**Location**: `snowy-plugin/snowy-plugin-ai/`

**Backend Structure**:
- `controller/ProductController.java` - Product management API endpoints
- `service/ProductService.java` - Business logic for product operations
- `service/ProductScoreService.java` - AI-based product scoring
- `entity/Product.java` - Product database entity
- `mapper/ProductMapper.java` - MyBatis-Plus mapper

**Frontend Structure**:
- `snowy-admin-web/src/api/ai/productApi.js` - API client for product operations
- `snowy-admin-web/src/views/ai/product/index.vue` - Product list page
- `snowy-admin-web/src/views/ai/product/batchImport.vue` - Batch import page

**API Endpoints**:
- `GET /ai/product/page` - Get product list (paginated)
- `POST /ai/product/batchImport` - Batch import from Kuaishou share text
- `POST /ai/product/calculateScore` - Calculate product selection score
- `POST /ai/product/delete` - Delete product

**Frontend API Pattern**:

All frontend API files follow this pattern ([productApi.js](snowy-admin-web/src/api/ai/productApi.js)):
```javascript
import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/ai/product/${url}`, ...arg)

export default {
  productPage(data) {
    return request('page', data, 'get')  // GET /ai/product/page
  },
  batchImport(data) {
    return request('batchImport', data)  // POST /ai/product/batchImport
  }
}
```

**Dependencies** (in pom.xml):
```xml
<dependency>
    <groupId>com.alibaba.cloud.ai</groupId>
    <artifactId>spring-ai-alibaba-starter</artifactId>
    <version>1.0.0-M3.2</version>
</dependency>
```

## MCP Tools (Active)

Installed MCP servers for automation and development:

1. **Playwright MCP** (`npx @playwright/mcp@latest`) - ✓ Connected
   - Browser automation for Kuaishou account analysis
   - Automated testing of login/UI workflows
   - Network traffic monitoring

2. **Context7 MCP** (`npx @upstash/context7-mcp`) - ✓ Connected
   - Retrieves up-to-date documentation for libraries
   - Useful for Spring AI Alibaba, Vue 3, Ant Design Vue

3. **InVideo MCP** (`https://mcp.invideo.io/sse`) - ✓ Connected
   - AI-driven video creation and editing
   - For automated video secondary creation (二创)

4. **Sentry MCP** (`https://mcp.sentry.dev/mcp`) - ⚠ Needs authentication
   - Production error monitoring (not configured yet)

5. **Jam MCP** (`https://mcp.jam.dev/mcp`) - ⚠ Needs authentication
   - Frontend debugging with session replay (not configured yet)

## Business Context

**Platform**: Kuaishou (快手) short-video platform
**Niche**: Women's clothing e-commerce (女装带货)
**Content Strategy**: Secondary creation (二创) - AI-enhanced remixing of viral content
**Monetization**: Affiliate commissions from product sales

**Account Stats**:
- 104 fans
- 218 total videos (30 women's clothing, 180+ general)
- Highest video: 30k views
- Goal: Focus on women's clothing niche

## Development Principles

### Plugin Development
1. Follow Snowy's plugin-based architecture for separation of concerns
2. Each new business feature should be a new plugin module
3. Use MyBatis-Plus for database operations (avoid raw SQL)
4. Controllers should be thin - business logic in services

### Spring AI Integration
When adding AI features:
- Use `ChatClient` abstraction from Spring AI Alibaba
- Store prompts in configuration files, not hardcoded in Java
- Implement fallback chains: ModelScope → Gemini → DeepSeek
- Track API usage to stay within free quotas

### Async Processing
For video operations and heavy tasks:
- Use RocketMQ for async message processing
- Mark methods with `@Async` where appropriate
- Provide status polling endpoints for frontend

## Dynamic Menu System

Snowy uses a **database-driven dynamic menu system**. Menus are NOT defined in frontend routes but loaded from MySQL.

### Menu Architecture

**Flow**: MySQL → Backend API → Redis Cache → Frontend Router

1. **Database**: Menus stored in `SYS_RESOURCE` table
2. **Backend**: `/sys/userCenter/loginMenu` API returns user's menu tree based on roles
3. **Frontend**: Vue router dynamically loads components via `loadComponent()` in [menu.js](snowy-admin-web/src/store/menu.js#L100-108)

### Adding New Menus

**Required Steps:**

1. **Insert into `SYS_RESOURCE` table** (MySQL):
   ```sql
   INSERT INTO SYS_RESOURCE (id, parent_id, title, path, component, menu_type, module, visible)
   VALUES ('MENU_ID', 'PARENT_ID', '菜单名称', '/path', 'path/to/component', 'MENU', 'MODULE_ID', TRUE);
   ```

2. **Grant role permissions in `SYS_RELATION`**:
   ```sql
   INSERT INTO SYS_RELATION (id, object_id, target_id, category)
   VALUES ('RELATION_ID', 'ROLE_ID', 'MENU_ID', 'SYS_ROLE_HAS_RESOURCE');
   ```

3. **Create Vue component** at `/src/views/{component}.vue`

4. **Clear Redis cache** (crucial!):
   ```bash
   docker exec dev-redis redis-cli FLUSHALL
   ```

5. **User must logout and login** to reload permissions

### Component Path Rules

From [menu.js:100-108](snowy-admin-web/src/store/menu.js#L100-108):

| Component Value | Loaded File |
|----------------|-------------|
| `ai/product/index` | `/src/views/ai/product/index.vue` |
| `ai/product/batchImport` | `/src/views/ai/product/batchImport.vue` |
| `empty` or `NULL` | `/src/layout/other/empty.vue` (blank page!) |

**Critical**:
- NO leading slash in component path
- Use relative path from `/src/views/`
- NULL component causes blank pages

### Troubleshooting Menus

**Menu not showing:**
- Check `SYS_RESOURCE.visible = TRUE`
- Check `SYS_RELATION` role mapping exists
- Clear Redis: `docker exec dev-redis redis-cli FLUSHALL`
- User must logout/login (not just refresh!)

**Blank page when clicking menu:**
- Check `component` field is not NULL
- Verify Vue component file exists at `/src/views/{component}.vue`
- Check browser console (F12) for component loading errors

**Menu shows but wrong content:**
- Clear browser cache (Ctrl+Shift+Delete)
- Check component path has no leading `/`

## Important Notes

- **Database switched from PostgreSQL to MySQL** due to table name case-sensitivity issues
- MySQL uses uppercase table names (e.g., `SYS_USER`, not `sys_user`)
- Docker deployment requires different database host (`mysql` instead of `localhost`)
- Frontend build in Docker takes ~2-3 minutes due to npm install + Vite build
- Backend health check requires successful database connection
- **Redis caching**: User permissions and menus cached; must clear after DB changes

## Troubleshooting Guide

### Common Issues

#### 1. Backend Won't Start / Database Connection Failed

**Symptoms**: Container exits immediately, logs show database connection errors

**Solution**:
```bash
# Check if MySQL is ready
docker exec dev-mysql mysql -uroot -pCz123456 -e "SELECT 1;"

# Verify database exists
docker exec dev-mysql mysql -uroot -pCz123456 -e "SHOW DATABASES;"

# Reinitialize database if needed
docker exec -i dev-mysql mysql -uroot -pCz123456 snowy < \
  /Users/tinn/Desktop/claude/think/snowy-video-automation/snowy-web-app/src/main/resources/_sql/snowy_mysql.sql
```

#### 2. Frontend Shows Blank Page

**Symptoms**: Page loads but content is empty, no errors in console

**Causes & Solutions**:

a. **Menu component path issue**:
```sql
-- Check component paths in database
docker exec dev-mysql mysql -uroot -pCz123456 -D snowy -e \
  "SELECT id, title, component FROM SYS_RESOURCE WHERE component IS NULL OR component LIKE '/%';"

-- Fix: Remove leading slashes, set NULL to proper paths
UPDATE SYS_RESOURCE SET component = 'path/to/component' WHERE id = 'MENU_ID';
```

b. **Vue component doesn't exist**:
```bash
# Check if component file exists
ls -la /Users/tinn/Desktop/claude/think/snowy-video-automation/snowy-admin-web/src/views/ai/product/
```

c. **Vite build cached old version**:
```bash
# Rebuild frontend from scratch
cd /Users/tinn/Desktop/claude/deploy
docker-compose build --no-cache snowy-admin-web
docker-compose up -d snowy-admin-web
```

#### 3. Changes Not Reflecting After Deployment

**Symptoms**: Code changes don't appear in running application

**Solution**:
```bash
# Backend changes
cd /Users/tinn/Desktop/claude/think/snowy-video-automation
mvn clean package -DskipTests  # Clean build is important!
cd /Users/tinn/Desktop/claude/deploy
docker-compose restart snowy-video-automation

# Frontend changes
docker-compose build --no-cache snowy-admin-web
docker-compose restart snowy-admin-web

# Cache issues
docker exec dev-redis redis-cli FLUSHALL
# User must logout and login
```

#### 4. Login Works But Menus Don't Show

**Solution**:
```bash
# 1. Verify menu exists in database
docker exec dev-mysql mysql -uroot -pCz123456 -D snowy -e \
  "SELECT id, title, visible, delete_flag FROM SYS_RESOURCE WHERE title LIKE '%AI%';"

# 2. Verify role has permission
docker exec dev-mysql mysql -uroot -pCz123456 -D snowy -e \
  "SELECT r.object_id, res.title FROM SYS_RELATION r
   JOIN SYS_RESOURCE res ON r.target_id = res.id
   WHERE r.category = 'SYS_ROLE_HAS_RESOURCE' AND res.title LIKE '%AI%';"

# 3. Clear cache and restart
docker exec dev-redis redis-cli FLUSHALL
docker-compose restart snowy-video-automation

# 4. User MUST logout and login (not just refresh!)
```

#### 5. API Returns 401 Unauthorized

**Symptoms**: API calls fail with "未能读取到有效 token"

**Causes**:
- Token expired (default 2 hours)
- Redis cache cleared while user still logged in
- Session cookie not sent

**Solution**: User must logout and login again

#### 6. MyBatis-Plus SQL Debugging

**Enable SQL logging**:

Edit `snowy-web-app/src/main/resources/application.properties`:
```properties
# Add this line
logging.level.vip.xiaonuo=debug
```

Rebuild and restart backend to see SQL queries in logs.

### Debugging Checklist

When troubleshooting, check in this order:

1. **Container Status**: `docker-compose ps` - all should be "Up (healthy)"
2. **Backend Logs**: `docker logs snowy-video-automation --tail 50`
3. **Frontend Logs**: `docker logs snowy-admin-web --tail 50`
4. **Database Connection**: `docker exec dev-mysql mysql -uroot -pCz123456 -D snowy -e "SELECT 1;"`
5. **Redis**: `docker exec dev-redis redis-cli PING` should return "PONG"
6. **Browser Console**: F12 → Check for JavaScript errors
7. **Network Tab**: F12 → Network → Look for failed API calls

## External Resources

- **Snowy Docs**: https://xiaonuo.vip/doc
- **Spring AI Alibaba**: https://java2ai.com/docs/
- **ModelScope**: https://www.modelscope.cn/docs
- **Project research docs**: See markdown files in `/Users/tinn/Desktop/claude/think/` root
