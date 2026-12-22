import PageHead from '../components/PageHead.jsx'
import { Photo } from '../components/ui.jsx'
import { trainers } from '../config/site.js'
export default function Trainers() {
  return (<>
    <PageHead title="Our trainers" sub="Sample profiles. Real trainer details will replace these." seoTitle="Personal Trainers | Baali Fitness, Vadgaon Budruk, Pune" desc="Meet the personal trainers at Baali Fitness in Vadgaon Budruk, Pune." />
    <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-3">
      {trainers.map((t, i) => <article key={i} className="bg-coal"><Photo label="trainer photo" className="aspect-[4/5] w-full" />
        <div className="p-6"><h2 className="font-display text-2xl uppercase">{t.name}</h2>
          <p className="text-sm text-lime">{t.spec} · {t.exp} experience</p><p className="mt-3 text-mute">{t.bio}</p></div></article>)}
    </section>
  </>)
}
