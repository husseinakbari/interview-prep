import {
  Atom,
  Braces,
  CodeXml,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  MessagesSquare,
  Network,
  Paintbrush,
  ShieldCheck,
  TestTubeDiagonal,
} from 'lucide-react'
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
    description: 'Scope, data structures, function calls, and asynchronous execution.',
    icon: Braces,
    order: [
      'ecmascript-versions',
      'arguments-and-parameters',
      'pass-by-value-and-reference',
      'javascript-loops',
      'slice-vs-splice',
      'set-and-map',
      'javascript-scope',
      'hoisting',
      'javascript-error-types',
      'shallow-copy',
      'deep-cloning',
      'this-keyword',
      'javascript-prototypes',
      'closures-and-currying',
      'javascript-engine-and-call-stack',
      'javascript-promises-and-async-await',
      'garbage-collection-and-memory-leaks',
    ],
  },
  {
    slug: 'html',
    palette: '[--accent:#f6ad8c] [--tint:#432b23]',
    title: 'HTML & SEO',
    description: 'Semantic markup, search indexing, and diagnosing missing pages.',
    icon: CodeXml,
    order: ['div-and-span', 'semantic-html', 'technical-seo', 'seo-debugging'],
  },
  {
    slug: 'css',
    palette: '[--accent:#f2afd1] [--tint:#442c3c]',
    title: 'CSS',
    description: 'Layout, positioning, animation, and organizing styles.',
    icon: Paintbrush,
    order: [
      'css-positioning',
      'flexbox',
      'grid',
      'css-transitions-and-transforms',
      'sass-and-scss',
      'css-modules',
    ],
  },
  {
    slug: 'browser',
    palette: '[--accent:#9fdce9] [--tint:#203c45]',
    title: 'Browser & HTTP',
    description: 'DOM events, requests, storage, caching, and offline apps.',
    icon: Globe,
    order: [
      'dom-event-propagation',
      'browser-storage',
      'http-and-network-fundamentals',
      'fetch-vs-axios',
      'web-cache-strategies',
      'service-workers',
      'progressive-web-apps',
    ],
  },
  {
    slug: 'react',
    palette: '[--accent:#a5d7fa] [--tint:#263947]',
    title: 'React',
    description: 'Rendering, state, hooks, component patterns, and profiling.',
    icon: Atom,
    order: [
      'dom-and-virtual-dom',
      'react-lifecycles',
      'react-keys',
      'state-immutability',
      'rules-of-hooks',
      'react-refs',
      'controlled-and-uncontrolled-components',
      'error-boundaries',
      'function-as-children',
      'react-higher-order-components',
      'react-performance',
      'react-memoization',
      'react-lazy-loading',
      'react-startup-performance',
      'react-interaction-performance',
    ],
  },
  {
    slug: 'nextjs',
    palette: '[--accent:#d2d7fe] [--tint:#33364a]',
    title: 'Next.js',
    description: 'Routing, rendering strategies, image delivery, and caching.',
    icon: Layers,
    order: [
      'nextjs-pages-and-app-router',
      'nextjs-rendering-strategies',
      'nextjs-image-and-caching',
    ],
  },
  {
    slug: 'performance',
    palette: '[--accent:#f9cb9b] [--tint:#483724]',
    title: 'Web Performance',
    description: 'Trace browser rendering, measure Core Web Vitals, and prioritize downloads.',
    icon: Gauge,
    order: [
      'browser-rendering-phases',
      'core-web-vitals',
      'browser-resource-hints',
      'code-splitting-and-tree-shaking',
    ],
  },
  {
    slug: 'security',
    palette: '[--accent:#b7c8ff] [--tint:#293653]',
    title: 'Security & Auth',
    description: 'Browser protections, sign-in, sessions, and delegated access.',
    icon: ShieldCheck,
    order: [
      'cors-and-browser-security',
      'browser-sessions-and-api-tokens',
      'web-sign-in-flows',
      'oauth-oidc-and-sso',
    ],
  },
  {
    slug: 'testing',
    palette: '[--accent:#92ded3] [--tint:#203e39]',
    title: 'Testing',
    description: 'Plan coverage and practice unit, API, React, and browser tests.',
    icon: TestTubeDiagonal,
    order: [
      'javascript-and-react-testing',
      'unit-testing',
      'react-testing',
      'integration-testing',
      'browser-testing',
      'test-quality',
    ],
  },
  {
    slug: 'git',
    palette: '[--accent:#f4ae9e] [--tint:#442d29]',
    title: 'Git & Build Tools',
    description: 'Branch history, collaboration, and JavaScript builds.',
    icon: GitBranch,
    order: ['fetch-pull-merge-rebase', 'javascript-bundlers'],
  },
  {
    slug: 'system-design',
    palette: '[--accent:#acdc9d] [--tint:#2b402c]',
    title: 'System Design',
    description: 'Software design principles, architecture patterns, and scaling decisions.',
    icon: Network,
    order: [
      'solid-principles',
      'javascript-design-patterns',
      'cdn-and-edge-caching',
      'url-shortener',
    ],
  },
  {
    slug: 'behavioral',
    palette: '[--accent:#e6b9f1] [--tint:#3e2e45]',
    title: 'Behavioral',
    description: 'Practice stories about technical decisions, ownership, and mentoring.',
    icon: MessagesSquare,
    order: ['star-stories'],
  },
].map(({ order, ...category }) => {
  const rank = new Map(order.map((slug, index) => [slug, index]))
  const docs = Object.entries(markdownFiles)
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
    .filter((doc) => doc.slides.length > 0)
    .sort((a, b) => (rank.get(a.slug) ?? order.length) - (rank.get(b.slug) ?? order.length))
  return { ...category, docs }
})

export type Category = (typeof categories)[number]
export type StudyDoc = Category['docs'][number]
