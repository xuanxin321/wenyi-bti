# 作家文本对比展陈网站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在现有 wenyi-bti React 项目上构建三层导航的作家文本对比展陈网站，支持彩色文字标注、作家/作品悬停简介、1对1和1对多文本对比。

**Architecture:** 使用 React Router 实现三层路由（首页/作家页/对比页），数据以 JSON 文件存储在 `src/data/`，通过动态 import 加载。所有组件共用 Ant Design，无独立样式文件，保持统一视觉风格。

**Tech Stack:** React 19, Vite, Ant Design 6, React Router DOM 6, @ant-design/icons

---

## 文件结构

**新建文件：**
```
src/data/authors.json              作家数据（含作品列表）
src/data/sources.json              来源作家数据
src/data/cases/case-001.json       示例案例（1对1）
src/data/cases/case-002.json       示例案例（1对多）
src/components/TextBlock.jsx       彩色文字渲染组件
src/components/AuthorTooltip.jsx   作家/作品悬停简介弹窗
src/components/ComparisonView.jsx  文本对比布局（1对1/1对多）
src/components/AuthorCard.jsx      首页作家卡片
src/pages/HomePage.jsx             首页（作家网格）
src/pages/AuthorPage.jsx           作家页（作品列表）
src/pages/CasePage.jsx             对比页
```

**修改文件：**
```
src/main.jsx                       包裹 BrowserRouter
src/App.jsx                        替换为路由配置
src/index.css                      调整 #root 为全宽布局
```

---

## Task 1: 安装 React Router 并配置路由骨架

**Files:**
- Modify: `src/main.jsx`
- Modify: `src/App.jsx`
- Modify: `src/index.css`

- [ ] **Step 1: 安装 react-router-dom**

在 `C:\Users\mnxqz\wenyi-bti` 目录执行：
```bash
npm install react-router-dom
```
Expected: package.json 的 dependencies 中出现 `"react-router-dom": "^6.x.x"`

- [ ] **Step 2: 修改 `src/main.jsx`，包裹 BrowserRouter**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

- [ ] **Step 3: 修改 `src/App.jsx`，配置三条路由**

```jsx
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { Routes, Route } from 'react-router-dom'
import 'antd/dist/reset.css'
import HomePage from './pages/HomePage.jsx'
import AuthorPage from './pages/AuthorPage.jsx'
import CasePage from './pages/CasePage.jsx'

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/author/:authorId" element={<AuthorPage />} />
        <Route path="/case/:caseId" element={<CasePage />} />
      </Routes>
    </ConfigProvider>
  )
}

export default App
```

- [ ] **Step 4: 修改 `src/index.css`，让 #root 全宽不受限**

将以下内容：
```css
#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
```
替换为：
```css
#root {
  width: 100%;
  max-width: 100%;
  margin: 0;
  text-align: left;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}
```

- [ ] **Step 5: 创建三个页面占位文件（让路由不报错）**

创建 `src/pages/HomePage.jsx`：
```jsx
export default function HomePage() {
  return <div style={{ padding: 48 }}>首页（开发中）</div>
}
```

创建 `src/pages/AuthorPage.jsx`：
```jsx
export default function AuthorPage() {
  return <div style={{ padding: 48 }}>作家页（开发中）</div>
}
```

创建 `src/pages/CasePage.jsx`：
```jsx
export default function CasePage() {
  return <div style={{ padding: 48 }}>对比页（开发中）</div>
}
```

- [ ] **Step 6: 启动开发服务器，验证路由正常**

```bash
npm run dev
```

在浏览器访问：
- `http://localhost:5173/` → 显示"首页（开发中）"
- `http://localhost:5173/author/test` → 显示"作家页（开发中）"
- `http://localhost:5173/case/test` → 显示"对比页（开发中）"

- [ ] **Step 7: 提交**

```bash
git init  # 如果还没有 git 仓库
git add src/main.jsx src/App.jsx src/index.css src/pages/
git commit -m "feat: 安装 react-router-dom，配置三层路由骨架"
```

