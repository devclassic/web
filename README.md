# web

基于 pnpm workspace 的 monorepo 模板：Nuxt 4 前端 + Fastify / Knex / SQLite 后端，可打包为单文件可执行程序，支持 SPA 与 SSR 两种产物。

## 目录结构

```
web/
├── packages/
│   ├── server/   # 后端：Fastify + Knex + SQLite，可编译为单文件 exe
│   └── ui/       # 前端：Nuxt 4 + Vue 3 + Axios
├── scripts/      # 根级编排脚本（dev / build / build:ssr）
├── dist/         # 构建输出（git 忽略）
└── pnpm-workspace.yaml
```

## 技术栈

- 后端：Fastify 5、@fastify/cors、@fastify/static、Knex + SQLite（`knex-node-sqlite`）、Rolldown 打包、Deno 编译为单文件
- 前端：Nuxt 4、Vue 3、Vue Router、Axios
- 工程：pnpm workspace、tsx、cross-spawn、fs-extra、Prettier

## 快速开始

环境要求：Node.js 20+、pnpm；仅打包单文件时需要 Deno。

```bash
pnpm i

# 配置后端环境变量（可选，默认 HOST=0.0.0.0 PORT=3000）
cp packages/server/.env.example packages/server/.env

pnpm dev
```

`pnpm dev` 同时启动：

- 后端：http://127.0.0.1:2222 （热重载）
- 前端：http://127.0.0.1:5000

## 常用脚本

| 命令             | 说明                                                      |
| ---------------- | --------------------------------------------------------- |
| `pnpm dev`       | 并行启动 server 与 ui 开发服务                            |
| `pnpm build`     | SPA 构建：编译 server，生成 nuxt 静态站点，输出到 `dist/` |
| `pnpm build:ssr` | SSR 构建：编译 server，生成 nuxt SSR 包，输出到 `dist/`   |
| `pnpm format`    | Prettier 格式化全部文件                                   |

子包脚本：

- `packages/server`：`dev`（tsx watch）、`build`（Rolldown 打包到 `dist-src/`）、`compile`（Deno 编译为 `dist/server` + 复制 `.env`）
- `packages/ui`：`dev`、`build`、`g`（generate）、`preview`

## 构建产物

- `pnpm build` → `dist/server.exe`、`dist/public/`、`dist/.env`（静态资源由 server 的 `public` 目录提供）
- `pnpm build:ssr` → `dist/server/server.exe`、`dist/ssr/`（Nuxt SSR 运行包）

> 构建脚本会临时改写 `nuxt.config.ts` 中的 `ssr` 开关，请勿手动修改该字段。

## 环境变量

| 位置   | 变量                   | 默认值                  | 说明               |
| ------ | ---------------------- | ----------------------- | ------------------ |
| server | `HOST`                 | `0.0.0.0`               | 监听地址           |
| server | `PORT`                 | `3000`（示例为 `2222`） | 监听端口           |
| ui     | `NUXT_PUBLIC_BASE_API` | `http://127.0.0.1:2222` | 前端请求的后端地址 |

## 接口约定

统一响应格式：`{ success, message, data? }`

- `GET /api/client/users` 获取全部用户
- `GET /api/client/users/add` 添加测试用户
- `GET /api/admin/users` 后台测试接口

数据库文件位于运行时目录的 `data/data.db`，首次启动自动建表并写入初始数据。
