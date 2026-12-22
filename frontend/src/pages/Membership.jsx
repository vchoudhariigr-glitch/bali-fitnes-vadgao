import PageHead from '../components/PageHead.jsx'
import { Enquiry } from '../components/ui.jsx'
import { plans, site } from '../config/site.js'
export default function Membership() {
  return (<>
    <PageHead title="Membership plans" sub="Prices will be confirmed by the gym. Pick a plan and message us on WhatsApp." seoTitle="Gym Membership Plans | Baali Fitness, Pune" desc="Monthly, quarterly, half-yearly and annual gym membership plus personal training at Baali Fitness, Vadgaon Budruk, Pune." />
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {plans.map(p => (
          <div key={p.name} className={`flex flex-col bg-coal p-6 ${p.featured ? 'border-2 border-lime' : 'border border-white/10'}`}>
            <h2 className="font-display text-2xl uppercase">{p.name}</h2>
            <p className="mt-4 font-display text-4xl text-lime">{p.price}</p>
            <p className="mt-1 flex-1 text-sm text-mute">{p.note}</p>
            <a href={site.whatsapp(`Hi, I want to join the ${p.name} plan.`)} className={`btn mt-6 ${p.featured ? 'btn-lime' : 'btn-line'}`}>Join Now</a>
          </div>))}
      </div>
      <div className="mx-auto mt-16 max-w-xl bg-coal p-6 md:p-8">
        <h2 className="mb-5 font-display text-2xl uppercase">Membership enquiry</h2><Enquiry withPlan />
      </div>
    </section>
  </>)
}
