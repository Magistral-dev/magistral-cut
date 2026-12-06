import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout'
import { useTranslation } from 'react-i18next'

const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Services = lazy(() => import('../pages/Services'))
const Projects = lazy(() => import('../pages/Projects'))
const Furniture = lazy(() => import('../pages/Furniture'))
const Innovation = lazy(() => import('../pages/Innovation'))
const Contact = lazy(() => import('../pages/Contact'))
const Legal = lazy(() => import('../pages/Legal'))
const Privacy = lazy(() => import('../pages/Privacy'))
const NotFound = lazy(() => import('../pages/NotFound'))

export default function AppRouter() {
  const { t } = useTranslation()
  return (
    <Suspense fallback={<div className="route-loading" role="status">{t('common.loading')}</div>}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="realisations" element={<Projects />} />
          <Route path="mobilier" element={<Furniture />} />
          <Route path="innovations" element={<Innovation />} />
          <Route path="contact" element={<Contact />} />
          <Route path="mentions-legales" element={<Legal />} />
          <Route path="confidentialite" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
