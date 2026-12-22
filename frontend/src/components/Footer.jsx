import { site } from '../config/site.js'
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-coal">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-3">
        <div><p className="font-display text-2xl font-bold">BAALI<span className="text-lime"> FITNESS</span></p>
          <p className="mt-3 max-w-xs text-sm text-mute">Train hard. Stay strong. Transform your life.</p></div>
        <div className="text-sm text-mute"><p className="mb-2 font-semibold text-white">Visit</p><p>{site.address}</p>
          <p className="mt-2"><a className="hover:text-lime" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></p></div>
        <div className="text-sm text-mute"><p className="mb-2 font-semibold text-white">Hours · {site.days}</p>
          {site.hours.map(h => <p key={h.label}>{h.label}: {h.time}</p>)}</div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-mute">© {new Date().getFullYear()} Baali Fitness. All rights reserved.</p>
    </footer>
  )
}
