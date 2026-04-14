# 文艺 BTI

把零散的文本对比截图整理成可浏览、可追溯、可持续补录的站点。当前站点围绕四类内容组织：

- 作家目录
- 作品条目
- 案例正文
- 来源作者

页面已经按固定结构接好，所以后续继续补作家时，主要是补数据，不需要重做页面。

## 本地运行

```bash
npm install
npm run dev
```

常用命令：

```bash
npm run test
npm run build
npm run check:content
```

`npm run check:content` 会在发布前检查最常见的录入问题：

- 重复引用同一个案例编号
- 作品里挂了案例，但案例文件不存在
- 案例文件存在，但没有挂回任何作品
- 案例引用了不存在的来源作者

## 内容结构

### 1. 作家目录

文件：`src/data/authors.json`

这里维护：

- 作家基本信息
- 作品列表
- 每部作品对应的案例编号

### 2. 来源作者

文件：`src/data/sources.json`

这里维护来源作者的基础资料，供案例页悬停说明使用。

### 3. 案例正文

目录：`src/data/cases/`

每组案例一个 JSON 文件，保存原文、来源文本、颜色标注和来源关联。

## 新增内容时改哪里

新增一位作家：

- `src/data/authors.json`

给已有作家新增一部作品：

- `src/data/authors.json`

给已有作品新增一组案例：

- `src/data/cases/case-xxx.json`
- `src/data/authors.json` 中对应作品的 `cases`

新增来源作者：

- `src/data/sources.json`

## 建议录入顺序

1. 先确认作家、作品、来源作者是否已经存在。
2. 新建案例文件，写入案例正文和来源引用。
3. 把案例编号挂回到对应作品的 `cases` 数组。
4. 运行 `npm run check:content`。
5. 打开首页、作家页、案例页再看一遍实际展示。

更细的录入说明见 [docs/content-intake-workflow.md](docs/content-intake-workflow.md)。
