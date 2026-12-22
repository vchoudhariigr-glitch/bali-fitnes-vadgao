import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Dumbbell, Flame, Users, Clock, MapPin, Phone, MessageCircle, Star } from 'lucide-react'
import { site, plans, programs, trainers, reviews } from '../config/site.js'
import { Section, Photo, IMG, PROG, Enquiry } from '../components/ui.jsx'
import Seo from '../components/Seo.jsx'

export default function Home() {
  return (<div id="top"><Seo title="Baali Fitness | Gym in Vadgaon Budruk, Pune" desc="Baali Fitness, a fitness center in Vadgaon Budruk, Pune. Weight training, personal training and gym membership. Open 6–11 AM and 5–10 PM, all week." />
    {/* Hero */}
    <section className="relative flex min-h-screen items-end overflow-hidden pb-16 pt-28">
      <img src={IMG.hero} alt="Baali Fitness entrance, Vadgaon Budruk, Pune" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="relative mx-auto w-full max-w-7xl px-5">
        <p className="mb-4 font-display text-xl font-bold uppercase tracking-[0.2em] text-lime">Gym &amp; fitness center · Vadgaon Budruk, Pune</p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
          className="font-display text-6xl font-bold uppercase leading-[0.95] sm:text-9xl lg:text-[12rem]">
          <span className="sr-only">Baali Fitness, gym in Vadgaon Budruk, Pune. </span>Build your<br />stronger self.
        </motion.h1>
        <p className="mt-6 max-w-lg text-lg text-white/80">Train Hard. Stay Strong. Transform Your Life.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href={site.whatsapp('Hi Baali Fitness, I want to join.')} className="btn btn-lime">Join Now</a>
          <a href="#membership" className="btn btn-line">Explore Membership</a>
        </div>
      </div>
    </section>

    <Section id="about" title="Pune's neighbourhood gym" sub="Baali Fitness is in Vadgaon Budruk, built for people who want honest training without the noise.">
      {/* TODO: replace with the owner's real story */}
      <div className="grid gap-6 md:grid-cols-2"><Photo src={IMG.about} alt="Inside Baali Fitness: benches, dumbbell rack and mirror" label="gym interior" className="aspect-[4/3] w-full" />
        <p className="self-center text-lg leading-relaxed text-white/80">Write the gym's real story here: who started it, what you believe about training, and who you train. Keep it short and specific.</p></div>
    </Section>

    <Section alt id="why" title="Why Baali Fitness?">
      <div className="grid gap-px bg-white/10 md:grid-cols-3">
        {[[Dumbbell, 'Serious equipment', 'List confirmed machines and free weights.'], [Users, 'Coaching that sticks', 'Trainers who build your plan and track it.'], [Clock, 'Open all week', '6–11 AM and 5–10 PM, every day.']].map(([I, t, d]) =>
          <div key={t} className="bg-coal p-8"><I className="text-lime" /><h3 className="mt-4 font-display text-2xl uppercase">{t}</h3><p className="mt-2 text-mute">{d}</p></div>)}
      </div>
    </Section>

    <Section id="facilities" title="Facilities & equipment" sub="Machines, plates, racks and benches on the gym floor.">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[['Free weights', IMG.about], ['Cable & lat machines', IMG.rack], ['Olympic plates', IMG.plates], ['Smith machine', IMG.smith]].map(([l, src]) => <Photo key={l} src={src} label={l} className="aspect-square w-full" />)}
      </div>
    </Section>

    <Section alt id="programs" title="Training programs">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map(p => (
          <a key={p} href={site.whatsapp(`Hi, I'm interested in ${p}.`)} className="group relative block overflow-hidden">
            <Photo src={PROG[p]} label={p} className="aspect-[4/3] w-full" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink/85 p-4">
              <span className="font-display text-xl uppercase">{p}</span><Flame className="text-lime transition-transform group-hover:scale-125" size={20} />
            </div></a>))}
      </div>
    </Section>

    <Section id="trainers" title="Trainers" sub="Sample content. Replace with real trainer details.">
      <div className="grid gap-6 md:grid-cols-3">
        {trainers.map((t, i) => <article key={i} className="bg-coal"><Photo label="trainer photo" className="aspect-[4/5]" />
          <div className="p-5"><h3 className="font-display text-2xl uppercase">{t.name}</h3>
            <p className="text-sm text-lime">{t.spec} · {t.exp}</p><p className="mt-2 text-sm text-mute">{t.bio}</p></div></article>)}
      </div>
    </Section>

    <Section alt id="membership" title="Membership plans" sub="Prices are placeholders until confirmed.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map(p => (
          <div key={p.name} className={`flex flex-col p-6 ${p.featured ? 'border-2 border-lime bg-ink' : 'border border-white/10 bg-ink'}`}>
            <h3 className="font-display text-2xl uppercase">{p.name}</h3>
            <p className="mt-4 font-display text-4xl text-lime">{p.price}</p>
            <p className="mt-1 flex-1 text-sm text-mute">{p.note}</p>
            <a href={site.whatsapp(`Hi, I want to join the ${p.name} plan.`)} className={`btn mt-6 ${p.featured ? 'btn-lime' : 'btn-line'}`}>Join Now</a>
          </div>))}
      </div>
    </Section>

    <Section id="reviews" title="What members say" sub="Replace with real Google reviews.">
      <div className="grid gap-6 md:grid-cols-3">
        {reviews.map((r, i) => <blockquote key={i} className="border-l-2 border-lime bg-coal p-6">
          <div className="flex gap-1 text-lime">{[...Array(5)].map((_, k) => <Star key={k} size={16} fill="currentColor" />)}</div>
          <p className="mt-3 text-white/85">{r.text}</p><footer className="mt-4 text-sm text-mute">{r.name}</footer></blockquote>)}
      </div>
    </Section>

    <Section alt id="gallery" title="Gallery" sub="A look around Baali Fitness.">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[['hero', 'Entrance'], ['about', 'Free weights area'], ['rack', 'Cable and lat machine'], ['plates', 'Olympic plates'], ['smith', 'Smith machine']].map(([k, a]) => <Photo key={k} src={IMG[k]} alt={a} label={a} className="aspect-square w-full" />)}
      </div>
    <Link to="/gallery" className="btn btn-line mt-8">See full gallery</Link></Section>

    <Section id="contact" title="Find us" >
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <p className="flex gap-3"><MapPin className="shrink-0 text-lime" />{site.address}</p>
          <p className="flex gap-3"><Phone className="shrink-0 text-lime" /><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></p>
          <div className="flex gap-3"><Clock className="shrink-0 text-lime" /><div><p>{site.days}</p>{site.hours.map(h => <p key={h.label} className="text-mute">{h.label}: {h.time}</p>)}</div></div>
          <a href={site.whatsapp()} className="btn btn-lime"><MessageCircle size={18} /> Chat on WhatsApp</a>
          <iframe title="Baali Fitness location" src={site.mapsEmbed} loading="lazy" className="h-72 w-full border-0 grayscale invert-[.92] contrast-90" />
        </div>
        <div className="bg-coal p-6 md:p-8"><h3 className="mb-5 font-display text-2xl uppercase">Send an enquiry</h3><Enquiry /></div>
      </div>
    </Section>
  </div>)
}