---

## Task 2: 创建示例数据文件

**Files:**
- Create: `src/data/authors.json`
- Create: `src/data/sources.json`
- Create: `src/data/cases/case-001.json`
- Create: `src/data/cases/case-002.json`

- [ ] **Step 1: 创建 `src/data/authors.json`**

```json
[
  {
    "id": "author-001",
    "name": "示例作家甲",
    "born": "1963",
    "died": null,
    "bio": "中国当代作家，以乡土文学著称，曾获多项文学大奖。",
    "achievements": ["茅盾文学奖", "鲁迅文学奖"],
    "avatar": null,
    "works": [
      {
        "id": "work-001",
        "title": "示例小说A",
        "year": "2005",
        "bio": "一部描写农村生活变迁的长篇小说，出版后引发广泛关注。",
        "cases": ["case-001"]
      },
      {
        "id": "work-002",
        "title": "示例小说B",
        "year": "2010",
        "bio": "以城乡差异为主题的中篇小说集。",
        "cases": ["case-002"]
      }
    ]
  }
]
```

- [ ] **Step 2: 创建 `src/data/sources.json`**

```json
[
  {
    "id": "source-001",
    "name": "被抄作家X",
    "born": "1940",
    "died": "2015",
    "bio": "日本著名作家，作品多次被译介至中国，以细腻的心理描写著称。"
  },
  {
    "id": "source-002",
    "name": "被抄作家Y",
    "born": "1952",
    "died": null,
    "bio": "法国当代小说家，布克奖得主，代表作被译为三十余种语言。"
  },
  {
    "id": "source-003",
    "name": "被抄作家Z",
    "born": "1955",
    "died": null,
    "bio": "美国作家，普利策奖得主，以南方哥特风格闻名。"
  }
]
```

- [ ] **Step 3: 创建 1对1 示例案例 `src/data/cases/case-001.json`**

```json
{
  "id": "case-001",
  "workId": "work-001",
  "sourceId": "source-001",
  "sourceWorkTitle": "《雪国》",
  "sourceWorkYear": "1956",
  "type": "1to1",
  "left": [
    { "text": "穿过县界长长的隧道，便是", "color": null },
    { "text": "雪乡。夜空下一片白茫茫。", "color": "#e74c3c" },
    { "text": "火车在信号所前停了下来。", "color": null }
  ],
  "right": [
    { "text": "穿过县界长长的隧道，便是", "color": null },
    { "text": "雪国。夜空下一片白茫茫。", "color": "#e74c3c" },
    { "text": "火车在信号所前停了下来。", "color": null }
  ]
}
```

- [ ] **Step 4: 创建 1对多 示例案例 `src/data/cases/case-002.json`**

```json
{
  "id": "case-002",
  "workId": "work-002",
  "type": "1tomany",
  "left": [
    { "text": "那是一个", "color": null },
    { "text": "寒冷的冬天，", "color": "#e74c3c" },
    { "text": "村子里的人们", "color": null },
    { "text": "围坐在火堆旁，", "color": "#3498db" },
    { "text": "等待着什么。", "color": null }
  ],
  "sources": [
    {
      "sourceId": "source-001",
      "sourceWorkTitle": "《雪国》",
      "sourceWorkYear": "1956",
      "text": [
        { "text": "那是一个", "color": null },
        { "text": "寒冷的冬天，", "color": "#e74c3c" },
        { "text": "炉火旁的村民们低声交谈。", "color": null }
      ]
    },
    {
      "sourceId": "source-002",
      "sourceWorkTitle": "《无名》",
      "sourceWorkYear": "1998",
      "text": [
        { "text": "他们", "color": null },
        { "text": "围坐在火堆旁，", "color": "#3498db" },
        { "text": "沉默着，等待黎明。", "color": null }
      ]
    },
    {
      "sourceId": "source-003",
      "sourceWorkTitle": "《南方往事》",
      "sourceWorkYear": "2001",
      "text": [
        { "text": "村子里的人没有一个离开，", "color": null },
        { "text": "等待着什么。", "color": null }
      ]
    }
  ]
}
```

