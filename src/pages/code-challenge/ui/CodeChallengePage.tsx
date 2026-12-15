import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { codeChallengeCategory } from '@/entities/study-catalog'
import type { CodeChallenge } from '@/entities/study-catalog'
import { backLink, categoryHeading, detailPage } from '@/shared/ui'
import { CodeBlock } from '@/shared/ui/CodeBlock'

export function CodeChallengePage({ challenge }: { challenge: CodeChallenge }) {
  const [solutionVisible, setSolutionVisible] = useState(false)
  const { slug, title, language, question, resultFormat, input, output, starterCode, solution } =
    challenge
  const code = solutionVisible ? solution : starterCode

  return (
    <main className={`${detailPage} ${codeChallengeCategory.palette}`}>
      <Link to={codeChallengeCategory.path} className={backLink}>
        <ArrowLeft size={17} aria-hidden /> {codeChallengeCategory.title}
      </Link>
      <h1 className={categoryHeading}>{title}</h1>
      <article className="mt-5 rounded-[15px] border border-line bg-surface p-4 min-[641px]:p-6">
        <p className="mt-3 max-w-[72ch] text-sm/relaxed text-mist">{question}</p>
        <p className="mt-2 max-w-[72ch] text-sm/relaxed text-mist">{resultFormat}</p>

        <dl className="my-5 grid gap-3 rounded-lg bg-surface-raised p-4 text-sm">
          <div>
            <dt className="mb-1 font-bold text-mint">Example input</dt>
            <dd className="break-words font-mono">{input}</dd>
          </div>
          <div>
            <dt className="mb-1 font-bold text-mint">Expected output</dt>
            <dd className="font-mono">{output}</dd>
          </div>
        </dl>

        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="font-display font-bold" aria-live="polite">
            {solutionVisible ? 'Solution' : 'Starter code'}
          </h2>
          <button
            type="button"
            className="rounded-lg bg-mint px-4 py-2 text-sm font-bold text-on-mint hover:bg-mint-hover"
            aria-controls={`${slug}-code`}
            onClick={() => setSolutionVisible((visible) => !visible)}
          >
            {solutionVisible ? 'Show starter' : 'Solve'}
          </button>
        </div>
        <div id={`${slug}-code`}>
          <CodeBlock source={code.source} language={language} tokens={code.tokens} />
        </div>
      </article>
    </main>
  )
}
