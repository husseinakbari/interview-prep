import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { backLink, categoryDescription, categoryHeading, detailPage } from '@/shared/ui'

export function NotFoundPage() {
  return (
    <main className={detailPage}>
      <Link to="/" className={backLink}>
        <ArrowLeft size={17} aria-hidden /> Back to library
      </Link>
      <h1 className={categoryHeading}>Page not found</h1>
      <p className={categoryDescription}>Open the library to choose a category or document.</p>
    </main>
  )
}