- [ ] **Step 5: 提交**

```bash
git add src/data/
git commit -m "feat: 添加示例数据文件（作家、来源、案例）"
```

---

## Task 3: 实现 TextBlock 组件（彩色文字渲染）

**Files:**
- Create: `src/components/TextBlock.jsx`

- [ ] **Step 1: 创建 `src/components/TextBlock.jsx`**

```jsx
/**
 * TextBlock - 渲染带颜色标注的文本片段数组
 * 
 * Props:
 *   segments: Array<{ text: string, color: string | null }>
 *   style: object (可选，外层容器样式)
 */
export default function TextBlock({ segments = [], style = {} }) {
  return (
    <p style={{
      fontSize: 15,
      lineHeight: '1.9',
      margin: 0,
      fontFamily: '"Source Han Serif CN", "Noto Serif SC", "SimSun", serif',
      color: '#2c2c2c',
      ...style
    }}>
      {segments.map((seg, i) =>
        seg.color ? (
          <span key={i} style={{ color: seg.color, fontWeight: 500 }}>
            {seg.text}
          </span>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </p>
  )
}
```

- [ ] **Step 2: 在浏览器里验证组件渲染**

临时在 `src/pages/HomePage.jsx` 里引入并渲染：
```jsx
import TextBlock from '../components/TextBlock.jsx'

export default function HomePage() {
  const segments = [
    { text: '这是普通文字，', color: null },
    { text: '这段是红色标注，', color: '#e74c3c' },
    { text: '这段是蓝色标注。', color: '#3498db' },
  ]
  return (
    <div style={{ padding: 48 }}>
      <TextBlock segments={segments} />
    </div>
  )
}
```

访问 `http://localhost:5173/`，确认：普通文字黑色、标注文字颜色正确显示。

- [ ] **Step 3: 提交**

```bash
git add src/components/TextBlock.jsx src/pages/HomePage.jsx
git commit -m "feat: 实现 TextBlock 彩色文字渲染组件"
```

---

## Task 4: 实现 AuthorTooltip 组件（悬停简介弹窗）

**Files:**
- Create: `src/components/AuthorTooltip.jsx`

- [ ] **Step 1: 创建 `src/components/AuthorTooltip.jsx`**

```jsx
import { Tooltip, Typography } from 'antd'

const { Text } = Typography

/**
 * AuthorTooltip - 包裹任意子元素，鼠标悬停显示作家/作品简介
 *
 * Props:
 *   name: string           显示名称
 *   born: string | null    出生年
 *   died: string | null    去世年（null 表示在世）
 *   bio: string            简介文字
 *   achievements: string[] 成就列表（可选，仅作家有）
 *   children: ReactNode    被包裹的元素
 */
export default function AuthorTooltip({ name, born, died, bio, achievements = [], children }) {
  const lifespan = born
    ? `${born}－${died ?? '至今'}`
    : null

  const content = (
    <div style={{ maxWidth: 260, padding: '4px 0' }}>
      <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, color: '#fff' }}>
        {name}
        {lifespan && (
          <Text style={{ fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.65)', marginLeft: 6 }}>
            {lifespan}
          </Text>
        )}
      </div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', lineHeight: '1.6' }}>
        {bio}
      </div>
      {achievements.length > 0 && (
        <div style={{ marginTop: 6, fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>
          {achievements.join('・')}
        </div>
      )}
    </div>
  )

  return (
    <Tooltip title={content} color="#1a1a2e" mouseEnterDelay={0.15}>
      {children}
    </Tooltip>
  )
}
```

- [ ] **Step 2: 在浏览器里验证悬停效果**

