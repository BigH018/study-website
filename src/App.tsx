import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Loading from './components/Loading'

// Each page is its own chunk so the first load stays small.
const Home = lazy(() => import('./pages/Home'))
const Practice = lazy(() => import('./pages/Practice'))
const SmartReview = lazy(() => import('./pages/SmartReview'))
const Flashcards = lazy(() => import('./pages/Flashcards'))
const ExplainIt = lazy(() => import('./pages/ExplainIt'))
const Cases = lazy(() => import('./pages/Cases'))
const Cloze = lazy(() => import('./pages/Cloze'))
const MatchSort = lazy(() => import('./pages/MatchSort'))
const MockExam = lazy(() => import('./pages/MockExam'))
const Results = lazy(() => import('./pages/Results'))
const Notes = lazy(() => import('./pages/Notes'))
const Settings = lazy(() => import('./pages/Settings'))
const Printables = lazy(() => import('./pages/Printables'))
const RealMocks = lazy(() => import('./pages/RealMocks'))
const TodayPlan = lazy(() => import('./pages/TodayPlan'))

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/review" element={<SmartReview />} />
          <Route path="/plan" element={<TodayPlan />} />
          <Route path="/flashcards" element={<Flashcards />} />
          <Route path="/explain" element={<ExplainIt />} />
          <Route path="/cases" element={<Cases />} />
          <Route path="/cases/:id" element={<Cases />} />
          <Route path="/cloze" element={<Cloze />} />
          <Route path="/match" element={<MatchSort />} />
          <Route path="/mock" element={<MockExam />} />
          <Route path="/results" element={<Results />} />
          <Route path="/results/:id" element={<Results />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/notes/:cat" element={<Notes />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/printables" element={<Printables />} />
          <Route path="/real-mocks" element={<RealMocks />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </Layout>
  )
}
