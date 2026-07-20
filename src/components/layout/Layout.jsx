import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import PageTransition from './PageTransition'
import BackToTop from '../ui/BackToTop'
import QuickApplyWidget from '../ui/QuickApplyWidget'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <Navbar />
      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <BackToTop />
      <QuickApplyWidget />
    </div>
  )
}