在 `src/pages/HomePage.jsx` 临时测试：
```jsx
import AuthorTooltip from '../components/AuthorTooltip.jsx'
import TextBlock from '../components/TextBlock.jsx'

export default function HomePage() {
  return (
    <div style={{ padding: 48 }}>
      <AuthorTooltip
        name="示例作家甲"
        born="1963"
        died={null}
        bio="中国当代作家，以乡土文学著称。"
        achievements={['茅盾文学奖']}
      >
        <span style={{ cursor: 'pointer', borderBottom: '1px dashed #999' }}>
          示例作家甲
        </span>
      </AuthorTooltip>
    </div>
  )
}
```

访问 `http://localhost:5173/`，悬停在作家名上，确认弹出深色卡片，显示生卒年、简介、奖项。

- [ ] **Step 3: 提交**

```bash
git add src/components/AuthorTooltip.jsx src/pages/HomePage.jsx
git commit -m "feat: 实现 AuthorTooltip 悬停简介弹窗组件"
```

---

## Task 5: 实现 ComparisonView 组件（文本对比布局）

**Files:**
- Create: `src/components/ComparisonView.jsx`

- [ ] **Step 1: 创建 `src/components/ComparisonView.jsx`**

```jsx
import { Card, Divider, Tag } from 'antd'
import TextBlock from './TextBlock.jsx'
import AuthorTooltip from './AuthorTooltip.jsx'

/**
 * ComparisonView - 文本对比布局，支持 1对1 和 1对多
 *
 * Props:
 *   caseData: object        案例数据（来自 case-xxx.json）
 *   sourcesMap: object      { sourceId: sourceInfo } 映射表，来自 sources.json
 *   workTitle: string       被抄作品名
 */
export default function ComparisonView({ caseData, sourcesMap, workTitle }) {
  const { type, left, right, sources } = caseData

  const panelStyle = {
    background: '#fafafa',
    borderRadius: 8,
    padding: '20px 24px',
    border: '1px solid #e8e8e8',
    flex: 1,
    minWidth: 0,
  }

  const labelStyle = {
    fontSize: 12,
    color: '#888',
    marginBottom: 12,
    display: 'block',
    letterSpacing: '0.05em',
  }

  if (type === '1to1') {
    const source = sourcesMap[caseData.sourceId]
    return (
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
        {/* 左侧：被抄作品 */}
        <div style={panelStyle}>
          <span style={labelStyle}>《{workTitle}》原文</span>
          <TextBlock segments={left} />
        </div>

        <Divider type="vertical" style={{ height: 'auto', alignSelf: 'stretch', margin: 0 }} />

        {/* 右侧：来源 */}
        <div style={panelStyle}>
          <span style={labelStyle}>
            来源：
            {source ? (
              <AuthorTooltip
                name={source.name}
                born={source.born}
                died={source.died}
                bio={source.bio}
              >
                <span style={{ cursor: 'pointer', borderBottom: '1px dashed #aaa' }}>
                  {source.name}
                </span>
              </AuthorTooltip>
            ) : caseData.sourceId}
            《{caseData.sourceWorkTitle}》（{caseData.sourceWorkYear}）
          </span>
          <TextBlock segments={right} />
        </div>
      </div>
    )
  }

  // 1对多
  return (
    <div>
      {/* 顶部：被抄作品原文 */}
      <div style={{ ...panelStyle, marginBottom: 24 }}>
        <span style={labelStyle}>《{workTitle}》原文</span>
        <TextBlock segments={left} />
      </div>

      {/* 底部：多个来源 */}
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {sources.map((src, i) => {
          const sourceInfo = sourcesMap[src.sourceId]
          return (
            <div key={i} style={{ ...panelStyle, minWidth: 220 }}>
              <span style={labelStyle}>
                来源 {i + 1}：
                {sourceInfo ? (
                  <AuthorTooltip
                    name={sourceInfo.name}
                    born={sourceInfo.born}
                    died={sourceInfo.died}
                    bio={sourceInfo.bio}
                  >
                    <span style={{ cursor: 'pointer', borderBottom: '1px dashed #aaa' }}>
                      {sourceInfo.name}
                    </span>
                  </AuthorTooltip>
                ) : src.sourceId}
                {src.sourceWorkTitle && `《${src.sourceWorkTitle}》`}
                {src.sourceWorkYear && `（${src.sourceWorkYear}）`}
              </span>
              <TextBlock segments={src.text} />
            </div>
          )
        })}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/components/ComparisonView.jsx
git commit -m "feat: 实现 ComparisonView 文本对比组件（支持1对1和1对多）"
```

