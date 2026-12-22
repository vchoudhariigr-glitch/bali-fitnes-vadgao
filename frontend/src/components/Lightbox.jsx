import { useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
export default function Lightbox({ items, index, onClose, onChange }) {
  const n = items.length
  const go = d => onChange((index + d + n) % n)
  useEffect(() => {
    const k = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1) }
    window.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  })
  const it = items[index]
  return (
    <div role="dialog" aria-modal="true" aria-label={it.alt} className="fixed inset-0 z-[60] grid place-items-center bg-black/95 p-4" onClick={onClose}>
      <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 p-2"><X /></button>
      <button aria-label="Previous" onClick={e => { e.stopPropagation(); go(-1) }} className="absolute left-2 p-3 hover:text-lime"><ChevronLeft size={32} /></button>
      <figure onClick={e => e.stopPropagation()} className="max-h-full">
        <img src={it.src} alt={it.alt} className="max-h-[85vh] max-w-full object-contain" />
        <figcaption className="mt-3 text-center text-sm text-mute">{it.alt} · {index + 1} / {n}</figcaption>
      </figure>
      <button aria-label="Next" onClick={e => { e.stopPropagation(); go(1) }} className="absolute right-2 p-3 hover:text-lime"><ChevronRight size={32} /></button>
    </div>
  )
}
