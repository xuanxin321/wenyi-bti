import { Button, Card, ColorPicker, Input, Select, Space, message } from 'antd'
import PageHero from '../components/PageHero.jsx'
import { fontPresets } from '../config/siteConfig.js'
import { useSiteTheme } from '../context/SiteThemeContext.jsx'

function colorValue(color) {
  return typeof color === 'string' ? color : color.toHexString()
}

export default function StudioPage() {
  const { settings, patchSettings, resetSettings } = useSiteTheme()
  const [messageApi, contextHolder] = message.useMessage()

  const copySettings = async () => {
    await navigator.clipboard.writeText(JSON.stringify(settings, null, 2))
    messageApi.success('当前维护配置已复制')
  }

  return (
    <div className="page-wrap">
      {contextHolder}
      <PageHero
        kicker="维护台"
        title={settings.studio.title}
        description={settings.studio.description}
      />

      <div className="studio-grid">
        <Card title="首页文案" className="studio-card" styles={{ body: { display: 'grid', gap: 16 } }}>
          <label className="studio-field">
            <span>首页标题</span>
            <Input
              value={settings.home.title}
              onChange={(event) => patchSettings({ home: { title: event.target.value } })}
            />
          </label>
          <label className="studio-field">
            <span>首页副文案</span>
            <Input.TextArea
              rows={4}
              value={settings.home.summary}
              onChange={(event) => patchSettings({ home: { summary: event.target.value } })}
            />
          </label>
        </Card>

        <Card title="颜色与字体" className="studio-card" styles={{ body: { display: 'grid', gap: 16 } }}>
          <label className="studio-field">
            <span>纸张底色</span>
            <ColorPicker
              value={settings.theme.paper}
              onChange={(color) => patchSettings({ theme: { paper: colorValue(color) } })}
              showText
            />
          </label>
          <label className="studio-field">
            <span>主文字色</span>
            <ColorPicker
              value={settings.theme.ink}
              onChange={(color) => patchSettings({ theme: { ink: colorValue(color) } })}
              showText
            />
          </label>
          <label className="studio-field">
            <span>强调色</span>
            <ColorPicker
              value={settings.theme.accent}
              onChange={(color) => patchSettings({ theme: { accent: colorValue(color) } })}
              showText
            />
          </label>
          <label className="studio-field">
            <span>标题字体</span>
            <Select
              value={settings.typography.display}
              onChange={(value) => patchSettings({ typography: { display: value } })}
              options={fontPresets.map((preset) => ({ label: preset.label, value: preset.value }))}
            />
          </label>
          <label className="studio-field">
            <span>正文字体</span>
            <Select
              value={settings.typography.body}
              onChange={(value) => patchSettings({ typography: { body: value } })}
              options={fontPresets.map((preset) => ({ label: preset.label, value: preset.value }))}
            />
          </label>
        </Card>

        <Card title="维护操作" className="studio-card" styles={{ body: { display: 'grid', gap: 16 } }}>
          <p className="studio-note">
            当前修改会先保存在本浏览器中，适合你快速试颜色、试标题和试字体。
          </p>
          <Space wrap>
            <Button type="primary" onClick={copySettings}>
              复制当前配置
            </Button>
            <Button onClick={resetSettings}>恢复默认</Button>
          </Space>
        </Card>
      </div>
    </div>
  )
}
