import { Atom, Braces, MessagesSquare, Network, Paintbrush, TestTubeDiagonal } from 'lucide-react'
import type { StudyMarkdown } from '@/shared/lib'

const markdownFiles = import.meta.glob<StudyMarkdown>('./content/*/*.md', {
  eager: true,
  import: 'default',
  query: '?study',
})

export const categories = [
  {
    slug: 'javascript',
    palette: '[--accent:#f5ce83] [--tint:#3c3020]',
    title: 'JavaScript',
    description: 'Language fundamentals, async code, and the browser runtime.',
    icon: Braces,
  },
  {
    slug: 'react',
    palette: '[--accent:#a5d7fa] [--tint:#263947]',
    title: 'React',
    description: 'Components, hooks, and how React updates the UI.',
    icon: Atom,
  },
  {
    slug: 'css',
    palette: '[--accent:#f2afd1] [--tint:#442c3c]',
    title: 'CSS',
    description: 'Styling, layout, and the cascade.',
    icon: Paintbrush,
  },
  {
    slug: 'testing',
    palette: '[--accent:#92ded3] [--tint:#203e39]',
    title: 'Testing',
    description: 'Unit, component, and browser tests for JavaScript and React.',
    icon: TestTubeDiagonal,
  },
  {
    slug: 'system-design',
    palette: '[--accent:#acdc9d] [--tint:#2b402c]',
    title: 'System Design',
    description: 'Architecture, scaling, and trade-offs to talk through.',
    icon: Network,
  },
  {
    slug: 'behavioral',
    palette: '[--accent:#e6b9f1] [--tint:#3e2e45]',
    title: 'Behavioral',
    description: 'Real examples of collaboration, ownership, and growth.',
    icon: MessagesSquare,
  },
].map((category) => ({
  ...category,
  docs: Object.entries(markdownFiles)
    .filter(([path]) => path.startsWith(`./content/${category.slug}/`))
    .map(([path, { markdown, highlights }]) => {
      const slug = path.slice(path.lastIndexOf('/') + 1, -3)
      const slides = markdown
        .split(/^<!-- slide -->[ \t]*$/m)
        .map((slide) => slide.trim())
        .filter(Boolean)
      return {
        slug,
        title: slides[0]?.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? slug.replaceAll('-', ' '),
        slides,
        highlights,
        path: `/categories/${category.slug}/${slug}`,
      }
    })
    .filter((doc) => doc.slides.length > 0),
}))

export type Category = (typeof categories)[number]
export type StudyDoc = Category['docs'][number]
