# 作家文本对比展陈网站升级 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 把现有演示稿升级为可长期维护的正式展陈网站，完成视觉重设、投稿入口预留、维护台能力和截图录入工作流文档。

**Architecture:** 保留 `src/data/` 作为内容源，新增集中式数据访问层和站点设置层。UI 采用统一站点框架、文字封面卡片和档案馆式页面布局，维护页通过浏览器本地存储保存微调配置。

**Tech Stack:** React 19, Vite, Ant Design 6, React Router DOM 6, Vitest, Testing Library

---

## 文件结构

**新建文件：**
```
src/config/siteConfig.js
src/context/SiteThemeContext.jsx
src/lib/content.js
src/components/SiteShell.jsx
src/components/AuthorPoster.jsx
src/components/PageHero.jsx
src/components/SubmissionEntry.jsx
src/components/LatestCasesPanel.jsx
src/pages/ReportPage.jsx
src/pages/StudioPage.jsx
docs/content-intake-workflow.md
tests/content.test.jsx
tests/theme.test.jsx
vitest.config.js
vitest.setup.js
```

**修改文件：**
```
src/App.jsx
src/main.jsx
src/index.css
src/components/AuthorCard.jsx
src/components/AuthorTooltip.jsx
src/components/ComparisonView.jsx
src/pages/HomePage.jsx
src/pages/AuthorPage.jsx
src/pages/CasePage.jsx
package.json
src/data/authors.json
src/data/sources.json
```

---

## Task 1: 建立测试和配置底座

**Files:**
- Modify: `package.json`
- Create: `vitest.config.js`
- Create: `vitest.setup.js`

- [ ] 安装 `vitest`、`@testing-library/react`、`@testing-library/jest-dom`、`jsdom`
- [ ] 增加 `test` 脚本
- [ ] 配置 Vitest 浏览器环境

## Task 2: 建立站点配置层

**Files:**
- Create: `src/config/siteConfig.js`
- Create: `src/context/SiteThemeContext.jsx`
- Test: `tests/theme.test.jsx`

- [ ] 先写失败测试，覆盖主题合并、重置和本地存储回读
- [ ] 实现默认主题、字体预设、首页文案、投稿入口文案
- [ ] 实现上下文提供器，对外暴露当前配置、更新、重置
- [ ] 跑测试确认通过

## Task 3: 建立数据访问层

**Files:**
- Create: `src/lib/content.js`
- Modify: `src/data/authors.json`
- Modify: `src/data/sources.json`
- Test: `tests/content.test.jsx`

- [ ] 先写失败测试，覆盖作者统计、案例归属、最新案例列表和来源映射
- [ ] 在原始数据中补充适合展陈和维护的字段
- [ ] 实现统一内容访问函数，页面以后只从这里拿聚合结果
- [ ] 跑测试确认通过

## Task 4: 重建全站框架与路由

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/main.jsx`
- Create: `src/components/SiteShell.jsx`
- Create: `src/pages/ReportPage.jsx`
- Create: `src/pages/StudioPage.jsx`

- [ ] 把站点主题提供器接到应用入口
- [ ] 增加首页、作家页、对比页、投稿预留页、维护页路由
- [ ] 增加统一头部和底部结构

## Task 5: 重做视觉基础

**Files:**
- Modify: `src/index.css`
- Create: `src/components/PageHero.jsx`
- Create: `src/components/SubmissionEntry.jsx`

- [ ] 建立全站 CSS 变量
- [ ] 引入纸张感、墨色、边框、排版和状态样式
- [ ] 建立统一的头图区块和投稿入口区块

## Task 6: 实现文字封面替代头像

**Files:**
- Create: `src/components/AuthorPoster.jsx`
- Modify: `src/components/AuthorCard.jsx`

- [ ] 用文字封面卡代替头像区域
- [ ] 封面展示作者名、档案编号、案例数量等信息
- [ ] 卡片点击逻辑保持不变

## Task 7: 重做首页

**Files:**
- Modify: `src/pages/HomePage.jsx`
- Create: `src/components/LatestCasesPanel.jsx`

- [ ] 首页改为展陈式结构
- [ ] 展示站点标题、说明、统计、最新案例和作家目录
- [ ] 明确保留投稿入口

## Task 8: 重做作家页

**Files:**
- Modify: `src/pages/AuthorPage.jsx`
- Modify: `src/components/AuthorTooltip.jsx`

- [ ] 强化作家页头部摘要
- [ ] 把作品列表改成档案条目样式
- [ ] 保持从作品进入案例页的路径稳定

## Task 9: 重做对比页

**Files:**
- Modify: `src/pages/CasePage.jsx`
- Modify: `src/components/ComparisonView.jsx`

- [ ] 优化案例头部和路径提示
- [ ] 让 1 对 1 与 1 对多布局更稳、更易读
- [ ] 补充来源说明和阅读节奏

## Task 10: 实现维护台

**Files:**
- Create: `src/pages/StudioPage.jsx`

- [ ] 提供颜色、字体、标题等快速微调能力
- [ ] 使用本地存储保留当前设置
- [ ] 提供重置入口

## Task 11: 编写内容录入文档

**Files:**
- Create: `docs/content-intake-workflow.md`

- [ ] 写清你后续提供截图时需要给出的最少信息
- [ ] 写清我处理截图并录入网站的固定流程
- [ ] 写清新增作家、作品、案例时各改哪里

## Task 12: 端到端验证

**Files:**
- Verify only

- [ ] 跑 `npm test`
- [ ] 跑 `npm run build`
- [ ] 跑 `npm run dev`
- [ ] 浏览器检查首页、作家页、对比页、投稿页、维护页
- [ ] 确认主题微调和重置可用
