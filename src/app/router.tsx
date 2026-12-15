import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import {
  categories,
  legacyDeckPaths,
  codeChallengeCategory,
  codeChallenges,
} from '@/entities/study-catalog'
import { CategoryPage, CodeChallengeCategoryPage } from '@/pages/category'
import { CodeChallengePage } from '@/pages/code-challenge'
import { LibraryPage } from '@/pages/library'
import { NotFoundPage } from '@/pages/not-found'
import { detailPage } from '@/shared/ui'
import Header from './layout/Header'

const DocumentPage = lazy(() => import('@/pages/document'))

function CatalogRoute() {
  const { categorySlug, docSlug } = useParams()
  const { search, hash } = useLocation()
  const replacement = legacyDeckPaths.get(`${categorySlug}/${docSlug}`)
  if (replacement)
    return <Navigate replace to={{ pathname: `/categories/${replacement}`, search, hash }} />
  const category = categories.find((entry) => entry.slug === categorySlug)
  if (!category) return <NotFoundPage />
  if (!docSlug) return <CategoryPage category={category} />
  const doc = category.docs.find((entry) => entry.slug === docSlug)
  if (!doc) return <NotFoundPage />

  return (
    <Suspense
      fallback={
        <main className={detailPage} role="status">
          Loading deck…
        </main>
      }
    >
      <DocumentPage key={doc.path} category={category} doc={doc} />
    </Suspense>
  )
}

function CodeChallengeRoute() {
  const { challengeSlug } = useParams()
  const challenge = codeChallenges.find(({ slug }) => slug === challengeSlug)
  return challenge ? (
    <CodeChallengePage key={challenge.slug} challenge={challenge} />
  ) : (
    <NotFoundPage />
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<LibraryPage />} />
        <Route path={codeChallengeCategory.path} element={<CodeChallengeCategoryPage />} />
        <Route
          path={`${codeChallengeCategory.path}/:challengeSlug`}
          element={<CodeChallengeRoute />}
        />
        <Route path="/categories/:categorySlug" element={<CatalogRoute />} />
        <Route path="/categories/:categorySlug/:docSlug" element={<CatalogRoute />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
