import { Link } from 'react-router-dom'
import AuthorTooltip from './AuthorTooltip.jsx'

export default function AuthorName({ author, className, to, as = 'span' }) {
  const Element = as
  const content = to ? (
    <Link className={className} to={to}>
      {author.name}
    </Link>
  ) : (
    <Element className={className}>{author.name}</Element>
  )

  return (
    <AuthorTooltip
      name={author.name}
      born={author.born}
      died={author.died}
      profileTag={author.profileTag}
      bio={author.bio}
      achievements={author.achievements}
    >
      {content}
    </AuthorTooltip>
  )
}
