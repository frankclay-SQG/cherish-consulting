import React, { lazy, Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './AppRoutes'
import { InitialDataContext, type InitialData } from './lib/initialData'
import './styles/index.css'

const StudioPage = lazy(() => import('./studio/StudioPage'))

const root = document.getElementById('root')!
const data: InitialData = JSON.parse(document.getElementById('initial-data')?.textContent || '{}')

const app = (
  <React.StrictMode>
    <InitialDataContext.Provider value={data}>
      <BrowserRouter>
        <AppRoutes studio={<Suspense fallback={null}><StudioPage /></Suspense>} />
      </BrowserRouter>
    </InitialDataContext.Provider>
  </React.StrictMode>
)

// Pages arrive as finished HTML, so React attaches to it. The Studio and `vite dev` start empty.
if (root.hasChildNodes()) ReactDOM.hydrateRoot(root, app)
else ReactDOM.createRoot(root).render(app)
