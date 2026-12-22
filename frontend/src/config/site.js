// Single source of truth. Items marked TODO are unverified placeholders.
const phone = '919130595069'
export const site = {
  name: 'Baali Fitness',
  phoneDisplay: '091305 95069',
  phoneTel: '+919130595069',
  whatsapp: (msg = 'Hi Baali Fitness, I would like to know about membership.') =>
    `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
  address: 'Patil Heights, Near Vadgaon Budruk, Pune, Maharashtra 411041',
  mapsLink: 'https://maps.app.goo.gl/2hCrvZhsin7kaeZRA',
  mapsEmbed: 'https://www.google.com/maps?q=18.4650285,73.8288503&z=17&output=embed',
  hours: [{ label: 'Morning', time: '6:00 AM – 11:00 AM' }, { label: 'Evening', time: '5:00 PM – 10:00 PM' }],
  days: 'Open all 7 days',
}
export const plans = [ // TODO: replace with confirmed prices
  { name: 'Monthly', price: '₹ —', note: '1 month' },
  { name: 'Quarterly', price: '₹ —', note: '3 months' },
  { name: 'Half-Yearly', price: '₹ —', note: '6 months', featured: true },
  { name: 'Annual', price: '₹ —', note: '12 months' },
  { name: 'Personal Training', price: '₹ —', note: 'One-on-one coaching' },
]
export const programs = ['Strength Training', 'Weight Loss', 'Muscle Building', 'Personal Training', 'Functional Training', 'Cardio Training']
export const trainers = [ // TODO: sample content, replace with real trainers
  { name: 'Trainer Name', exp: 'X years', spec: 'Strength & Conditioning', bio: 'Short introduction goes here.' },
  { name: 'Trainer Name', exp: 'X years', spec: 'Weight Loss', bio: 'Short introduction goes here.' },
  { name: 'Trainer Name', exp: 'X years', spec: 'Functional Training', bio: 'Short introduction goes here.' },
]
export const reviews = [ // TODO: paste real Google reviews with permission
  { name: 'Member name', text: 'Real Google review text goes here.' },
  { name: 'Member name', text: 'Real Google review text goes here.' },
  { name: 'Member name', text: 'Real Google review text goes here.' },
]
