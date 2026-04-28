import React, { useState, Suspense, lazy } from 'react'
import { AnimatePresence, motion }  from 'framer-motion'
import Navbar       from './components/Navbar.jsx'
import { ToastProvider } from './components/Toast.jsx'

// Code-split each page
const Dashboard     = lazy(() => import('./pages/Dashboard.jsx'))
const TrackerPage   = lazy(() => import('./pages/TrackerPage.jsx'))
const CalendarPage  = lazy(() => import('./pages/CalendarPage.jsx'))
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx'))
const LogPage       = lazy(() => import('./pages/LogPage.jsx'))

const PAGE_MAP = {
  dashboard: Dashboard,
  tracker:   TrackerPage,
  calendar:  CalendarPage,
  analytics: AnalyticsPage,
  log:       LogPage,
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#22d3ee] border-t-transparent animate-spin" />
        <span className="text-[11px] text-slate-600 font-medium tracking-widest uppercase">Loading…</span>
      </div>
    </div>
  )
}

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  enter:   { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.18, ease: 'easeIn' } },
}

export default function App() {
  const [tab, setTab] = useState('dashboard')
  const Page = PAGE_MAP[tab] ?? Dashboard

  return (
    <ToastProvider>
      <div className="min-h-screen"
        style={{ background: 'linear-gradient(160deg, #06060f 0%, #0b0b1a 60%, #06060f 100%)' }}>
        <Navbar activeTab={tab} onTabChange={setTab} />
        <main className="max-w-screen-xl mx-auto px-4 md:px-6 pt-6">
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                variants={pageVariants}
                initial="initial"
                animate="enter"
                exit="exit"
              >
                <Page />
              </motion.div>
            </AnimatePresence>
          </Suspense>
        </main>
      </div>
    </ToastProvider>
  )
}
