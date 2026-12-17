import { categories } from './catalog'

function slideText(markdown: string) {
  // Keep code literal, including operators and template strings.
  return markdown
    .split(/^(?:~~~|```).*$/m)
    .map((part, index) =>
      index % 2
        ? part
        : part
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
            .replace(/^\|[ :|-]+\|$|^#{1,6} |^[-*] /gm, '')
            .replace(/\*\*|`/g, '')
            .replace(/\s*\|\s*/g, ' '),
    )
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function buildIndex() {
  return categories.flatMap((category) =>
    category.docs.flatMap((doc) =>
      doc.slides.map((markdown, index) => {
        const [heading, ...lines] = markdown.split('\n')
        const title = slideText(heading)
        const body = slideText(lines.join('\n'))
        return {
          category,
          doc,
          slide: { index, title },
          body,
          text: (title + ' ' + body).toLowerCase(),
        }
      }),
    ),
  )
}

function excerpt(body: string, position: number) {
  // Prefer whole words, but keep long lines of code bounded.
  const left = Math.max(0, position - 48)
  const space = body.indexOf(' ', left)
  const start = left && space >= left && space < position ? space + 1 : left
  const right = start + 155
  const lastSpace = body.lastIndexOf(' ', right)
  const end = right < body.length && lastSpace > right - 25 ? lastSpace : right
  return (start ? '…' : '') + body.slice(start, end) + (end < body.length ? '…' : '')
}

let index: ReturnType<typeof buildIndex> | undefined

export function searchSlides(query: string) {
  const phrase = query.trim().toLowerCase().replace(/\s+/g, ' ')
  if (!phrase) return []
  const terms = phrase.split(' ')
  index ??= buildIndex()
  return index
    .filter(({ text }) => terms.every((term) => text.includes(term)))
    .map(({ category, doc, slide, body }) => {
      const title = slide.title.toLowerCase()
      const lower = body.toLowerCase()
      const exact = lower.indexOf(phrase)
      const position =
        exact >= 0 ? exact : lower.indexOf(terms.find((term) => lower.includes(term)) ?? '')
      const score = title === phrase ? 3 : title.includes(phrase) ? 2 : exact >= 0 ? 1 : 0
      return { category, doc, slide, preview: excerpt(body, position), score }
    })
    .sort((a, b) => b.score - a.score)
}
