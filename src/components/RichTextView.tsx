import React from 'react'

interface LexicalNode {
  type?: string
  tag?: string
  text?: string
  format?: number
  listType?: string
  children?: LexicalNode[]
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function extractHeadings(content: unknown): Array<{ id: string; text: string }> {
  const root = (content as { root?: LexicalNode } | null)?.root
  if (!root?.children) return []
  const headings: Array<{ id: string; text: string }> = []
  for (const node of root.children) {
    if (node.type === 'heading' && (node.tag === 'h2' || node.tag === 'h3')) {
      const txt = (node.children || []).map((c) => c.text || '').join('')
      if (txt) headings.push({ id: slugifyHeading(txt), text: txt })
    }
  }
  return headings
}

function renderInline(nodes?: LexicalNode[]): React.ReactNode {
  if (!nodes) return null
  return nodes.map((n, i) => {
    if (n.type === 'text') {
      const fmt = n.format || 0
      let el: React.ReactNode = n.text || ''
      if (fmt & 16) el = <code key={i}>{el}</code>
      if (fmt & 1) el = <strong key={i}>{el}</strong>
      if (fmt & 2) el = <em key={i}>{el}</em>
      return <React.Fragment key={i}>{el}</React.Fragment>
    }
    return <React.Fragment key={i}>{renderInline(n.children)}</React.Fragment>
  })
}

export function RichTextView({ content }: { content: unknown }) {
  const root = (content as { root?: LexicalNode } | null)?.root
  if (!root?.children) return null

  return (
    <>
      {root.children.map((node, idx) => {
        const text = (node.children || []).map((c) => c.text || '').join('')
        if (node.type === 'heading' && node.tag === 'h2') {
          return <h2 key={idx} id={slugifyHeading(text)}>{renderInline(node.children)}</h2>
        }
        if (node.type === 'heading' && node.tag === 'h3') {
          return <h3 key={idx} id={slugifyHeading(text)}>{renderInline(node.children)}</h3>
        }
        if (node.type === 'quote') {
          return <blockquote key={idx}>{renderInline(node.children)}</blockquote>
        }
        if (node.type === 'list') {
          const Tag = node.listType === 'number' ? 'ol' : 'ul'
          return (
            <Tag key={idx}>
              {(node.children || []).map((li, liIdx) => (
                <li key={liIdx}>{renderInline(li.children)}</li>
              ))}
            </Tag>
          )
        }
        if (node.type === 'paragraph') {
          if (node.children?.length === 1 && ((node.children[0].format || 0) & 16)) {
            return (
              <pre key={idx}>
                <code>{node.children[0].text}</code>
              </pre>
            )
          }
          return <p key={idx}>{renderInline(node.children)}</p>
        }
        return null
      })}
    </>
  )
}
