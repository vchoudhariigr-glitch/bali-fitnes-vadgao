// Runs before `npm run build`: writes sitemap.xml and robots.txt using VITE_SITE_URL from .env
import fs from 'fs'
// const env = fs.readFileSync('.env', 'utf8')
const env = fs.existsSync('.env') ? fs.readFileSync('.env', 'utf8') : ''
const base = (process.env.VITE_SITE_URL || (env.match(/VITE_SITE_URL=(.*)/) || [])[1] || '').trim().replace(/\/$/, '')
const routes = ['', '/about', '/programs', '/trainers', '/membership', '/gallery', '/contact']
const day = new Date().toISOString().slice(0, 10)
fs.writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(r => `<url><loc>${base}${r || '/'}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`)
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${base}/sitemap.xml\n`)
console.log('SEO files written for', base)
