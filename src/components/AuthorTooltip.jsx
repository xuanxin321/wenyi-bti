import { Tooltip, Typography } from 'antd'

const { Text } = Typography

export default function AuthorTooltip({
  name,
  born,
  died,
  profileTag,
  bio,
  achievements = [],
  children,
}) {
  const lifespan = born ? `${born} - ${died ?? '至今'}` : null

  const content = (
    <div className="author-tooltip">
      <div className="author-tooltip-title">
        <span>{name}</span>
        {lifespan ? <Text className="author-tooltip-life">{lifespan}</Text> : null}
      </div>
      {profileTag ? <div className="author-tooltip-tag">{profileTag}</div> : null}
      <div className="author-tooltip-body">{bio}</div>
      {achievements.length > 0 ? <div className="author-tooltip-foot">{achievements.join(' · ')}</div> : null}
    </div>
  )

  return (
    <Tooltip title={content} color="#1f1a17" mouseEnterDelay={0.1}>
      {children}
    </Tooltip>
  )
}
