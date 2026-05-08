# Claude Code 2.1.88 Source Recovery

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.1.88-blue.svg" alt="Version">
  <img src="https://img.shields.io/badge/Status-Recovered-green.svg" alt="Status">
  <img src="https://img.shields.io/badge/Language-TypeScript-blue.svg" alt="Language">
  <img src="https://img.shields.io/badge/UI-Ink%20%2F%20React-orange.svg" alt="UI">
</p>

---

## 🌟 强力推荐：DataEyesAI - 你的全能 AI 助手

> **想要像 Claude Code 一样高效，却苦于没有稳定的 API 接入？**

**[DataEyesAI](https://dataeyes.ai/?promoter_code=4qx9suz3)** 是为你量身打造的一站式 AI 聚合平台！

- ⚡ **聚合全球顶尖模型**：一键接入 GPT-5、Claude 4.6、Gemini 3.1 等主流大模型。
- 💰 **极致性价比**：官方原厂满血版 API，价格却极具竞争力，让你用最少的成本享受最强的 AI 能力。
- 🛡️ **稳定可靠**：专业运维 7x24 小时守护，企业级 SLA 保障，告别连接断断续续的烦恼。
- 🛠️ **开发者友好**：标准 API 接口，完美适配各类开源项目、CLI 工具及开发流程。

👉 **[立即注册体验，开启你的 AI 生产力起飞之旅！](https://dataeyes.ai/?promoter_code=4qx9suz3)**

👉 请点击：[https://dataeyes.ai/?promoter_code=4qx9suz3](https://dataeyes.ai/?promoter_code=4qx9suz3)

---

> [!IMPORTANT]
> **这是一个针对 `@anthropic-ai/claude-code` 2.1.88 版本的源码整理与重建项目。**
> 该版本发布到 npm 时附带了可还原源码的 source map。本项目基于 `sources` 和 `sourcesContent` 将其还原为可读的源码目录，旨在研究 Claude Code 的 CLI 架构、命令系统及 MCP 实现。
> 
> 从 cli.js.map 还原后，一共有 70w 行代码
> <img width="794" height="387" alt="图片" src="https://github.com/user-attachments/assets/ab30578b-d6d2-440c-abde-ddf09e5d42de" />


## 🚀 快速安装 (镜像源)

背景：2026.03.31 claude code 上 npm 上传了包含 claude code 源码的 `cli.js.map` 文件

<img width="1497" height="242" alt="图片" src="https://github.com/user-attachments/assets/b1a01c8d-f14c-46d5-b6cb-4f5b4f90c9ab" />


由于 2.1.88 版本已从[官方 npm](https://www.npmjs.com/package/@anthropic-ai/claude-code/v/2.1.88?activeTab=code) 下架，直接使用 `npm install @anthropic-ai/claude-code@2.1.88` 会报错，你可以通过腾讯缓存镜像进行安装：

```shell
npm install -g https://mirrors.cloud.tencent.com/npm/@anthropic-ai/claude-code/-/claude-code-2.1.88.tgz
```

<img width="626" height="370" alt="图片" src="https://github.com/user-attachments/assets/bcc1d094-f19d-4bd7-b53b-898399c6d117" />


> 手慢无，不知道腾讯云的镜像缓存什么时候也没了


可以关注我的公众号，行业第一手信息，都会发在文章中

<img width="932" height="380" alt="图片" src="https://github.com/user-attachments/assets/1e0b00bc-d44b-4466-a488-703933428b93" />


---

## 项目结构概览

本项目以 `src/` 为核心，高度还原了原始代码组织：

- **`src/entrypoints/`** - CLI 入口与初始化逻辑
- **`src/commands/`** - 强大的命令系统 (`login`, `mcp`, `review`, `tasks` 等)
- **`src/components/`** - 基于 **React + Ink** 的终端 UI 组件
- **`src/services/`** - 核心业务逻辑 (策略、同步、远程能力等)
- **`src/hooks/`** - 交互式终端状态管理
- **`src/utils/`** - 认证、文件操作、进程管理等工具函数
- **`src/ink/`** - 定制的终端渲染基础设施

---

## 源码亮点

从还原的代码中，我们可以深入探索以下核心设计：

- **命令装载机制**：支持内建命令、动态 skills、插件及 MCP 命令的混合装载。
- **终端 UI 艺术**：如何利用 React 组件在终端中构建复杂的交互界面。
- **MCP 深度集成**：Model Context Protocol 在 CLI 中的具体实现与应用。
- **Feature Flags**：源码中随处可见的特性裁剪与构建期控制逻辑。

---

## ⚠️ 免责声明

- **非官方项目**：本仓库并非 Anthropic 官方仓库，亦不代表其立场。
- **版权说明**：原始代码的版权、商标及相关权利归原权利方（Anthropic）所有。
- **研究用途**：本项目仅供归档、结构分析与源码阅读，不应被视为官方开源项目。
- **法律风险**：如需二次发布或商用，请自行评估相关许可与法律风险。

---

## 本地研究 / 编程指南

> 这是一份"源码考古"项目，**不能直接 `node cli.js` 跑起来**——主要是因为：
> - 51 万行源码里有 196 个文件依赖 `bun:bundle` 这个 Bun 编译期虚拟模块，构建时由 Bun 把 `feature('XYZ')` 内联成布尔常量做死代码消除；
> - `MACRO.VERSION` 这类标识符也是构建期注入；
> - 仓库里 `node_modules/` 是被裁剪过的（没有 `package.json`、没有 `.d.ts`），是为方便阅读，不是装好的依赖树。
>
> 所以本仓库当前定位是 **"可以本地阅读 + 本地修改 + 本地静态分析"**，要让某条路径真正运行起来需要你自己解决构建宏的问题。

### Step 1 — 准备环境

```shell
# 推荐 Node ≥ 20，pnpm 或 npm 都行
node --version

# 克隆后进入目录
git clone https://github.com/ponponon/claude_code_src
cd claude_code_src
```

仓库里已经预置了：

| 文件 | 作用 |
| --- | --- |
| `package.json` | 推断出的依赖清单（版本多为 `*`，按需收紧） |
| `tsconfig.json` | 给 IDE 提供模块解析、JSX、`bun:bundle` 路径映射 |
| `src/types/bun-bundle.d.ts` | `bun:bundle` 的本地类型 stub，让 `feature()` 不再红线 |
| `.gitignore` | 防止后续误提交 `node_modules` / 临时文件 |

### Step 2 — 安装依赖（用于跳转和类型检查）

仓库里现有的 `node_modules/` 已经被裁过，不能用作真依赖。**重装一次**：

```shell
# 先把已跟踪的 node_modules 从 git index 移除（不删除磁盘文件，仅停止跟踪）
git rm -r --cached node_modules
rm -rf node_modules

# 真正安装
npm install
# 或
pnpm install
```

> ⚠️ `node_modules/` 目前被纳入了 git 历史（约 29 MB）。`git rm --cached` 只影响后续提交，历史里的体积仍在；如果你在意，需要 `git filter-repo` 或 `bfg` 重写历史，**这是破坏性操作，自己评估**。

### Step 3 — 让 IDE 真正能用

在 VS Code / Cursor / WebStorm 里打开根目录后：

1. **走 Workspace TypeScript**——VS Code 命令面板 → `TypeScript: Select TypeScript Version` → 选 `Use Workspace Version`。
2. 验证：随便打开 `src/entrypoints/cli.tsx`，悬停 `feature('DAEMON')`，应该能看到 `feature(flag: string): boolean` 的签名。
3. 跑一次类型检查（不会通过，但能看到真问题分布）：

   ```shell
   npm run typecheck   # 等价于 tsc --noEmit
   ```

   预期会有大量 "Cannot find module" 报错（@ant/* 是 Anthropic 内部包），以及 `MACRO` 相关报错——这些是**结构性差异**，不是你的环境坏了。

### Step 4 — 在本地"做编程"的几种姿势

按由浅到深排：

**(a) 当作只读知识库——最常见也最有价值**
- `grep -rn "feature('XXX'" src` 找到某个特性的 gate 点；
- `src/entrypoints/cli.tsx` 看启动分支（`--version`, `--dump-system-prompt`, `--computer-use-mcp`, `daemon` 等 fast-path 怎么走）；
- `src/commands/` 看每个内建命令的注册结构；
- `src/tools/` 是 BashTool / EditTool / TaskTool / WebFetchTool 等的实现——研究"Agent 怎么写一个工具"看这里最快。

**(b) 改单个文件做实验**
- 只改一个不依赖 `bun:bundle` 的纯函数文件，比如 `src/utils/` 里的格式化、解析工具；
- 用 `vitest` / `tsx` 单跑：

  ```shell
  npx tsx -e "import { foo } from './src/utils/yourFile.js'; console.log(foo(...))"
  ```

  注意：源码里 import 路径常带 `.js` 后缀（ESM 风格），跑的时候需要 `tsx` 或 Node `--experimental-specifier-resolution=node`。

**(c) 真正构建出来跑（高难度，自担成本）**
1. 写一个 transformer 把 `feature('X')` 替换成 `true` / `false`（用 esbuild plugin 或 ts-morph）；
2. 把 `MACRO.VERSION` 之类标识符注入成字符串字面量；
3. 用 `bun build` 或 `esbuild --bundle` 输出单文件；
4. 缺失的私有包（`@ant/*`、`@anthropic-ai/sandbox-runtime`）写空 stub 顶过去。

   这条路工作量很大，**官方 `cli.js` 已经是构建产物，没必要重构**——除非你的目标就是研究构建链本身。

### Step 5 — 推荐的研究切入点

| 想看什么 | 看哪里 |
| --- | --- |
| 启动 / fast-path 路由 | `src/entrypoints/cli.tsx` |
| 子命令体系 | `src/commands/`, `src/commands.ts` |
| 工具调用框架 | `src/Tool.ts`, `src/tools/` |
| MCP 集成 | `src/services/`（找 `mcp` 关键字） |
| 终端 UI | `src/components/`, `src/ink/` |
| 权限 / 钩子 | `src/types/permissions.ts`, `src/types/hooks.ts` |
| 后台任务 / Daemon | `src/coordinator/`, `src/remote/` |
| Skills / Plugins 装载 | `src/skills/`, `src/plugins/` |

---

## 致谢

感谢发布时未移除的 **Source Map**，让这份精致的工程结构得以重现。

---

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=ponponon/claude_code_src&type=Date)](https://star-history.com/#ponponon/claude_code_src&Date)
