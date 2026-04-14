export const storageKey = 'wenyi-bti-site-settings'

export const fontPresets = [
  {
    label: '宋体展陈',
    value: '"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", serif',
  },
  {
    label: '雅正文案',
    value: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
  },
  {
    label: '档案标题',
    value: '"LXGW WenKai", "STKaiti", "KaiTi", serif',
  },
]

export const defaultSiteSettings = {
  theme: {
    paper: '#f5efe5',
    paperStrong: '#e7dac8',
    panel: '#fffaf2',
    ink: '#201b18',
    muted: '#74685d',
    accent: '#8e4b31',
    accentSoft: '#d9b29f',
    line: '#d6c3b0',
    glow: '#efe0d0',
  },
  typography: {
    display: fontPresets[0].value,
    body: fontPresets[1].value,
    mono: '"IBM Plex Mono", "SFMono-Regular", Consolas, monospace',
  },
  home: {
    kicker: '文本并读展陈',
    title: '文本异曲同工之妙',
    summary: '文字若只是偶然相逢，也未必会相认得这样准确。',
    editorialNote: '有些文字若只是偶然相逢，也未必会相认得这样准确。',
  },
  navigation: {
    homeLabel: '作家目录',
    submissionLabel: '读者留言',
    studioLabel: '维护台',
  },
  submission: {
    title: '读者留言',
    description: '入口位置先保留，留言功能与公开展示后续接入。',
    status: '待开发',
  },
  studio: {
    title: '站点维护台',
    description: '这里用于快速微调颜色、字体和首页文案，不碰案例数据本身。',
  },
}

export function mergeSiteSettings(base, overrides = {}) {
  const output = { ...base }
  for (const [key, value] of Object.entries(overrides)) {
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      base[key] &&
      typeof base[key] === 'object' &&
      !Array.isArray(base[key])
    ) {
      output[key] = mergeSiteSettings(base[key], value)
    } else {
      output[key] = value
    }
  }
  return output
}

export function hydrateSiteSettings(rawValue) {
  if (!rawValue) return defaultSiteSettings

  try {
    const parsed = JSON.parse(rawValue)

    if (parsed?.home?.title === '文本异曲同工') {
      delete parsed.home.title
    }
    if (
      parsed?.home?.summary === '把零散截图整理成可追踪、可比对、可持续补录的文字档案。' ||
      parsed?.home?.summary === '把散落在不同作品里的句法回声、意象呼应与写法巧合并置呈现，供读者细读、比较与回味。'
    ) {
      delete parsed.home.summary
    }
    if (
      parsed?.home?.editorialNote === '这里强调的是文本之间的异曲同工之妙，以及值得反复并读的细部呼应，而不是替读者预设结论。' ||
      parsed?.home?.editorialNote === '当前版本优先服务持续录入和阅读，不依赖作者头像，统一改用文字封面。'
    ) {
      delete parsed.home.editorialNote
    }
    if (parsed?.navigation?.submissionLabel === '读者投稿' || parsed?.navigation?.submissionLabel === '留言') {
      delete parsed.navigation.submissionLabel
    }
    if (
      parsed?.submission?.title === '读者投稿入口' ||
      parsed?.submission?.title === '读者补充入口' ||
      parsed?.submission?.title === '留言入口'
    ) {
      delete parsed.submission.title
    }
    if (
      parsed?.submission?.description === '如果你读到值得并读的片段，后续可以从这里补充线索、版本信息与阅读说明。' ||
      parsed?.submission?.description === '留言模块先保留模板与页面结构，具体收集、展示与审核方式后续再接入。'
    ) {
      delete parsed.submission.description
    }
    if (parsed?.submission?.status === '即将开放') {
      delete parsed.submission.status
    }

    return mergeSiteSettings(defaultSiteSettings, parsed)
  } catch {
    return defaultSiteSettings
  }
}

export function buildCssVariables(settings) {
  return {
    '--site-paper': settings.theme.paper,
    '--site-paper-strong': settings.theme.paperStrong,
    '--site-panel': settings.theme.panel,
    '--site-ink': settings.theme.ink,
    '--site-muted': settings.theme.muted,
    '--site-accent': settings.theme.accent,
    '--site-accent-soft': settings.theme.accentSoft,
    '--site-line': settings.theme.line,
    '--site-glow': settings.theme.glow,
    '--font-display': settings.typography.display,
    '--font-body': settings.typography.body,
    '--font-mono': settings.typography.mono,
  }
}
