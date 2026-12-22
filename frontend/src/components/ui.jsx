import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Check } from 'lucide-react'
import { site, plans } from '../config/site.js'

export const Section = ({ id, title, sub, children, alt }) => (
  <section id={id} className={`${alt ? 'bg-coal' : ''} py-20 md:py-28`}>
    <div className="mx-auto max-w-7xl px-5">
      <h2 className="font-display text-4xl font-semibold uppercase md:text-6xl">{title}</h2>
      {sub && <p className="mt-3 max-w-xl text-mute">{sub}</p>}
      <div className="mt-12">{children}</div>
    </div>
  </section>
)
export const Photo = ({ label, className = '', src, alt }) => src
  ? <img src={src} alt={alt || label} loading="lazy" className={`object-cover ${className}`} />
  : <div className={`photo grid place-items-center text-xs text-mute ${className}`}><span>Photo: {label}</span></div>
const B = import.meta.env.BASE_URL
export const IMG = { hero: B + 'images/hero.jpg', about: B + 'images/about.jpg', rack: B + 'images/rack.jpg', plates: B + 'images/plates.jpg', smith: B + 'images/smith.jpg' }
// export const IMG = { hero: '/images/hero.jpg', about: '/images/about.jpg', rack: '/images/rack.jpg', plates: '/images/plates.jpg', smith: '/images/smith.jpg' }

export const PROG = { 'Strength Training': IMG.smith, 'Muscle Building': IMG.plates, 'Personal Training': IMG.rack, 'Functional Training': IMG.about }

export function Enquiry({ plan, withPlan }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm()
  const [done, setDone] = useState(false)
  // Phase 3 will POST to the Laravel API. For now it opens WhatsApp with the details.
  const onSubmit = async d => {
    await new Promise(r => setTimeout(r, 500))
    window.open(site.whatsapp(`Hi, I'm ${d.name} (${d.phone}). ${d.plan ? 'Plan: ' + d.plan + '. ' : ''}${d.message || 'I want to join Baali Fitness.'}`), '_blank')
    setDone(true); reset()
  }
  const f = 'w-full bg-ink border border-white/15 px-4 py-3 text-white placeholder:text-mute focus:border-lime'
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div><label htmlFor="name" className="sr-only">Name</label>
        <input id="name" className={f} placeholder="Your name" {...register('name', { required: 'Enter your name' })} />
        {errors.name && <p className="mt-1 text-sm text-red-400" role="alert">{errors.name.message}</p>}</div>
      <div><label htmlFor="phone" className="sr-only">Phone</label>
        <input id="phone" inputMode="tel" className={f} placeholder="Phone number" {...register('phone', { required: 'Enter your phone number', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter a valid 10-digit mobile number' } })} />
        {errors.phone && <p className="mt-1 text-sm text-red-400" role="alert">{errors.phone.message}</p>}</div>
      {withPlan && <div><label htmlFor="plan" className="sr-only">Plan</label>
        <select id="plan" defaultValue={plan || ''} className={f} {...register('plan')}><option value="">Choose a plan (optional)</option>{plans.map(p => <option key={p.name}>{p.name}</option>)}</select></div>}
      <div><label htmlFor="message" className="sr-only">Message</label>
        <textarea id="message" rows="3" className={f} placeholder="Which plan or goal are you interested in?" {...register('message')} /></div>
      <button disabled={isSubmitting} className="btn btn-lime w-full">{isSubmitting ? 'Sending…' : 'Send enquiry'}</button>
      {done && <p className="flex items-center gap-2 text-lime" role="status"><Check size={18} /> Thanks. We'll reply on WhatsApp shortly.</p>}
    </form>
  )
}