---

## Task 6: 实现 AuthorCard 组件（首页作家卡片）

**Files:**
- Create: `src/components/AuthorCard.jsx`

- [ ] **Step 1: 创建 `src/components/AuthorCard.jsx`**

```jsx
import { Card, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import AuthorTooltip from './AuthorTooltip.jsx'

const { Title, Text } = Typography

/**
 * AuthorCard - 首页作家卡片，点击跳转到作家页
 *
 * Props:
 *   author: object  来自 authors.json 的作家数据
 */
export default function AuthorCard({ author }) {
  const navigate = useNavigate()
  const totalCases = author.works.reduce((sum, w) => sum + w.cases.length, 0)

  return (
    <AuthorTooltip
      name={author.name}
      born={author.born}
      died={author.died}
      bio={author.bio}
      achievements={author.achievements}
    >
      <Card
        hoverable
        onClick={() => navigate(`/author/${author.id}`)}
        style={{
          cursor: 'pointer',
          borderRadius: 10,
          border: '1px solid #e8e8e8',
          transition: 'box-shadow 0.2s',
        }}
        styles={{ body: { padding: '20px 24px' } }}
      >
        <Title level={4} style={{ margin: '0 0 6px', fontSize: 18, color: '#1a1a1a' }}>
          {author.name}
        </Title>
        <Text style={{ fontSize: 13, color: '#888' }}>
          {author.born}年生
        </Text>
        <div style={{ marginTop: 12 }}>
          <Text style={{ fontSize: 13, color: '#555' }}>
            {author.works.length} 部作品，共 {totalCases} 组对比
          </Text>
        </div>
      </Card>
    </AuthorTooltip>
  )
}
```

- [ ] **Step 2: 提交**

```bash
git add src/components/AuthorCard.jsx
git commit -m "feat: 实现 AuthorCard 作家卡片组件"
```

---

## Task 7: 实现 HomePage（作家卡片网格）

**Files:**
- Modify: `src/pages/HomePage.jsx`

- [ ] **Step 1: 完整实现 `src/pages/HomePage.jsx`**

```jsx
import { Typography, Row, Col, Divider } from 'antd'
import authorsData from '../data/authors.json'
import AuthorCard from '../components/AuthorCard.jsx'

const { Title, Paragraph } = Typography

export default function HomePage() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 24px' }}>
      <Title style={{ fontSize: 36, marginBottom: 8, letterSpacing: '-0.5px' }}>
        文本异曲同工
      </Title>
      <Paragraph style={{ fontSize: 16, color: '#666', marginBottom: 40 }}>
        收录 {authorsData.length} 位作家的文本对比案例，点击作家查看详情
      </Paragraph>

      <Row gutter={[24, 24]}>
        {authorsData.map((author) => (
          <Col xs={24} sm={12} md={8} key={author.id}>
            <AuthorCard author={author} />
          </Col>
        ))}
      </Row>
    </div>
  )
}
```

- [ ] **Step 2: 在浏览器验证首页**

访问 `http://localhost:5173/`，确认：
- 页面显示标题"文本异曲同工"
- 作家卡片网格正常显示（3列）
- 悬停卡片出现简介弹窗
- 点击卡片跳转到 `/author/author-001`

- [ ] **Step 3: 提交**

```bash
git add src/pages/HomePage.jsx
git commit -m "feat: 实现首页作家卡片网格"
```

---

## Task 8: 实现 AuthorPage（作家作品列表）

**Files:**
- Modify: `src/pages/AuthorPage.jsx`

- [ ] **Step 1: 完整实现 `src/pages/AuthorPage.jsx`**

