import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
const BASE = (import.meta.env.VITE_SITE_URL || '').replace(/\/$/, '')
function setTag(sel, attr, val, create) {
  let el = document.querySelector(sel)
  if (!el && create) { el = document.createElement(create.tag); Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v)); document.head.appendChild(el) }
  if (el) el.setAttribute(attr, val)
}
export default function Seo({ title, desc }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const url = BASE + (pathname === '/' ? '/' : pathname)
    document.title = title
    setTag('meta[name="description"]', 'content', desc)
    setTag('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } })
    setTag('meta[property="og:url"]', 'content', url)
    setTag('meta[property="og:title"]', 'content', title)
    setTag('meta[property="og:description"]', 'content', desc, { tag: 'meta', attrs: { property: 'og:description' } })
    setTag('meta[name="twitter:title"]', 'content', title, { tag: 'meta', attrs: { name: 'twitter:title' } })
    setTag('meta[name="twitter:description"]', 'content', desc, { tag: 'meta', attrs: { name: 'twitter:description' } })
  }, [title, desc, pathname])
  return null
}
