import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

const PageLoading = () => (
  <div className="container py-5 text-center" role="status">
    <span className="spinner-border text-secondary" aria-hidden="true"></span>
    <span className="visually-hidden">載入中…</span>
  </div>
)

const Layout = () => {
  const { pathname } = useLocation()

  // Start each page at the top instead of keeping the previous scroll position.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="d-flex flex-column min-vh-100">
      <a href="#main-content" className="visually-hidden-focusable skip-link">
        跳到主要內容
      </a>
      <Header />
      <main id="main-content" className="flex-grow-1" tabIndex={-1}>
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default Layout