```jsx
import { Typography, Breadcrumb, Card, Tag, Space } from 'antd'
import { useParams, useNavigate, Link } from 'react-router-dom'
import authorsData from '../data/authors.json'
import AuthorTooltip from '../components/AuthorTooltip.jsx'

const { Title, Paragraph, Text } = Typography

export default function AuthorPage() {
  const { authorId } = useParams()
  const navigate = useNavigate()
  const author = authorsData.find(a => a.id === authorId)

  if (!author) {
    return <div style={{ padding: 48 }}>找不到该作家</div>
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '40px 24px' }}>
      <Breadcrumb
        style={{ marginBottom: 32 }}
        items={[
          { title: <Link to="/">首页</Link> },
          { title: author.name },
        ]}
      />

      <Title style={{ fontSize: 32, marginBottom: 4 }}>{author.name}</Title>
      <Text style={{ color: '#888', fontSize: 14 }}>
        {author.born}年生{author.died ? `，${author.died}年逝` : ''}
      </Text>
      <Paragraph style={{ marginTop: 16, marginBottom: 8, color: '#555', fontSize: 15 }}>
        {author.bio}
      </Paragraph>
      {author.achievements.length > 0 && (
        <Space size={6} style={{ marginBottom: 40 }}>
          {author.achievements.map(a => (
            <Tag key={a} color="default" style={{ fontSize: 12 }}>{a}</Tag>
          ))}
        </Space>
      )}

      <Title level={3} style={{ fontSize: 18, marginBottom: 16 }}>涉及案例的作品</Title>
      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        {author.works.map(work => (
          <Card
            key={work.id}
            hoverable
            onClick={() => navigate(`/case/${work.cases[0]}`)}
            style={{ borderRadius: 8, border: '1px solid #e8e8e8' }}
            styles={{ body: { padding: '16px 20px' } }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <Text strong style={{ fontSize: 16 }}>《{work.title}》</Text>
                <Text style={{ color: '#888', fontSize: 13, marginLeft: 8 }}>{work.year}年</Text>
                <Paragraph style={{ margin: '6px 0 0', color: '#666', fontSize: 14 }}>
                  {work.bio}
                </Paragraph>
              </div>
              <Tag color="orange" style={{ flexShrink: 0, marginLeft: 12 }}>
                {work.cases.length} 组对比
              </Tag>
            </div>
          </Card>
        ))}
      </Space>
    </div>
  )
}
```

- [ ] **Step 2: 在浏览器验证作家页**

访问 `http://localhost:5173/`，点击作家卡片，确认：
- 面包屑导航显示"首页 / 作家名"
- 作品列表正确显示
- 点击作品卡片跳转到对比页

- [ ] **Step 3: 提交**

```bash
git add src/pages/AuthorPage.jsx
git commit -m "feat: 实现作家页作品列表"
```

---

## Task 9: 实现 CasePage（文本对比页）

**Files:**
- Modify: `src/pages/CasePage.jsx`

- [ ] **Step 1: 完整实现 `src/pages/CasePage.jsx`**

