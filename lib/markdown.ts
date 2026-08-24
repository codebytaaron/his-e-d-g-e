// Minimal, dependency-free Markdown -> HTML renderer.
//
// Scope is intentionally small: headings, paragraphs, bold/italic, links,
// and lists. All input is HTML-escaped *before* any markdown syntax is
// turned into tags, so raw HTML/script typed into the admin editor can
// never execute — this matters because post authorship is a shared admin
// password rather than a trusted per-user account.

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/** Applies inline formatting (bold, italic, links) to already-escaped text. */
function renderInline(escaped: string): string {
  let html = escaped

  // Links: [text](https://example.com) — only allow http(s)/mailto to avoid javascript: URLs.
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|mailto:[^\s)]+)\)/g, (_m, text, href) => {
    return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`
  })

  // Bold: **text**
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  // Italic: *text*
  html = html.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em>$1</em>')

  return html
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n')
  const htmlParts: string[] = []
  let listBuffer: string[] = []

  const flushList = () => {
    if (listBuffer.length > 0) {
      htmlParts.push(`<ul>${listBuffer.join('')}</ul>`)
      listBuffer = []
    }
  }

  let paragraphBuffer: string[] = []
  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      htmlParts.push(`<p>${paragraphBuffer.join(' ')}</p>`)
      paragraphBuffer = []
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()

    if (line === '') {
      flushParagraph()
      flushList()
      continue
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/)
    if (headingMatch) {
      flushParagraph()
      flushList()
      const level = headingMatch[1].length
      htmlParts.push(`<h${level}>${renderInline(escapeHtml(headingMatch[2]))}</h${level}>`)
      continue
    }

    const listMatch = line.match(/^[-*]\s+(.*)$/)
    if (listMatch) {
      flushParagraph()
      listBuffer.push(`<li>${renderInline(escapeHtml(listMatch[1]))}</li>`)
      continue
    }

    flushList()
    paragraphBuffer.push(renderInline(escapeHtml(line)))
  }

  flushParagraph()
  flushList()

  return htmlParts.join('\n')
}
