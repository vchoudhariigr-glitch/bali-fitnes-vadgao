import { useState } from 'react'
import PageHead from '../components/PageHead.jsx'
import Lightbox from '../components/Lightbox.jsx'
import { IMG } from '../components/ui.jsx'
const all = [ // category per photo; add more photos here
  { src: IMG.hero, alt: 'Baali Fitness entrance', cat: 'Gym' },
  { src: IMG.about, alt: 'Free weights area with mirror', cat: 'Workout areas' },
  { src: IMG.rack, alt: 'Cable and lat machine with bench', cat: 'Equipment' },
  { src: IMG.plates, alt: 'Olympic plates on a rack', cat: 'Equipment' },
  { src: IMG.smith, alt: 'Smith machine', cat: 'Equipment' },
]
const cats = ['All', ...new Set(all.map(i => i.cat))]
export default function Gallery() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const items = cat === 'All' ? all : all.filter(i => i.cat === cat)
  return (<>
    <PageHead title="Gallery" sub="Tap a photo to view it full size." seoTitle="Gym Photos | Baali Fitness, Pune" desc="Photos of Baali Fitness: gym floor, equipment and workout areas in Vadgaon Budruk, Pune." />
    <section className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {cats.map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
          className={`px-4 py-2 text-sm ${cat === c ? 'bg-lime text-ink' : 'border border-white/20 hover:border-lime'}`}>{c}</button>)}
      </div>
      <div className="columns-2 gap-3 md:columns-3">
        {items.map((it, i) => <button key={it.src} onClick={() => setOpen(i)} className="mb-3 block w-full overflow-hidden" aria-label={`Open ${it.alt}`}>
          <img src={it.src} alt={it.alt} loading="lazy" className="w-full transition-transform duration-300 hover:scale-105" /></button>)}
      </div>
    </section>
    {open !== null && <Lightbox items={items} index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
  </>)
}
