import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import { Enquiry } from '../components/ui.jsx'
import { site } from '../config/site.js'
export default function Contact() {
  return (<>
    <PageHead title="Contact us" sub="Visit, call or message us on WhatsApp." seoTitle="Contact Baali Fitness | Gym near Vadgaon Budruk, Pune" desc="Address, phone, WhatsApp, opening hours and map for Baali Fitness, Patil Heights, Vadgaon Budruk, Pune 411041." />
    <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-2">
      <div className="space-y-5">
        <p className="flex gap-3"><MapPin className="shrink-0 text-lime" />{site.address}</p>
        <p className="flex gap-3"><Phone className="shrink-0 text-lime" /><a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a></p>
        <div className="flex gap-3"><Clock className="shrink-0 text-lime" /><div><p>{site.days}</p>{site.hours.map(h => <p key={h.label} className="text-mute">{h.label}: {h.time}</p>)}</div></div>
        <div className="flex flex-wrap gap-3">
          <a href={site.whatsapp()} className="btn btn-lime"><MessageCircle size={18} /> WhatsApp us</a>
          <a href={site.mapsLink} target="_blank" rel="noreferrer" className="btn btn-line">Open in Google Maps</a>
        </div>
        <iframe title="Baali Fitness location" src={site.mapsEmbed} loading="lazy" className="h-80 w-full border-0" />
      </div>
      <div className="self-start bg-coal p-6 md:p-8"><h2 className="mb-5 font-display text-2xl uppercase">Send an enquiry</h2><Enquiry /></div>
    </section>
  </>)
}
