import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { USE_HASH_ROUTER } from './config/site'

// Links shared while the site used hash routing (…/#/about) still work: turn
// them into the real page URL. On first load this happens before the router
// starts; if one is opened later in the same tab, load the real page instead.
let movedFromHash = false
if (!USE_HASH_ROUTER) {
  const hashRouteUrl = () =>
    window.location.hash.startsWith('#/') ? `${import.meta.env.BASE_URL}${window.location.hash.slice(2)}` : null

  const initial = hashRouteUrl()
  if (initial) {
    window.history.replaceState(null, '', initial)
    movedFromHash = true
  }

  window.addEventListener('hashchange', () => {
    const url = hashRouteUrl()
    if (url) window.location.replace(url)
  })
}

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are pre-rendered on the static site (scripts/prerender.js): attach to that
// HTML. An old hash link arrives with the home page's HTML, so render from scratch.
if (root.hasChildNodes() && !movedFromHash) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
