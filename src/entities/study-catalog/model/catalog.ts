import { Atom, Braces, MessagesSquare, Network } from 'lucide-react'
import type { StudyMarkdown } from '@/shared/lib'

const markdownFiles = import.meta.glob<StudyMarkdown>('./content/*/*.md', {
  eager: true,
  import: 'default',
  query: '?study',
})

export const categories = [
  {
    slug: 'javascript',
    palette: '[--accent:#79500d] [--tint:#f6ecd2]',
    title: 'JavaScript',
    description: 'Language fundamentals, async code, and the browser runtime.',
    icon: Braces,
  },
  {
    slug: 'react',
    palette: '[--accent:#326184] [--tint:#e5eef7]',
    title: 'React',
    description: 'Components, hooks, and how React updates the UI.',
    icon: Atom,
  },
  {
    slug: 'system-design',
    palette: '[--accent:#486341] [--tint:#e6eedf]',
    title: 'System Design',
    description: 'Architecture, scaling, and trade-offs to talk through.',
    icon: Network,
  },
  {
    slug: 'behavioral',
    palette: '[--accent:#72507d] [--tint:#f0e7f2]',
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
