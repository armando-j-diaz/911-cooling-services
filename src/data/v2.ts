/**
 * 911 Cooling — Dec 2026 refresh (Sunny Coast-style layout, red/blue/white).
 * Content for the new homepage, Our Work page and About page lives here.
 */

/** Frontdoor (American Home Shield) customer survey numbers — update after each count. */
export const ratings = {
  // Counted in Frontdoor Pro (all 5 vendor IDs) on 2026-12-14.
  allTimeFiveStar: 3045, // 5-star surveys, 11/2019 - 12/14/2026
  allTimeSurveys: 4129,
  sinceYear: 2019,
  ytdFiveStar: 637, // survey list, 2026 so far (portal widget shows 741 rated / 84% five-star)
  ytdFiveStarPercent: 84,
  sourceNote:
    'Counts of 5-star customer surveys on our Frontdoor (American Home Shield) jobs, Nov 2019 – Dec 14, 2026, from the Frontdoor Pro contractor portal.',
};

/** 5-star Frontdoor survey comments, first names only (copied word for word from the portal, 2026-12-14). */
export const surveyWall = [
  {
    "name": "Marisa",
    "text": "Responsive and confirmed that the heating was working well"
  },
  {
    "name": "Leonardo",
    "text": "Great service and attention from tech! Thank you very much"
  },
  {
    "name": "Sonia",
    "text": "The tech was able to find the problem replacing the part for the AC promptly"
  },
  {
    "name": "Roberto",
    "text": "Its the second or third time we work with this same technician and he's knowledgeable, efficient and professional."
  },
  {
    "name": "Janet",
    "text": "On time, friendly and quick resolution of the problem."
  },
  {
    "name": "Blanca",
    "text": "The two repairmen were excellent. Professional, courteous, efficient, and thorough. The office staff were so thorough about scheduling the appointments and confirmation that it was annoying in a good way. Thank you."
  },
  {
    "name": "Debora",
    "text": "The Technician was good and he explain what was the problem what he saw was going on with my A/c."
  },
  {
    "name": "Aimee",
    "text": "Excellent communication, very professional"
  },
  {
    "name": "Dhirendra",
    "text": "Javier on time, presentable,, great quality service and polite. Thanks. 🙏"
  },
  {
    "name": "Joan",
    "text": "The AC technician was friendly and efficient. He was able to quickly identify the issue and fix it. 🙂"
  },
  {
    "name": "Ed",
    "text": "Always dependable and does great work."
  },
  {
    "name": "Franco",
    "text": "The technician was fast, knowledgeable and found and fixed the problem in no time"
  },
  {
    "name": "Cyril",
    "text": "Absolutely amazing the techician was super knowledgeable"
  },
  {
    "name": "Janet",
    "text": "On time. Good tech. Problem solved!"
  },
  {
    "name": "Mathai",
    "text": "Excellent service and on time"
  },
  {
    "name": "Diana",
    "text": "Fast, good , kind, and on time. Thanks,"
  },
  {
    "name": "Dasita",
    "text": "The contractor was very nice and polite"
  },
  {
    "name": "Andrea",
    "text": "He was professional and focused."
  },
  {
    "name": "Janet",
    "text": "Excellent Technician and excellent communication from company and Tech"
  },
  {
    "name": "Neil",
    "text": "Javier, the technician, worked quickly and provided clear explanation of the system deficiencies. Great service!"
  },
  {
    "name": "Raymond",
    "text": "The technician was good and honest"
  },
  {
    "name": "Almire",
    "text": "Javier was knowledgeable, efficient and polite. Excellent service"
  },
  {
    "name": "Fitzroy",
    "text": "He did excellent job was very courteous and answered all questions he said he would find somebody to come and give estimate on cleaning all our vents"
  }
] as const;

export const topStrip = 'Trusted American Home Shield contractor since 2019';

export const serviceRegion = 'Miami-Dade & Broward';

