import PageHead from '../components/PageHead.jsx'
import { Photo, PROG } from '../components/ui.jsx'
import { programs, site } from '../config/site.js'
const desc = { // TODO: edit to match what the gym actually offers
  'Strength Training': 'Build base strength with structured lifting and progressive overload.',
  'Weight Loss': 'A plan that combines training, cardio and habits to lose fat steadily.',
  'Muscle Building': 'Hypertrophy-focused splits to add size and shape.',
  'Personal Training': 'One-on-one coaching built around your goal and schedule.',
  'Functional Training': 'Movement-based work for everyday strength, mobility and balance.',
  'Cardio Training': 'Conditioning to improve stamina and heart health.',
}
export default function Programs() {
  return (<>
    <PageHead title="Training programs" sub="Choose the program that fits your goal." seoTitle="Training Programs | Weight Training & Personal Training, Pune" desc="Strength, weight loss, muscle building, personal, functional and cardio training at Baali Fitness, Vadgaon Budruk, Pune." />
    <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:grid-cols-2 lg:grid-cols-3">
      {programs.map(p => (
        <article key={p} className="bg-coal"><Photo src={PROG[p]} label={p} className="aspect-[4/3] w-full" />
          <div className="p-6"><h2 className="font-display text-2xl uppercase">{p}</h2><p className="mt-2 text-mute">{desc[p]}</p>
            <a href={site.whatsapp(`Hi, I'm interested in ${p}.`)} className="btn btn-line mt-5">Ask about this</a></div></article>))}
    </section>
  </>)
}
