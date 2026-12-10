import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App.jsx'

// Build-time only: scripts/prerender.js uses this to write each page's content into its HTML file.
export function render(location) {
  return renderToString(<App Router={StaticRouter} routerProps={{ location }} />)
}