export const services = [
  {
    title: 'AC Repair',
    body: 'Not cooling, leaking, or making noise? We find the real problem and fix it right.',
    img: '/images/work/jobs/carrier-air-handler-coral-springs.webp',
    icon: 'wrench',
  },
  {
    title: 'New AC Systems',
    body: 'Clean, code-ready installs of air handlers, condensers and ductless units.',
    img: '/images/work/jobs/two-outdoor-units-hialeah-gardens.webp',
    icon: 'snow',
  },
  {
    title: 'Coil Cleaning & Tune-Ups',
    body: 'Dirty coils make your AC work harder. A deep clean brings the cold air back.',
    img: '/images/work/ba/jb-01-indoor-coil-cleaning-after.webp',
    icon: 'spark',
  },
  {
    title: 'Home Warranty Service',
    body: 'We handle American Home Shield / Frontdoor service calls every day.',
    img: '/images/work/jobs/trane-air-handler-miami.webp',
    icon: 'shield',
  },
] as const;

/** Before/after pairs. None of these photos are used on sunnycoastac.com (checked 2026-12-14). */
export const beforeAfter = [
  { id: 'jb-01-indoor-coil-cleaning', title: 'Indoor coil deep cleaning', place: 'Weston' },
  { id: 'jb-05-rooftop-units', title: 'Rooftop unit replacement', place: 'Miami' },
  { id: 'jb-02-air-filter-west-park', title: 'Clogged filter replaced', place: 'West Park' },
  { id: 'jb-06-fan-motor', title: 'Outdoor fan motor replacement', place: 'Miami' },
  { id: 'jb-04-outdoor-coil-cleaning', title: 'Outdoor coil cleaning', place: 'Kendall' },
  { id: 'jb-09-indoor-coil-replacement', title: 'Indoor coil replacement', place: 'Weston' },
  { id: 'ba-10-evaporator-coil-cleaning', title: 'Indoor coil cleaning', place: 'Miami-Dade' },
  { id: 'jb-07-compressor-kendall', title: 'Burned-out compressor replaced', place: 'Kendall' },
  { id: 'jb-08-compressor-miami-beach', title: 'Rusted compressor replaced', place: 'Miami Beach' },
  { id: 'ba-18-evaporator-coil-replacement', title: 'Indoor coil replacement', place: 'Miami-Dade' },
] as const;

export const jobPhotos = [
  { src: '/images/work/jobs/two-outdoor-units-hialeah-gardens.webp', alt: 'Two new outdoor AC units on a pad, Hialeah Gardens' },
  { src: '/images/work/jobs/carrier-air-handler-miramar.webp', alt: 'Carrier air handler installed in a closet, Miramar' },
  { src: '/images/work/jobs/outdoor-unit-oakland-park.webp', alt: 'Outdoor AC unit on pavers, Oakland Park' },
  { src: '/images/work/jobs/two-air-handlers-davie.webp', alt: 'Two air handlers side by side in a closet, Davie' },
  { src: '/images/work/jobs/ductless-wall-unit-hallandale.webp', alt: 'Ductless wall unit in a bedroom, Hallandale' },
  { src: '/images/work/jobs/outdoor-unit-hialeah.webp', alt: 'Outdoor AC unit on a raised pad, Hialeah' },
  { src: '/images/work/jobs/carrier-air-handler-coral-springs.webp', alt: 'Carrier air handler, neat closet install, Coral Springs' },
  { src: '/images/work/jobs/outdoor-unit-miami-gardens.webp', alt: 'Outdoor AC unit on a pad in the grass, Miami Gardens' },
  { src: '/images/work/jobs/trane-air-handler-miami.webp', alt: 'Trane air handler in a closet, Miami' },
  { src: '/images/work/jobs/ductless-outdoor-unit-miami.webp', alt: 'Wall-mounted ductless outdoor unit, Miami' },
  { src: '/images/work/jobs/carrier-air-handler-lauderhill.webp', alt: 'Carrier air handler in a closet, Lauderhill' },
  { src: '/images/work/jobs/carrier-air-handler-miami-beach.webp', alt: 'Carrier air handler in a narrow closet, Miami Beach' },
] as const;

export const steps = [
  { title: 'Give us a call', body: 'Tell us what your AC is doing. We set a time that works for you.' },
  { title: 'We find the problem', body: 'A licensed tech checks the whole system and shows you what is wrong.' },
  { title: 'You pick, we fix it', body: 'Clear options and prices up front. No surprises, no pressure.' },
] as const;

export const promises = [
  { title: 'Honest', body: 'We show you the problem with photos and only recommend what you need.' },
  { title: 'Fast', body: 'Miami heat does not wait, and neither do we. Quick scheduling, quick fixes.' },
  { title: 'Professional', body: 'Licensed, insured, on time, and we clean up before we leave.' },
] as const;
