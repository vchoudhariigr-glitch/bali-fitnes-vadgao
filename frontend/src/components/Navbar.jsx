import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { site } from '../config/site.js'
const links = [['About', '/about'], ['Programs', '/programs'], ['Trainers', '/trainers'], ['Membership', '/membership'], ['Gallery', '/gallery'], ['Contact', '/contact']]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(window.scrollY > 20); f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${solid || open ? 'bg-ink/95 backdrop-blur border-b border-white/10' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5" aria-label="Main">
        <Link to="/" onClick={() => setOpen(false)} className="font-display text-2xl font-bold tracking-wide">BAALI<span className="text-lime"> FITNESS</span></Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => <li key={h}><NavLink to={h} className={({ isActive }) => `text-sm hover:text-lime ${isActive ? 'text-lime' : 'text-white/80'}`}>{l}</NavLink></li>)}
          <li><a href={site.whatsapp()} className="btn btn-lime !py-2 text-sm">Join Now</a></li>
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <ul className="space-y-1 border-t border-white/10 px-5 pb-5 md:hidden">
        {links.map(([l, h]) => <li key={h}><NavLink onClick={() => setOpen(false)} to={h} className="block py-3 text-lg">{l}</NavLink></li>)}
        <li><a href={site.whatsapp()} className="btn btn-lime mt-2 w-full">Join Now</a></li>
      </ul>}
    </header>
  )
}