```jsx
import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { Typography, Breadcrumb, Spin, Button, Space } from 'antd'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import authorsData from '../data/authors.json'
import sourcesData from '../data/sources.json'
import ComparisonView from '../components/ComparisonView.jsx'

const { Title, Text } = Typography

// 将 sources 数组转为 { id: info } 映射
const sourcesMap = Object.fromEntries(sourcesData.map(s => [s.id, s]))

// 动态加载案例 JSON
async function loadCase(caseId) {
  const mod = await import(`../data/cases/${caseId}.json`)
  return mod.default
}

export default function CasePage() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const [caseData, setCaseData] = useState(null)
  const [loading, setLoading] = useState(true)

  // 找到当前案例属于哪个作家和作品
  let currentAuthor = null
  let currentWork = null
  for (const author of authorsData) {
    for (const work of author.works) {
      if (work.cases.includes(caseId)) {
        currentAuthor = author
        currentWork = work
        break
      }
    }
    if (currentAuthor) break
  }

  // 同一作品的其他案例（用于上下翻页）
  const allCasesInWork = currentWork?.cases ?? []
  const currentIndex = allCasesInWork.indexOf(caseId)
  const prevCaseId = currentIndex > 0 ? allCasesInWork[currentIndex - 1] : null
  const nextCaseId = currentIndex < allCasesInWork.length - 1 ? allCasesInWork[currentIndex + 1] : null

  useEffect(() => {
    setLoading(true)
    loadCase(caseId)
      .then(data => {
        setCaseData(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [caseId])

  if (loading) {
    return <div style={{ padding: 48, textAlign: 'center' }}><Spin size="large" /></div>
  }

  if (!caseData) {
    return <div style={{ padding: 48 }}>找不到该案例</div>
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
      <Breadcrumb
        style={{ marginBottom: 32 }}
        items={[
          { title: <Link to="/">首页</Link> },
          currentAuthor
            ? { title: <Link to={`/author/${currentAuthor.id}`}>{currentAuthor.name}</Link> }
            : null,
          currentWork ? { title: `《${currentWork.title}》` } : null,
        ].filter(Boolean)}
      />

      <div style={{ marginBottom: 32 }}>
        <Title style={{ fontSize: 24, marginBottom: 4 }}>
          {currentWork ? `《${currentWork.title}》` : caseId}
        </Title>
        {currentWork && (
          <Text style={{ color: '#888', fontSize: 14 }}>{currentWork.year}年出版</Text>
        )}
      </div>

      <ComparisonView
        caseData={caseData}
        sourcesMap={sourcesMap}
        workTitle={currentWork?.title ?? ''}
      />

      {allCasesInWork.length > 1 && (
        <div style={{ marginTop: 40, display: 'flex', justifyContent: 'space-between' }}>
          <Button
            icon={<LeftOutlined />}
            disabled={!prevCaseId}
            onClick={() => prevCaseId && navigate(`/case/${prevCaseId}`)}
          >
            上一组
          </Button>
          <Text style={{ color: '#888', fontSize: 13 }}>
            {currentIndex + 1} / {allCasesInWork.length}
          </Text>
          <Button
            iconPosition="end"
            icon={<RightOutlined />}
            disabled={!nextCaseId}
            onClick={() => nextCaseId && navigate(`/case/${nextCaseId}`)}
          >
            下一组
          </Button>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: 在浏览器做完整端到端测试**

访问 `http://localhost:5173/`：
1. 首页 → 作家卡片网格显示正常，悬停有简介
2. 点击作家 → 作家页，作品列表显示
3. 点击作品 → 对比页，文字颜色正确，1对1布局
4. 访问 `http://localhost:5173/case/case-002` → 1对多布局，三个来源并排显示
5. 来源作家名悬停有简介弹窗
6. 面包屑导航可以返回

- [ ] **Step 3: 提交**

```bash
git add src/pages/CasePage.jsx
git commit -m "feat: 实现对比页，完成三层导航全链路"
```

---

## Task 10: 构建验证 + 清理临时代码

**Files:**
- Modify: `src/App.css`（可删除无用样式）

- [ ] **Step 1: 运行构建，确认无报错**

```bash
npm run build
```

Expected: 输出 `dist/` 目录，无 error（warning 可忽略）

- [ ] **Step 2: 预览构建产物**

```bash
npm run preview
```

访问输出的本地地址（通常是 `http://localhost:4173/`），重复 Task 9 Step 2 的完整测试。

- [ ] **Step 3: 最终提交**

```bash
git add -A
git commit -m "feat: 完成作家文本对比展陈网站初版"
```

---

## 内容录入说明（每次添加新案例）

1. 在 `src/data/authors.json` 中新增或更新作家条目
2. 在 `src/data/sources.json` 中新增来源作家（如不存在）
3. 在 `src/data/cases/` 下新建 `case-XXX.json`
4. 在对应作家的 `works[].cases` 数组里加入新案例 id
5. 运行 `npm run dev` 查看效果
