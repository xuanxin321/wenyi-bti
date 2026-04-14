import AuthorTooltip from './AuthorTooltip.jsx'
import TextBlock from './TextBlock.jsx'

function formatBookTitle(title) {
  if (!title) return ''
  return `《${title.replace(/^《/, '').replace(/》$/, '')}》`
}

function ComparisonLabel({ source, sourceId, workTitle, workYear, indexLabel }) {
  return (
    <div className="comparison-source-label">
      {indexLabel ? <span>{indexLabel}</span> : null}
      {source ? (
        <AuthorTooltip
          name={source.name}
          born={source.born}
          died={source.died}
          profileTag={source.profileTag}
          bio={source.bio}
        >
          <span className="comparison-source-name">{source.name}</span>
        </AuthorTooltip>
      ) : (
        <span>{sourceId}</span>
      )}
      {workTitle ? <span>{workTitle}</span> : null}
      {workYear ? <span>{workYear}</span> : null}
    </div>
  )
}

function ComparisonCue() {
  return (
    <div className="comparison-cue" role="note" aria-label="阅读提示">
      <span className="comparison-cue-kicker">阅读提示</span>
      <span className="comparison-cue-text">同色片段可以连起来看，先扫颜色，再细读文字，会更容易看见彼此呼应的落点。</span>
    </div>
  )
}

export default function ComparisonView({ caseData, sourcesMap, workTitle }) {
  if (caseData.type === '1to1') {
    const source = sourcesMap[caseData.sourceId]

    return (
      <div className="comparison-stack">
        <ComparisonCue />

        <div className="comparison-grid single">
          <section className="comparison-panel">
            <p className="comparison-panel-label">《{workTitle}》片段</p>
            <TextBlock segments={caseData.left} />
          </section>

          <section className="comparison-panel">
            <ComparisonLabel
              source={source}
              sourceId={caseData.sourceId}
              workTitle={formatBookTitle(caseData.sourceWorkTitle)}
              workYear={caseData.sourceWorkYear ? `(${caseData.sourceWorkYear})` : ''}
            />
            <TextBlock segments={caseData.right} />
          </section>
        </div>
      </div>
    )
  }

  return (
    <div className="comparison-stack">
      <ComparisonCue />

      <section className="comparison-panel comparison-panel-primary">
        <p className="comparison-panel-label">《{workTitle}》片段</p>
        <TextBlock segments={caseData.left} />
      </section>

      <div className="comparison-grid multiple">
        {caseData.sources.map((sourceEntry, index) => (
          <section className="comparison-panel" key={`${sourceEntry.sourceId}-${index}`}>
            <ComparisonLabel
              source={sourcesMap[sourceEntry.sourceId]}
              sourceId={sourceEntry.sourceId}
              workTitle={formatBookTitle(sourceEntry.sourceWorkTitle)}
              workYear={sourceEntry.sourceWorkYear ? `(${sourceEntry.sourceWorkYear})` : ''}
              indexLabel={caseData.sources.length > 1 ? `并读 ${index + 1}` : null}
            />
            <TextBlock segments={sourceEntry.text} />
          </section>
        ))}
      </div>
    </div>
  )
}
