import Seo from './Seo.jsx'
export default function PageHead({ title, sub, seoTitle, desc }) {
  return (
    <header className="border-b border-white/10 bg-coal pb-14 pt-32">
      <Seo title={seoTitle} desc={desc} />
      <div className="mx-auto max-w-7xl px-5">
        <h1 className="font-display text-5xl font-bold uppercase md:text-7xl">{title}</h1>
        {sub && <p className="mt-4 max-w-xl text-lg text-mute">{sub}</p>}
      </div>
    </header>
  )
}
