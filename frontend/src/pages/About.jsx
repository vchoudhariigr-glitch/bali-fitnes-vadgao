import PageHead from '../components/PageHead.jsx'
import { Photo, IMG } from '../components/ui.jsx'
import { site } from '../config/site.js'
// TODO: replace the copy below with the owner's own words.
const blocks = [
  ['Our philosophy', 'Consistent training beats short bursts of effort. We focus on good form, steady progress and a routine you can keep.'],
  ['Mission', 'Give people in Vadgaon Budruk and nearby Pune a clean, focused place to train and reach their goals.'],
  ['Vision', 'Become the neighbourhood gym members stay with for years.'],
]
export default function About() {
  return (<>
    <PageHead title="About Baali Fitness" sub="A neighbourhood gym in Vadgaon Budruk, Pune." seoTitle="About Baali Fitness | Fitness Center in Vadgaon Budruk, Pune" desc="Learn about Baali Fitness, a gym in Vadgaon Budruk, Pune: our philosophy, mission and the training environment." />
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:grid-cols-2">
      <Photo src={IMG.about} alt="Inside Baali Fitness" label="gym" className="aspect-[4/3] w-full" />
      <div className="self-center space-y-4 text-lg text-white/80">
        <p>Baali Fitness is located at {site.address}. Add the gym's real story here: when it opened, who runs it and who it's for.</p>
        <p>Open all week, 6–11 AM and 5–10 PM.</p>
      </div>
    </section>
    <section className="bg-coal py-20"><div className="mx-auto grid max-w-7xl gap-px bg-white/10 px-0 md:grid-cols-3">
      {blocks.map(([t, d]) => <div key={t} className="bg-coal p-8"><h2 className="font-display text-3xl uppercase text-lime">{t}</h2><p className="mt-3 text-white/80">{d}</p></div>)}
    </div></section>
    <section className="mx-auto max-w-7xl px-5 py-20">
      <h2 className="font-display text-4xl uppercase">The gym floor</h2>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {['rack', 'plates', 'smith', 'hero'].map(k => <Photo key={k} src={IMG[k]} alt="Baali Fitness" label={k} className="aspect-square w-full" />)}
      </div>
    </section>
  </>)
}
