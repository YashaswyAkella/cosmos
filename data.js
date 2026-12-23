/* ===========================================================
   Our Universe — catalog
   -----------------------------------------------------------
   Planet orbits use JPL's "Approximate Positions of the Major
   Planets" Keplerian elements, epoch J2000, valid ~1800-2050.
     a  = semi-major axis (AU)        e = eccentricity
     i  = inclination (deg)           L = mean longitude (deg)
     w  = longitude of perihelion     O = longitude of asc. node
     *D = rate of change per Julian century
   Pole positions (poleRA / poleDec, deg) are IAU spin-axis
   directions - used to orient rings and moon orbits.
   Distances in AU, radii in km, periods in days.
   =========================================================== */

const AU_KM  = 149597870.7;
const LY_AU  = 63241.077;
const PC_LY  = 3.261564;

/* ---------------- The Sun ---------------- */
const SUN = {
  id: 'sun', name: 'Sun', type: 'G2V main-sequence star', kind: 'star',
  radiusKm: 696340, color: '#ffd977', glow: '#ff9d2f',
  poleRA: 286.13, poleDec: 63.87, W0: 84.176, rotationDays: 25.37999492,
  desc: 'The star that holds everything here in place — 99.86% of all the mass in the solar system. Light from its surface takes 8 minutes 20 seconds to reach Earth.',
  stats: {
    'Diameter': '1,392,700 km',
    'Mass': '1.989 × 10³⁰ kg',
    'Surface temp': '5,500 °C',
    'Core temp': '15 million °C',
    'Age': '≈ 4.6 billion years',
    'Composition': '73% hydrogen, 25% helium'
  }
};

/* ---------------- Planets ---------------- */
const PLANETS = [
  {
    id: 'mercury', name: 'Mercury', type: 'Terrestrial planet', kind: 'planet',
    radiusKm: 2439.7, color: '#9c8a7d', color2: '#4a413a',
    poleRA: 281.01, poleDec: 61.42, W0: 329.5988, rotationDays: 58.6461459,
    el: { a:0.38709927, e:0.20563593, i:7.00497902, L:252.25032350, w:77.45779628, O:48.33076593,
          aD:0.00000037, eD:0.00001906, iD:-0.00594749, LD:149472.67411175, wD:0.16047689, OD:-0.12534081 },
    desc: 'The smallest planet and the fastest — it laps the Sun every 88 days. With almost no atmosphere it swings from 430 °C in daylight to −180 °C at night.',
    stats: { 'Diameter':'4,879 km', 'Year':'88 Earth days', 'Day':'176 Earth days', 'Moons':'None', 'Surface temp':'−180 to 430 °C' }
  },
  {
    id: 'venus', name: 'Venus', type: 'Terrestrial planet', kind: 'planet',
    radiusKm: 6051.8, color: '#e8cda0', color2: '#8a6d42',
    poleRA: 272.76, poleDec: 67.16, W0: 160.2, rotationDays: -243.01848399,
    el: { a:0.72333566, e:0.00677672, i:3.39467605, L:181.97909950, w:131.60246718, O:76.67984255,
          aD:0.00000390, eD:-0.00004107, iD:-0.00078890, LD:58517.81538729, wD:0.00268329, OD:-0.27769418 },
    desc: 'Earth\'s twin in size and nothing like it otherwise. A crushing carbon-dioxide atmosphere traps heat so effectively that its surface is hotter than Mercury\'s.',
    stats: { 'Diameter':'12,104 km', 'Year':'225 Earth days', 'Day':'243 Earth days (retrograde)', 'Moons':'None', 'Surface temp':'464 °C', 'Pressure':'92 × Earth' }
  },
  {
    id: 'earth', name: 'Earth', type: 'Terrestrial planet', kind: 'planet',
    radiusKm: 6371, color: '#4b8fd6', color2: '#12365e',
    poleRA: 0.0, poleDec: 90.0, W0: 190.147, rotationDays: 0.99726963,
    el: { a:1.00000261, e:0.01671123, i:-0.00001531, L:100.46457166, w:102.93768193, O:0.0,
          aD:0.00000562, eD:-0.00004392, iD:-0.01294668, LD:35999.37244981, wD:0.32327364, OD:0.0 },
    desc: 'The only place in this entire map known to carry life. Liquid water covers 71% of the surface and an oxygen-rich atmosphere shields it from the Sun\'s hardest radiation.',
    stats: { 'Diameter':'12,742 km', 'Year':'365.25 days', 'Day':'23h 56m', 'Moons':'1', 'Mean temp':'15 °C', 'Atmosphere':'78% N₂, 21% O₂' },
    moons: [
      { id:'moon', name:'Moon', radiusKm:1737.4, aKm:384400, periodDays:27.3217, color:'#c9c6bf', inc:5.1, refPlane:'ecliptic', poleRA:269.9949, poleDec:66.5392, W0:38.3213, rotationDays:27.321582,
        desc:'Formed when a Mars-sized body struck the young Earth. It is slowly drifting away at 3.8 cm a year.',
        stats:{ 'Diameter':'3,475 km', 'Distance':'384,400 km', 'Orbit':'27.3 days', 'Gravity':'1/6 of Earth' } }
    ]
  },
  {
    id: 'mars', name: 'Mars', type: 'Terrestrial planet', kind: 'planet',
    radiusKm: 3389.5, color: '#d26a45', color2: '#6b2f1c',
    poleRA: 317.68, poleDec: 52.89, W0: 176.632, rotationDays: 1.02595676,
    el: { a:1.52371034, e:0.09339410, i:1.84969142, L:-4.55343205, w:-23.94362959, O:49.55953891,
          aD:0.00001847, eD:0.00007882, iD:-0.00813131, LD:19140.30268499, wD:0.44441088, OD:-0.29257343 },
    desc: 'Rusty iron oxide dust gives Mars its colour. It holds the tallest volcano in the solar system, Olympus Mons, at nearly three times the height of Everest.',
    stats: { 'Diameter':'6,779 km', 'Year':'687 Earth days', 'Day':'24h 37m', 'Moons':'2', 'Mean temp':'−63 °C', 'Tallest peak':'Olympus Mons, 22 km' },
    moons: [
      { id:'phobos', name:'Phobos', radiusKm:11.3, aKm:9376, periodDays:0.3189, color:'#8a7f74', inc:1.1,
        desc:'A tiny, potato-shaped moon spiralling inward — it will break apart or hit Mars in about 50 million years.',
        stats:{ 'Diameter':'22 km', 'Orbit':'7h 39m' } },
      { id:'deimos', name:'Deimos', radiusKm:6.2, aKm:23463, periodDays:1.2624, color:'#948a80', inc:1.8,
        desc:'The smaller and outer of Mars\'s two moons, likely a captured asteroid.',
        stats:{ 'Diameter':'12 km', 'Orbit':'30h 18m' } }
    ]
  },
  {
    id: 'jupiter', name: 'Jupiter', type: 'Gas giant', kind: 'planet',
    radiusKm: 69911, color: '#d8b48a', color2: '#8b5e3c',
    poleRA: 268.06, poleDec: 64.50, W0: 284.95, rotationDays: 0.41353833,
    el: { a:5.20288700, e:0.04838624, i:1.30439695, L:34.39644051, w:14.72847983, O:100.47390909,
          aD:-0.00011607, eD:-0.00013253, iD:-0.00183714, LD:3034.74612775, wD:0.21252668, OD:0.20469106 },
    desc: 'More massive than every other planet combined. The Great Red Spot is a storm wider than Earth that has been turning for at least 190 years.',
    stats: { 'Diameter':'139,820 km', 'Year':'11.9 Earth years', 'Day':'9h 56m', 'Moons':'≈ 95 known', 'Mass':'318 × Earth', 'Cloud temp':'−145 °C' },
    bands: true,
    moons: [
      { id:'io', name:'Io', radiusKm:1821.6, aKm:421700, periodDays:1.769, color:'#e8d55c', inc:0.05,
        desc:'The most volcanically active world known — squeezed and heated by Jupiter\'s gravity until its surface is repaved by sulphur eruptions.',
        stats:{ 'Diameter':'3,643 km', 'Orbit':'1.77 days', 'Volcanoes':'400+ active' } },
      { id:'europa', name:'Europa', radiusKm:1560.8, aKm:671034, periodDays:3.551, color:'#d9cbb0', inc:0.47,
        desc:'A shell of ice over a salty ocean holding perhaps twice the water of all Earth\'s oceans — one of the best places to look for life.',
        stats:{ 'Diameter':'3,122 km', 'Orbit':'3.55 days', 'Ocean depth':'60-150 km' } },
      { id:'ganymede', name:'Ganymede', radiusKm:2634.1, aKm:1070412, periodDays:7.155, color:'#a89c8c', inc:0.20,
        desc:'The largest moon in the solar system — bigger than Mercury — and the only one with its own magnetic field.',
        stats:{ 'Diameter':'5,268 km', 'Orbit':'7.15 days' } },
      { id:'callisto', name:'Callisto', radiusKm:2410.3, aKm:1882709, periodDays:16.689, color:'#7d7268', inc:0.19,
        desc:'The most heavily cratered object known — its surface has barely changed in four billion years.',
        stats:{ 'Diameter':'4,821 km', 'Orbit':'16.7 days' } }
    ]
  },
  {
    id: 'saturn', name: 'Saturn', type: 'Gas giant', kind: 'planet',
    radiusKm: 58232, color: '#e3ce9b', color2: '#9c8351',
    poleRA: 40.59, poleDec: 83.54, W0: 38.9, rotationDays: 0.44400926,
    el: { a:9.53667594, e:0.05386179, i:2.48599187, L:49.95424423, w:92.59887831, O:113.66242448,
          aD:-0.00125060, eD:-0.00050991, iD:0.00193609, LD:1222.49362201, wD:-0.41897216, OD:-0.28867794 },
    desc: 'Its rings span 280,000 km but are often only about 10 metres thick — mostly water ice, from grains to house-sized boulders.',
    stats: { 'Diameter':'116,460 km', 'Year':'29.4 Earth years', 'Day':'10h 42m', 'Moons':'≈ 146 known', 'Density':'0.69 g/cm³ — floats in water', 'Ring span':'280,000 km' },
    bands: true,
    rings: { innerKm: 74500, outerKm: 136780, gapInnerKm: 117580, gapOuterKm: 122170, color: '#d8c9a4' },
    moons: [
      { id:'titan', name:'Titan', radiusKm:2574.7, aKm:1221870, periodDays:15.945, color:'#e0aa55', inc:0.33,
        desc:'The only moon with a thick atmosphere, and the only other world with rivers, lakes and rain — of liquid methane.',
        stats:{ 'Diameter':'5,149 km', 'Orbit':'15.9 days', 'Surface temp':'−179 °C' } },
      { id:'enceladus', name:'Enceladus', radiusKm:252.1, aKm:237948, periodDays:1.370, color:'#f2f4f6', inc:0.02,
        desc:'A small, brilliantly white moon that fires plumes of salty water into space from cracks near its south pole.',
        stats:{ 'Diameter':'504 km', 'Orbit':'1.37 days', 'Reflectivity':'90% — brightest in the solar system' } },
      { id:'rhea', name:'Rhea', radiusKm:763.8, aKm:527108, periodDays:4.518, color:'#cfcbc4', inc:0.35,
        desc:'Saturn\'s second-largest moon, a heavily cratered ball of ice and rock.',
        stats:{ 'Diameter':'1,528 km', 'Orbit':'4.52 days' } },
      { id:'iapetus', name:'Iapetus', radiusKm:734.5, aKm:3560820, periodDays:79.32, color:'#a49a8e', inc:15.5,
        desc:'Two-faced: one hemisphere is as dark as coal, the other as bright as snow.',
        stats:{ 'Diameter':'1,469 km', 'Orbit':'79.3 days' } }
    ]
  },
  {
    id: 'uranus', name: 'Uranus', type: 'Ice giant', kind: 'planet',
    radiusKm: 25362, color: '#a8dbe0', color2: '#3f7f8c',
    poleRA: 257.31, poleDec: -15.18, W0: 203.81, rotationDays: -0.71833333,
    el: { a:19.18916464, e:0.04725744, i:0.77263783, L:313.23810451, w:170.95427630, O:74.01692503,
          aD:-0.00196176, eD:-0.00004397, iD:-0.00242939, LD:428.48202785, wD:0.40805281, OD:0.04240589 },
    desc: 'Tipped over on its side by 98°, probably by an ancient collision, so it rolls around its orbit. Each pole gets 42 years of continuous sunlight, then 42 years of dark.',
    stats: { 'Diameter':'50,724 km', 'Year':'84 Earth years', 'Day':'17h 14m', 'Moons':'28 known', 'Axial tilt':'97.8°', 'Cloud temp':'−195 °C' },
    rings: { innerKm: 38000, outerKm: 51150, color: '#7fa9b5' },
    moons: [
      { id:'titania', name:'Titania', radiusKm:788.4, aKm:435910, periodDays:8.706, color:'#b6ada3', inc:0.34,
        desc:'The largest of Uranus\'s moons, scarred by canyons up to 1,600 km long.',
        stats:{ 'Diameter':'1,577 km', 'Orbit':'8.71 days' } },
      { id:'miranda', name:'Miranda', radiusKm:235.8, aKm:129390, periodDays:1.413, color:'#c2bcb4', inc:4.2,
        desc:'A jumbled patchwork of terrain with a 20 km cliff — the tallest known in the solar system.',
        stats:{ 'Diameter':'472 km', 'Orbit':'1.41 days' } }
    ]
  },
  {
    id: 'neptune', name: 'Neptune', type: 'Ice giant', kind: 'planet',
    radiusKm: 24622, color: '#4a6ed0', color2: '#1e2f78',
    poleRA: 299.36, poleDec: 43.46, W0: 249.978, rotationDays: 0.67125,
    el: { a:30.06992276, e:0.00859048, i:1.77004347, L:-55.12002969, w:44.96476227, O:131.78422574,
          aD:0.00026291, eD:0.00005105, iD:0.00035372, LD:218.45945325, wD:-0.32241464, OD:-0.00508664 },
    desc: 'Found by mathematics before anyone saw it — irregularities in Uranus\'s orbit gave away its position in 1846. Winds here reach 2,100 km/h, the fastest measured anywhere.',
    stats: { 'Diameter':'49,244 km', 'Year':'164.8 Earth years', 'Day':'16h 6m', 'Moons':'16 known', 'Wind speed':'up to 2,100 km/h', 'Cloud temp':'−201 °C' },
    moons: [
      { id:'triton', name:'Triton', radiusKm:1353.4, aKm:354759, periodDays:5.877, color:'#d6c9c0', inc:157,
        desc:'Orbits backwards, which means Neptune captured it — almost certainly a Kuiper Belt object. It has nitrogen geysers and is slowly spiralling in.',
        stats:{ 'Diameter':'2,707 km', 'Orbit':'5.88 days (retrograde)', 'Surface temp':'−235 °C' } }
    ]
  }
];

/* ---------------- Dwarf planets ---------------- */
/* Elements are mean values at J2000; small drift ignored. */
const DWARFS = [
  {
    id:'pluto', name:'Pluto', type:'Dwarf planet', kind:'dwarf',
    radiusKm:1188.3, color:'#cbb49c', color2:'#6d5b4b',
    poleRA:132.99, poleDec:-6.16, W0: 302.695, rotationDays:6.387223,
    el:{ a:39.48211675, e:0.24882730, i:17.14001206, L:238.92903833, w:224.06891629, O:110.30393684,
         aD:-0.00031596, eD:0.00005170, iD:0.00004818, LD:145.20780515, wD:-0.04062942, OD:-0.01183482 },
    desc:'For 20 years of every 248-year orbit Pluto is closer to the Sun than Neptune. New Horizons flew past in 2015 and found a nitrogen-ice plain shaped like a heart.',
    stats:{ 'Diameter':'2,377 km', 'Year':'248 Earth years', 'Day':'6.4 Earth days', 'Moons':'5', 'Surface temp':'−229 °C', 'Reclassified':'2006' },
    moons:[
      { id:'charon', name:'Charon', radiusKm:606, aKm:19591, periodDays:6.3872, color:'#a99e93', inc:0.08,
        desc:'Half Pluto\'s width. The two are tidally locked, permanently facing each other as they turn around a point in empty space between them.',
        stats:{ 'Diameter':'1,212 km', 'Orbit':'6.39 days' } }
    ]
  },
  { id:'ceres', name:'Ceres', type:'Dwarf planet', kind:'dwarf', radiusKm:473, color:'#9a9186',
    el:{ a:2.7658, e:0.0785, i:10.593, L:153.94, w:153.88, O:80.31, aD:0,eD:0,iD:0, LD:7826.57, wD:0, OD:0 },
    desc:'The largest object in the asteroid belt and the only dwarf planet inside Neptune\'s orbit. Bright salt deposits sit at the bottom of its craters.',
    stats:{ 'Diameter':'946 km', 'Year':'4.6 Earth years', 'Location':'Asteroid belt', 'Water':'≈25% of its mass as ice' } },
  { id:'haumea', name:'Haumea', type:'Dwarf planet', kind:'dwarf', radiusKm:816, color:'#d8d2cb',
    el:{ a:43.13, e:0.191, i:28.21, L:212.0, w:239.4, O:122.1, aD:0,eD:0,iD:0, LD:127.10, wD:0, OD:0 },
    desc:'Spins so fast — once every four hours — that it has been pulled into the shape of a rugby ball. It has rings and two moons.',
    stats:{ 'Diameter':'≈1,632 × 1,000 km', 'Year':'284 Earth years', 'Day':'3.9 hours', 'Moons':'2' } },
  { id:'makemake', name:'Makemake', type:'Dwarf planet', kind:'dwarf', radiusKm:715, color:'#c9a58c',
    el:{ a:45.43, e:0.159, i:29.01, L:165.5, w:294.8, O:79.4, aD:0,eD:0,iD:0, LD:117.57, wD:0, OD:0 },
    desc:'A reddish Kuiper Belt world covered in frozen methane, discovered in 2005 shortly after Easter — hence the Rapa Nui creator-god name.',
    stats:{ 'Diameter':'1,430 km', 'Year':'305 Earth years', 'Moons':'1' } },
  { id:'eris', name:'Eris', type:'Dwarf planet', kind:'dwarf', radiusKm:1163, color:'#dfe2e6',
    el:{ a:67.86, e:0.4407, i:44.04, L:204.9, w:187.1, O:35.95, aD:0,eD:0,iD:0, LD:64.40, wD:0, OD:0 },
    desc:'Nearly Pluto\'s size but more massive. Its discovery in 2005 is what forced astronomers to define the word "planet" — and to demote Pluto.',
    stats:{ 'Diameter':'2,326 km', 'Year':'559 Earth years', 'Moons':'1 (Dysnomia)', 'Surface temp':'−243 °C' } }
];

/* ---------------- Spacecraft ----------------
   Escaping probes are modelled as straight-line cruise along
   their measured escape asymptote (RA/Dec), anchored to a
   distance at the stated epoch. Good to a few percent; exact
   positions need JPL Horizons ephemerides.                    */
/* Escaping probes: distance from the Sun, radial speed and direction on 2026-01-01 from JPL Horizons geometric state vectors
   (Sun centre, ICRF, no light-time correction). Voyager 1 is one light day (25,902,068,371 km) from Earth on 2026-11-18 at
   10:16:07 UTC, 2:16:07 a.m. PST (NASA, "Where are Voyager 1 and Voyager 2 now?"; Horizons geometric range agrees). */
const PROBES = [
  { id:'voyager1', sizeM:3.7, sizeWhat:'3.7 m dish; its magnetometer boom reaches 13 m', name:'Voyager 1', type:'Interstellar probe', kind:'probe', color:'#8fe3ff',
    mode:'escape', epoch:'2026-01-01', distAU:169.255, speedAUyr:3.5614, ra:17.2602, dec:12.2222,
    desc:'The most distant human-made object, and the first to reach one light day from Earth (on 18 November 2026). Launched in 1977, it passed Jupiter and Saturn, turned to take the "Pale Blue Dot" photograph in 1990, and crossed into interstellar space in 2012. Still transmitting.',
    stats:{ 'Launched':'5 Sept 1977', 'Speed':'16.9 km/s from the Sun', 'One light day from Earth':'18 Nov 2026, 10:16 UTC', 'Left heliosphere':'25 Aug 2012', 'Power':'Radioisotope, fading' } },
  { id:'voyager2', sizeM:3.7, sizeWhat:'3.7 m dish; its magnetometer boom reaches 13 m', name:'Voyager 2', type:'Interstellar probe', kind:'probe', color:'#9ad9ff',
    mode:'escape', epoch:'2026-01-01', distAU:141.714, speedAUyr:3.1731, ra:20.1990, dec:-59.4401,
    desc:'The only spacecraft to visit all four giant planets. Launched 16 days before Voyager 1, it reached Uranus in 1986 and Neptune in 1989, and entered interstellar space in 2018.',
    stats:{ 'Launched':'20 Aug 1977', 'Speed':'15.0 km/s from the Sun', 'Flybys':'Jupiter, Saturn, Uranus, Neptune', 'Left heliosphere':'5 Nov 2018' } },
  { id:'pioneer10', sizeM:2.74, sizeWhat:'2.74 m dish; its magnetometer boom reaches 6.6 m', name:'Pioneer 10', type:'Escaped probe (silent)', kind:'probe', color:'#b9a2ff',
    mode:'escape', epoch:'2026-01-01', distAU:140.064, speedAUyr:2.4963, ra:5.2708, dec:26.0533,
    desc:'The first spacecraft to cross the asteroid belt and the first to fly past Jupiter. Contact was lost in 2003; it drifts on toward Aldebaran, a journey of about two million years.',
    stats:{ 'Launched':'2 March 1972', 'Last contact':'23 Jan 2003', 'Speed':'11.8 km/s from the Sun', 'Carries':'Pioneer plaque' } },
  { id:'pioneer11', sizeM:2.74, sizeWhat:'2.74 m dish; the spacecraft is 2.9 m long', name:'Pioneer 11', type:'Escaped probe (silent)', kind:'probe', color:'#c0a9ff',
    mode:'escape', epoch:'2026-01-01', distAU:116.208, speedAUyr:2.3335, ra:18.9564, dec:-8.8508,
    desc:'The first probe to reach Saturn, in 1979, where it scouted the path the Voyagers would later take. Silent since 1995.',
    stats:{ 'Launched':'6 April 1973', 'Last contact':'Nov 1995', 'Speed':'11.1 km/s from the Sun', 'Heading':'Toward Scutum' } },
  { id:'newhorizons', sizeM:2.7, sizeWhat:'piano-sized body, about 0.7 × 2.1 × 2.7 m; 2.1 m dish', name:'New Horizons', type:'Kuiper Belt probe', kind:'probe', color:'#ffd08a',
    mode:'escape', epoch:'2026-01-01', distAU:63.576, speedAUyr:2.8612, ra:19.3063, dec:-20.2045,
    desc:'Gave us our first close look at Pluto in July 2015, then flew past the small Kuiper Belt object Arrokoth on New Year\'s Day 2019. Still healthy and still exploring.',
    stats:{ 'Launched':'19 Jan 2006', 'Pluto flyby':'14 July 2015', 'Speed':'13.6 km/s from the Sun', 'Status':'Active' } },
  { id:'jwst', sizeM:21.2, sizeWhat:'sunshield, 21.2 × 14.2 m; 6.5 m mirror', name:'James Webb Telescope', type:'Space observatory', kind:'probe', cat:'telescopes',
    scope:'JWST', color:'#ffcf6e',
    mode:'l2halo', offsetAU:0.01, haloAU:0.0055, haloDays:180,
    launch:'2021-12-25', arrive:'2022-01-24',
    desc:'Parked at the Sun-Earth L2 point, 1.5 million km beyond Earth, behind a tennis-court-sized sunshield that keeps its mirrors near −233 °C so it can see the first galaxies in infrared. The distance record now stands at z = 14.44 — MoM-z14, found in 2025 — light from about 280 million years after the Big Bang.',
    stats:{ 'Launched':'25 Dec 2021', 'Location':'Sun-Earth L2', 'Mirror':'6.5 m, 18 segments', 'Operating temp':'−233 °C' } },
  { id:'roman', sizeM:12.8, sizeWhat:'12.8 m tall with its cover deployed; 2.4 m mirror', name:'Nancy Grace Roman Telescope', type:'Space observatory', kind:'probe', cat:'telescopes',
    scope:'Roman', color:'#9ad4a0',
    mode:'l2halo', offsetAU:0.01, haloAU:0.0055, haloDays:180,
    launch:'2026-08-31', arrive:'2026-09-30',
    desc:'A wide-field infrared observatory bound for the Sun-Earth L2 point. Its mirror is the same 2.4 m as Hubble\'s, but its camera sees a patch of sky about 100 times larger — so it can survey in months what would take Hubble decades.',
    stats:{ 'Launched':'31 August 2026', 'Destination':'Sun-Earth L2', 'Cruise':'≈30 days',
            'Mirror':'2.4 m — same as Hubble', 'Field of view':'≈100 × Hubble', 'Mission':'Dark energy, exoplanet microlensing' } },
  { id:'hubble', sizeM:13.2, sizeWhat:'13.2 m long, 4.2 m wide; 2.4 m mirror', name:'Hubble Space Telescope', type:'Space observatory', kind:'probe', cat:'telescopes',
    scope:'Hubble', color:'#8fd0ff', mode:'earthorbit', aKm:6911, periodDays:0.06625, inc:28.5,
    desc:'Launched in 1990 and still working after five servicing missions by shuttle crews. Above the blur of the atmosphere it produced the Deep Fields, pinned down the age of the universe, and helped reveal that its expansion is accelerating.',
    stats:{ 'Launched':'24 April 1990', 'Orbit':'≈540 km above Earth', 'Period':'95 minutes',
            'Mirror':'2.4 m', 'Servicing missions':'5', 'Still operating':'Yes' } },
  { id:'chandra', sizeM:19.5, sizeWhat:'19.5 m across its solar arrays; 13.8 m long', name:'Chandra X-ray Observatory', type:'Space observatory', kind:'probe', cat:'telescopes',
    scope:'Chandra', color:'#c79aff', mode:'earthorbit', aKm:80800, periodDays:2.65, inc:76,
    desc:'Sees the universe in X-rays — exploded stars, gas between galaxies, and matter falling into black holes. Its long looping orbit carries it a third of the way to the Moon.',
    stats:{ 'Launched':'23 July 1999', 'Orbit':'Highly elliptical, up to 133,000 km', 'Period':'64 hours',
            'Sees':'X-rays' } },
  { id:'tess', sizeM:3.9, sizeWhat:'across its solar arrays (sources give 3.7 to 3.9 m)', sizeApprox:true, name:'TESS', type:'Space observatory', kind:'probe', cat:'telescopes',
    scope:'TESS', color:'#7fe0c0', mode:'earthorbit', aKm:240000, periodDays:13.7, inc:37,
    desc:'Surveys almost the whole sky for the small dips in starlight that betray a transiting planet. It has turned up thousands of candidate worlds around bright nearby stars.',
    stats:{ 'Launched':'18 April 2018', 'Orbit':'Lunar-resonant, 13.7 days', 'Mission':'Transiting exoplanet survey' } },
  { id:'gaia', sizeM:10, sizeWhat:'10 m across its circular sunshield', name:'Gaia', type:'Space observatory (retired)', kind:'probe', cat:'telescopes',
    /* Retirement: science observations ended 15 Jan 2025; two disposal burns (7 and 27 Mar 2025) moved it from L2 onto a heliocentric
       orbit with a period slightly longer than a year, and it was switched off on 27 Mar 2025 with the names of about 1,500 team members
       written into its memory (ESA; Gaia Collaboration, Brown et al. 2026, arXiv:2612.06191). ESA's tracking team expects Earth to pass it
       again around 2039 at about 10 million km. ESA's farewell article (27 Mar 2025) says the retirement orbit was chosen to make a pass
       within 10 million km of Earth unlikely for at least 100 years, and ESA's Gaia pages (iow_20250327, iow_20250929) and JPL's note on
       -139479 say it returns about every 14 years at roughly 10 million km. ESOC's 100-year prediction has closer passes after
       2039 (5.7 million km in 2054, 3.0 in 2067, 2.7 in 2088, and 9.8 and 9.3 in 2097); the ellipses drawn here put the first three
       about 0.4-0.5 million km further out (6.1 million km on 28 Feb 2054, 3.4 on 18 Apr 2067 and 3.1 on 24 May 2088), so
       positions decades ahead are a prediction, and the desc says so.
       retireOrbits: osculating elements from JPL Horizons (target -139479: ESOC's final reconstruction to 28 Mar 2025 with a 100-year
       prediction to 28 Mar 2125), one ellipse per stretch between Earth's passes (closest approaches in Horizons, hourly: 2039-09-12 10.1,
       2054-03-03 5.7, 2067-05-12 3.0, 2088-05-28 2.7 million km, each switch at the nearest 5-day sample, 2039-09-11, 2054-03-01,
       2067-05-12 and 2088-05-31; the 2097, 2114 and 2123 passes each have two nearby minima, and the 2077 and 2105 passes (18 and 23 million km) are
       followed about seven months later by a shallow second minimum far out (51 and 58 million km): in each case the switch is
       midway between the two), each a monthly element set chosen to fit its stretch (the first instead keeps the elements of 2026-12-01, so the drawn position in
       late 2026 is almost exact), eased from one to the next over 30 days either side of the switch. Checked against Horizons daily: during
       the 77-day ease-in from the L2 position (to 12 Jun 2025, while Earth's pull still bent the path) within about 0.37 million km
       (the L2 model's own offset when it left) and 0.11 million km in distance from Earth; after it within 0.33 million km to 2039
       and 0.76 million km to 2125. After 2125 the last ellipse is kept: ESOC's
       prediction ends there. DR4 numbers: ESA press release, 2 Dec 2026; the exoplanet counts (≈9,600
       candidates, ≈550 as good as confirmed) are from ESA's Cosmos story 'Gaia DR4: Exoplanets', 2 Dec 2026
       (cosmos.esa.int/web/gaia/dr4-exoplanets). */
    scope:'Gaia', color:'#b8c4e8', mode:'l2halo', offsetAU:0.01, haloAU:0.0048, haloDays:180,
    retire:'2025-03-27', retireBlendDays:77, retireOrbits:[
      { from:'2025-03-27', el:{ a:1.049604, e:0.025519, i:0.07863, L:19.404237, w:188.5084, O:100.5589, LD:33477.743 } },   /* elements of 2026-12-01 */
      { from:'2039-09-11', el:{ a:1.048425, e:0.024952, i:0.07876, L:357.318493, w:184.6876, O:101.2633, LD:33534.2096 } },   /* elements of 2043-09-01 */
      { from:'2054-03-01', el:{ a:1.054543, e:0.030152, i:0.07835, L:155.946811, w:194.7203, O:98.8556, LD:33242.8384 } },   /* elements of 2060-01-01 */
      { from:'2067-05-12', el:{ a:1.069011, e:0.039394, i:0.08567, L:250.206729, w:219.332, O:85.7444, LD:32570.2333 } },   /* elements of 2070-03-01 */
      { from:'2078-02-26', el:{ a:1.068929, e:0.039452, i:0.08566, L:247.097103, w:218.5865, O:86.5647, LD:32573.9911 } },   /* elements of 2083-04-01 */
      { from:'2088-05-31', el:{ a:1.082313, e:0.048348, i:0.08988, L:60.757931, w:235.9623, O:79.3405, LD:31971.6472 } },   /* elements of 2091-03-01 */
      { from:'2097-05-07', el:{ a:1.085965, e:0.051267, i:0.08967, L:217.76553, w:237.4602, O:79.0523, LD:31810.5076 } },   /* elements of 2099-01-01 */
      { from:'2106-03-22', el:{ a:1.086004, e:0.051351, i:0.08948, L:219.601112, w:237.189, O:79.6096, LD:31808.7903 } },   /* elements of 2107-02-01 */
      { from:'2114-07-08', el:{ a:1.083986, e:0.049635, i:0.08926, L:118.010165, w:236.8713, O:79.6991, LD:31897.6446 } },   /* elements of 2116-05-01 */
      { from:'2123-05-02', el:{ a:1.086221, e:0.051472, i:0.08894, L:239.517405, w:237.4207, O:79.8124, LD:31799.2502 } } ],   /* elements of 2124-10-01 */
    desc:'Measured the positions, distances and motions of nearly two billion stars, turning the Milky Way into a three-dimensional map. Most of the stellar distances in this app trace back to work like Gaia\'s. It stopped observing on 15 January 2025 and on 27 March 2025 was pushed away from its post near L2, a balance point 1.5 million km beyond Earth, into its own orbit around the Sun and switched off, with the names of about 1,500 people who worked on it written into its memory. It now trails Earth and drifts further behind every year, until Earth gains a whole lap on it and passes it: ESA expects that around 2039, at a safe distance of about 10 million km. Its path since it was switched off is ESA\'s prediction, least certain for the decades after 2039. Its fourth data release, on 2 December 2026, holds 1.5 trillion observations from its first 66 months; the final release is due no earlier than the end of 2030.',
    stats:{ 'Launched':'19 December 2013', 'Observed':'25 July 2014 – 15 January 2025', 'Switched off':'27 March 2025',
            'Now':'In its own orbit round the Sun, trailing Earth', 'Data release 4':'2 December 2026: 1.5 trillion observations of 2.8 billion stars and other objects; positions and motions for nearly 2 billion stars (ESA)',
            'Exoplanet candidates':'≈9,600 in its fourth data release, about 550 as good as confirmed (ESA)' } },
  { id:'spitzer', sizeM:4.5, sizeWhat:'about 4.5 m tall, 2.1 m across', name:'Spitzer Space Telescope', type:'Space observatory (retired)', kind:'probe', cat:'telescopes',
    scope:'Spitzer', color:'#e0a0c0', mode:'trailing', launch:'2003-08-25', driftDegYr:5.7,
    desc:'An infrared observatory that drifted slowly behind Earth in its own orbit around the Sun. It found the TRAPPIST-1 planets and Saturn\'s enormous outer ring. Switched off in 2020, it keeps falling further behind us.',
    stats:{ 'Launched':'25 August 2003', 'Retired':'30 January 2020', 'Orbit':'Earth-trailing, heliocentric',
            'Sees':'Infrared' } },
  { id:'kepler', sizeM:4.7, sizeWhat:'4.7 m tall, 2.7 m across', name:'Kepler', type:'Space observatory (retired)', kind:'probe', cat:'telescopes',
    scope:'Kepler', color:'#d8c88f', mode:'trailing', launch:'2009-03-07', driftDegYr:5.7,
    desc:'Stared at a single patch of Cygnus for four years, watching 150,000 stars for the faint dip of a passing planet. It found more than 2,600 of them and showed that planets outnumber stars.',
    stats:{ 'Launched':'7 March 2009', 'Retired':'30 October 2018', 'Orbit':'Earth-trailing, heliocentric',
            'Planets found':'over 2,600' } },
  { id:'cassini', sizeM:6.7, sizeWhat:'6.7 m tall, 4 m wide; its magnetometer boom reaches 11 m', name:'Cassini', type:'Saturn orbiter (ended 2017)', kind:'probe', color:'#e8c98a',
    mode:'atbody', parent:'saturn',
    desc:'Thirteen years in orbit around Saturn, 2004-2017. It dropped Huygens onto Titan, found Enceladus venting an ocean into space, and ended by design — steered into Saturn\'s atmosphere on 15 September 2017 so it could never contaminate the moons.',
    stats:{ 'Launched':'15 October 1997', 'Arrived Saturn':'1 July 2004', 'Mission ended':'15 September 2017 (Grand Finale)', 'Orbits of Saturn':'294', 'Status':'Destroyed in Saturn\'s atmosphere' } },
  { id:'huygens', sizeM:2.7, sizeWhat:'2.7 m across its heat shield, as it arrived at Titan', name:'Huygens', type:'Titan lander (2005)', kind:'probe', color:'#d9b370',
    mode:'atbody', parent:'titan',
    desc:'Carried by Cassini and released onto Titan, it parachuted through the orange haze for two and a half hours and transmitted from the surface for another 72 minutes — the only landing ever made in the outer solar system.',
    stats:{ 'Landed':'14 January 2005', 'Surface':'Damp with liquid methane, pebbles of ice', 'Transmitted':'72 minutes from the ground', 'Built by':'ESA' } },
  { id:'juno', sizeM:20, sizeWhat:'about 20 m across its three solar arrays; body 3.5 m', name:'Juno', type:'Jupiter orbiter', kind:'probe', color:'#c9d8ff',
    mode:'orbiter', parent:'jupiter', aKm:4100000, e:0.98, periodDays:33, inc:90, argPeri:0,
    desc:'Loops over Jupiter\'s poles on a long, thin orbit that dives to 4,000 km above the clouds every pass — closer than any spacecraft has skimmed the giant planet — then swings out again to escape the worst of its radiation.',
    stats:{ 'Launched':'5 August 2011', 'Arrived Jupiter':'4 July 2016', 'Closest approach':'≈4,000 km above the clouds', 'Orbit':'Polar, highly elliptical (period simplified)', 'Status':'Active' } },
  { id:'galileo', sizeM:5.3, sizeWhat:'5.3 m tall, with a 4.8 m dish; its magnetometer boom reaches 11 m', name:'Galileo', type:'Jupiter orbiter (ended 2003)', kind:'probe', color:'#d8c0a0',
    mode:'atbody', parent:'jupiter',
    desc:'Orbited Jupiter from 1995 to 2003, dropping a probe into its atmosphere and finding the evidence for Europa\'s hidden ocean. Deliberately flown into Jupiter at the end so it could never contaminate that ocean.',
    stats:{ 'Launched':'18 October 1989', 'Arrived Jupiter':'7 December 1995', 'Mission ended':'21 September 2003', 'Status':'Destroyed in Jupiter\'s atmosphere' } },
  { id:'messenger', sizeM:6, sizeWhat:'about 6 m across its two solar panels', name:'MESSENGER', type:'Mercury orbiter (ended 2015)', kind:'probe', color:'#bfb0a0',
    mode:'atbody', parent:'mercury',
    desc:'The first spacecraft to orbit Mercury, mapping the whole planet and finding water ice in its permanently shadowed polar craters. It ran out of fuel and struck the surface on 30 April 2015.',
    stats:{ 'Launched':'3 August 2004', 'Orbit insertion':'18 March 2011', 'Mission ended':'30 April 2015', 'Status':'Impacted Mercury' } },
  /* BepiColombo: ESA pages (factsheet; 'BepiColombo safely in Mercury orbit', 23 Nov 2026; 'Latest updates: BepiColombo's arrival at Mercury')
     and JAXA/ISAS. Launch 20 Oct 2018 01:45:28 UTC, Ariane 5, Kourou; nine flybys (Earth 2020, Venus 2020 and 2021, Mercury six times
     2021-2025); the April 2024 power fault in the transfer module moved arrival from Dec 2025 to Nov 2026. Orbit insertion began 21 Nov 2026
     18:24 UTC at 635 km altitude; a software fault (attitude guidance and thruster control) stopped the burn at about 77% of the planned
     speed change, leaving a 75-hour orbit instead of 58 hours; ESA says the sequence was adapted with no extra burns. Planned: MPO releases
     Mio on the night of 9 Dec 2026 (CET), drops Mio's sunshield on 16 Dec, reaches 480 x 1,500 km (2.3 h) by March 2027; Mio 590 x 11,640 km
     (9.3 h); science from April 2027. ESA, 4 Dec 2026: since 21 Nov the pair has been lowering itself step by step and reaches Mio's
     science orbit by 9 Dec. The heights of the 75 h capture orbit are not published, and nor are those of the steps since, so the drawn
     orbit is Mio's published one, the pair's from 9 Dec and Mio's for its mission (MPO goes lower on its own by March 2027): aKm 8,555 and
     e 0.6458 are worked out from 590 x 11,640 km with Mercury's radius of 2,439.7 km, and Kepler (GM 22,031.9 km^3/s^2) gives 9.30 h. */
  { id:'bepicolombo', sizeM:7.5, sizeWhat:'the Mercury Planetary Orbiter: a 7.5 m solar wing on a 2.4 × 2.2 × 1.7 m body', name:'BepiColombo', type:'Mercury orbiters (ESA and JAXA)', kind:'probe', color:'#c9b8f0',
    aliases:['Bepi Colombo','MPO','Mercury Planetary Orbiter','Mio','MMO','Mercury Magnetospheric Orbiter'],
    mode:'orbiter', parent:'mercury', aKm:8555, e:0.6458, periodDays:0.3877, inc:90, argPeri:0,
    desc:'ESA and JAXA\'s double mission to Mercury: two orbiters launched together in 2018 that entered orbit around Mercury on 21 November 2026, after nine flybys of Earth, Venus and Mercury. It is the second mission to orbit the planet, after NASA\'s MESSENGER. A software fault cut the orbit-insertion burn short at about three quarters of its planned push, leaving the pair in a 75-hour orbit instead of 58 hours; ESA says the following burns make up for it with no extra ones. ESA\'s Mercury Planetary Orbiter (MPO) is due to release JAXA\'s Mio on the night of 9–10 December 2026; the two will then work from separate orbits, with science planned to start in April 2027.',
    stats:{ 'Launched':'20 October 2018, Ariane 5', 'Entered Mercury orbit':'21 November 2026, into a 75-hour orbit',
            'Since then':'Lowered step by step; due to reach Mio\'s 9.3-hour orbit by 9 December 2026 (ESA)',
            'Next (planned)':'Mio released on the night of 9–10 December 2026; its sunshield dropped 16 December',
            'Science orbits':'Mio 590 to 11,640 km above the surface, 9.3 h; MPO 480 to 1,500 km, 2.3 h, reached by March 2027 (planned)',
            'Orbit drawn':'Mio\'s 9.3-hour orbit, for both', 'Science from':'April 2027 (planned)', 'Operators':'ESA and JAXA' } },
  { id:'perseverance', sizeM:3, sizeWhat:'rover 3 m long, 2.7 m wide, 2.2 m tall', name:'Perseverance', type:'Mars rover', kind:'probe', color:'#e0a080',
    mode:'atbody', parent:'mars',
    desc:'Exploring Jezero Crater, an ancient river delta, since 2021 and caching rock samples for a future return to Earth. It carried Ingenuity, the first aircraft to fly on another world.',
    stats:{ 'Landed':'18 February 2021', 'Site':'Jezero Crater', 'Companion':'Ingenuity helicopter, 72 flights', 'Status':'Active' } },
  { id:'curiosity', sizeM:3, sizeWhat:'rover 3.0 m long, 2.8 m wide, 2.1 m tall', name:'Curiosity', type:'Mars rover', kind:'probe', color:'#d8a070',
    mode:'atbody', parent:'mars',
    desc:'A car-sized rover climbing Mount Sharp in Gale Crater since 2012, reading billions of years of Martian climate in the layered rock.',
    stats:{ 'Landed':'6 August 2012', 'Site':'Gale Crater', 'Distance driven':'over 30 km', 'Status':'Active' } },
  { id:'akatsuki', sizeM:5.1, sizeWhat:'5.1 m from end to end of its two solar paddles', name:'Akatsuki', type:'Venus orbiter', kind:'probe', color:'#f0d8a8',
    mode:'orbiter', parent:'venus', aKm:190000, e:0.94, periodDays:10.5, inc:172, argPeri:0,
    desc:'Japan\'s Venus climate orbiter. It missed its first orbit insertion in 2010, circled the Sun for five years, and succeeded on the second attempt in 2015 — the only spacecraft at Venus.',
    stats:{ 'Launched':'20 May 2010', 'Orbit insertion':'7 December 2015, second attempt', 'Orbit':'Highly elliptical, ≈10.5 days', 'Operator':'JAXA' } },
  { id:'mro', sizeM:13.6, sizeWhat:'13.6 m across its solar panels; 6.5 m tall', name:'Mars Reconnaissance Orbiter', type:'Mars orbiter', kind:'probe', color:'#c8b8d8',
    mode:'orbiter', parent:'mars', aKm:3690, periodDays:0.0778, inc:93,
    desc:'Has photographed Mars at up to 25 cm per pixel since 2006 and relays most of the data from the rovers on the surface.',
    stats:{ 'Launched':'12 August 2005', 'Orbit insertion':'10 March 2006', 'Orbit':'≈300 km, 112 minutes, polar', 'Status':'Active' } },
  { id:'parker', sizeM:3, sizeWhat:'3 m tall; heat shield 2.3 m across', name:'Parker Solar Probe', type:'Solar probe', kind:'probe', color:'#ff9b5c',
    mode:'kepler', el:{ a:0.3884, e:0.8827, i:3.4, L:120.0, w:264.0, O:52.0, aD:0,eD:0,iD:0, LD:148724.89, wD:0, OD:0 },
    desc:'The fastest object humans have ever built, reaching 690,000 km/h at perihelion. It flies through the Sun\'s outer atmosphere behind a carbon-composite heat shield.',
    stats:{ 'Launched':'12 Aug 2018', 'Closest approach':'6.1 million km from the Sun', 'Top speed':'≈ 690,000 km/h', 'Shield temp':'1,370 °C' } }
];

/* ---------------- Stars ----------------
   ra  = right ascension in hours (J2000)
   dec = declination in degrees (J2000)
   d   = distance in light years
   mag = apparent visual magnitude
   Positions are true 3D - fly to Alpha Centauri and the sky
   really does shift behind you.                              */
const STARS = [
  { id:'proxima', con:'Cen', rSun:0.154,   name:'Proxima Centauri', ra:14.4960, dec:-62.679, d:4.246, mag:11.13, spec:'M', note:'Nearest star to the Sun',
    /* Gaia DR4 (Gaia Collaboration, Kervella et al. 2026, arXiv:2612.03619, A&A in press; archive table gaiadr4.nearest_stars_dynamics):
       tangential velocity 23.821151 ± 0.000333 km/s (the broadcast said ±23 cm/s; every written source says ±33); radial velocity −22.285 km/s
       (spectroscopic), and the archive's derivative_distance is −4.700757 au/yr; tentative wobble P = 5.8 ± 2.0 yr, 5.2 ± 3.9 Earth masses, compatible with Proxima c (ESA: Gaia
       'cannot fully confirm' it). Proxima b (found 2016) and d are the two well-established planets (Kervella et al.
       Sect. 5.2; ESA's DR4 stars story). d was reported as a candidate in 2022 (Faria et al., A&A 658, A115) and confirmed in 2025 with NIRPS
       (Suárez Mascareño et al. 2025, A&A 700, A11, arXiv:2507.21751), so NASA's archive and catalog-exo.js date it 2025. c (proposed 2020,
       Damasso et al.) is still a disputed candidate: NASA's archive lists it as a candidate, Artigau et al. 2022 traced its signal to a
       systematic in the HARPS velocities, and the 2025 NIRPS study found no conclusive evidence. */
    desc:'The closest star to the Sun, a dim red dwarf too faint to see without a telescope. It hosts Proxima b, a planet at least about as massive as Earth, in the habitable zone. Gaia\'s fourth data release (2026) gives its sideways speed, 23.8 km/s, to within 33 centimetres per second (about 1 km/h, a quarter of a normal walking pace) from four light years away, and shows a tentative wobble that could be Proxima c, a disputed third planet (two others, Proxima b and d, are well established).',
    stats:{ 'Sideways speed':'23.8212 km/s, to within ±0.33 m/s (Gaia\'s fourth data release)', 'Coming closer at':'22.3 km/s, ≈4.7 AU a year' } },
  { id:'alphacenA', con:'Cen', rSun:1.22, name:'Alpha Centauri A', ra:14.6600, dec:-60.834, d:4.365, mag:-0.01, spec:'G', note:'Sun-like',
    desc:'A near twin of our own Sun and the brightest member of the closest star system. With its companion B it forms a tight binary orbiting every 80 years.' },
  { id:'alphacenB', con:'Cen', rSun:0.86, name:'Alpha Centauri B', ra:14.6601, dec:-60.838, d:4.365, mag:1.33, spec:'K',
    desc:'A slightly cooler, smaller orange companion to Alpha Centauri A, separated by roughly the Sun-Uranus distance.' },
  { id:'barnard', con:'Oph', rSun:0.196,   name:"Barnard's Star", ra:17.9633, dec:4.693, d:5.963, mag:9.53, spec:'M', note:'Fastest proper motion',
    desc:'Crosses the sky faster than any other star — a full Moon\'s width every 180 years. A red dwarf, and one of the oldest stars near us.' },
  { id:'wolf359', con:'Leo', rSun:0.16,   name:'Wolf 359', ra:10.9416, dec:7.014, d:7.856, mag:13.44, spec:'M',
    desc:'A faint red dwarf and a flare star, brightening suddenly and unpredictably.' },
  { id:'lalande', con:'UMa', rSun:0.393,   name:'Lalande 21185', ra:11.0553, dec:35.970, d:8.307, mag:7.52, spec:'M',
    desc:'The brightest red dwarf in the northern sky, with at least two known planets.' },
  { id:'siriusA', con:'CMa', rSun:1.71,   name:'Sirius A', ra:6.7525, dec:-16.716, d:8.601, mag:-1.46, spec:'A', note:'Brightest night star',
    desc:'The brightest star in Earth\'s night sky — bright partly because it is genuinely luminous and partly because it is close.' },
  { id:'siriusB', con:'CMa', rSun:0.0084,   name:'Sirius B', ra:6.7526, dec:-16.717, d:8.601, mag:8.44, spec:'D',
    desc:'A white dwarf the size of Earth but with the mass of the Sun. A teaspoon of it would weigh about five tonnes.' },
  { id:'luyten726', con:'Cet', rSun:0.14, name:'Luyten 726-8', ra:1.6500, dec:-17.950, d:8.73, mag:12.5, spec:'M',
    desc:'A pair of red dwarfs, one of which (UV Ceti) is the archetype of the flare star.' },
  { id:'ross154', con:'Sgr', rSun:0.24,   name:'Ross 154', ra:18.8300, dec:-23.836, d:9.70, mag:10.44, spec:'M', desc:'A young, active red dwarf in Sagittarius.' },
  { id:'ross248', con:'And', rSun:0.16,   name:'Ross 248', ra:23.6983, dec:44.177, d:10.30, mag:12.29, spec:'M',
    desc:'In about 36,000 years this star will briefly become the closest to the Sun.' },
  { id:'epseri', con:'Eri', rSun:0.74,    name:'Epsilon Eridani', ra:3.5483, dec:-9.458, d:10.47, mag:3.73, spec:'K', note:'Young, with a debris disc',
    desc:'A young orange star ringed by dusty debris belts and at least one giant planet — a solar system still under construction.' },
  { id:'lac9352', con:'PsA', rSun:0.29,   name:'Lacaille 9352', ra:23.0983, dec:-35.853, d:10.72, mag:7.34, spec:'M', desc:'A nearby red dwarf with two known super-Earths.' },
  { id:'ross128', con:'Vir', rSun:0.197,   name:'Ross 128', ra:11.7950, dec:0.805, d:11.01, mag:11.13, spec:'M', desc:'A quiet red dwarf with a temperate Earth-sized planet.' },
  { id:'61cygni', con:'Cyg', rSun:0.665,   name:'61 Cygni', ra:21.1150, dec:38.750, d:11.40, mag:5.21, spec:'K',
    desc:'The first star ever to have its distance measured, by Bessel in 1838 — the moment the scale of the galaxy became real.' },
  { id:'procyon', con:'CMi', rSun:2.05,   name:'Procyon', ra:7.6550, dec:5.225, d:11.46, mag:0.34, spec:'F',
    desc:'Eighth-brightest star in the night sky, with a white dwarf companion. Forms the Winter Triangle with Sirius and Betelgeuse.' },
  { id:'tauceti', con:'Cet', rSun:0.79,   name:'Tau Ceti', ra:1.7350, dec:-15.937, d:11.91, mag:3.50, spec:'G', note:'Sun-like',
    desc:'A stable, Sun-like star long favoured in the search for other Earths, surrounded by a wide disc of debris.' },
  { id:'altair', con:'Aql', rSun:1.63,    name:'Altair', ra:19.8464, dec:8.868, d:16.73, mag:0.76, spec:'A',
    desc:'Spins so fast — once every nine hours — that it is visibly flattened at the poles.' },
  { id:'vega', con:'Lyr', rSun:2.36,      name:'Vega', ra:18.6156, dec:38.784, d:25.04, mag:0.03, spec:'A', note:'Former pole star',
    desc:'The zero point of the magnitude scale for decades, and the North Star around 12,000 BC. It will be again in another 12,000 years.' },
  { id:'fomalhaut', con:'PsA', rSun:1.84, name:'Fomalhaut', ra:22.9608, dec:-29.622, d:25.13, mag:1.16, spec:'A',
    desc:'Encircled by a sharp-edged ring of dust and ice — a debris belt far larger than our Kuiper Belt.' },
  { id:'pollux', con:'Gem', rSun:8.8,    name:'Pollux', ra:7.7553, dec:28.026, d:33.78, mag:1.14, spec:'K',
    desc:'The nearest giant star to the Sun, orbited by a planet twice Jupiter\'s mass.' },
  { id:'arcturus', con:'Boo', rSun:25.4,  name:'Arcturus', ra:14.2611, dec:19.182, d:36.71, mag:-0.05, spec:'K',
    desc:'An ageing orange giant racing through the galaxy at right angles to the disc — likely a visitor from an absorbed dwarf galaxy.' },
  { id:'capella', con:'Aur', rSun:11.98,   name:'Capella', ra:5.2781, dec:45.998, d:42.92, mag:0.08, spec:'G',
    desc:'Looks like one star, is actually four — two yellow giants circling each other, plus a distant pair of red dwarfs.' },
  { id:'castor', con:'Gem', rSun:2.4,    name:'Castor', ra:7.5767, dec:31.888, d:51.0, mag:1.58, spec:'A', desc:'A six-star system: three binaries bound together.' },
  { id:'aldebaran', con:'Tau', rSun:45.1, name:'Aldebaran', ra:4.5987, dec:16.509, d:65.3, mag:0.86, spec:'K',
    desc:'The red eye of Taurus. Pioneer 10 is drifting toward it and will arrive in about two million years.' },
  { id:'regulus', con:'Leo', rSun:4.35,   name:'Regulus', ra:10.1394, dec:11.967, d:79.3, mag:1.40, spec:'B',
    desc:'Spins near its break-up speed, at 320 km/s, making it markedly egg-shaped.' },
  { id:'achernar', con:'Eri', rSun:7.3,  name:'Achernar', ra:1.6285, dec:-57.237, d:139.0, mag:0.46, spec:'B', desc:'The flattest known star — its equatorial diameter is over 50% larger than its polar one.' },
  { id:'spica', con:'Vir', rSun:7.4,     name:'Spica', ra:13.4199, dec:-11.161, d:250.0, mag:0.97, spec:'B',
    desc:'Two enormous blue stars orbiting so closely that both are pulled into egg shapes; they circle each other in four days.' },
  { id:'bellatrix', con:'Ori', rSun:5.75, name:'Bellatrix', ra:5.4185, dec:6.350, d:250.0, mag:1.64, spec:'B', desc:'The blue-white shoulder of Orion.' },
  { id:'canopus', con:'Car', rSun:71,   name:'Canopus', ra:6.3992, dec:-52.696, d:310.0, mag:-0.74, spec:'F',
    desc:'Second-brightest star in the night sky and a favourite navigation reference for spacecraft.' },
  { id:'polaris', con:'UMi', rSun:46,   name:'Polaris', ra:2.5303, dec:89.264, d:433.0, mag:1.98, spec:'F', note:'The North Star',
    desc:'Sits almost exactly above Earth\'s north pole, so it barely moves as the sky turns. It is a Cepheid variable, pulsing every four days.' },
  { id:'antares', con:'Sco', rSun:680,   name:'Antares', ra:16.4901, dec:-26.432, d:550.0, mag:1.09, spec:'M',
    desc:'A red supergiant so large that if placed at the Sun it would swallow Mars\'s orbit. It will end as a supernova.' },
  { id:'betelgeuse', con:'Ori', rSun:764,name:'Betelgeuse', ra:5.9195, dec:7.407, d:548.0, mag:0.50, spec:'M', note:'Future supernova',
    desc:'A red supergiant nearing the end of its life. It dimmed dramatically in 2019-20 — not a collapse, but a vast cloud of its own dust.' },
  { id:'mintaka', con:'Ori', rSun:16.5,   name:'Mintaka', ra:5.5334, dec:-0.299, d:1200.0, mag:2.23, spec:'O', desc:"The westernmost star of Orion's Belt." },
  { id:'alnitak', con:'Ori', rSun:20,   name:'Alnitak', ra:5.6793, dec:-1.943, d:1260.0, mag:1.77, spec:'O', desc:"The easternmost star of Orion's Belt, beside the Flame Nebula." },
  { id:'rigel', con:'Ori', rSun:78.9,     name:'Rigel', ra:5.2423, dec:-8.202, d:863.0, mag:0.13, spec:'B',
    desc:'A blue supergiant shining with about 120,000 times the Sun\'s luminosity — the brightest star in Orion.' },
  { id:'alnilam', con:'Ori', rSun:24,   name:'Alnilam', ra:5.6036, dec:-1.202, d:2000.0, mag:1.69, spec:'B', desc:"The central star of Orion's Belt, and one of the most luminous stars known." },
  { id:'deneb', con:'Cyg', rSun:203,     name:'Deneb', ra:20.6905, dec:45.280, d:2615.0, mag:1.25, spec:'A',
    desc:'One of the most distant stars visible to the naked eye. To look this bright from 2,600 light years away it must be extraordinarily luminous.' },
  /* ---- Exoplanet host stars ---- */
  { id:'trappist1', rSun:0.1192, con:'Aqr', name:'TRAPPIST-1', ra:23.1064, dec:-5.041, d:40.66, mag:18.80, spec:'M', note:'Seven-planet system',
    desc:'An ultra-cool red dwarf barely larger than Jupiter, circled by seven rocky planets — the largest haul of Earth-sized worlds around any one star.' },
  { id:'51peg', rSun:1.19, con:'Peg', name:'51 Pegasi', ra:22.9578, dec:20.768, d:50.45, mag:5.49, spec:'G', note:'First exoplanet host',
    desc:'A Sun-like star that in 1995 became the first ordinary star found with a planet, a discovery that won the Nobel Prize in Physics.' },
  { id:'hd209458', rSun:1.19, con:'Peg', name:'HD 209458', ra:22.0530, dec:18.884, d:159, mag:7.65, spec:'G',
    desc:'The first star seen to dim as its planet crossed in front of it, which turned exoplanets from inferences into measurable worlds.' },
  { id:'hd189733', rSun:0.75, con:'Vul', name:'HD 189733', ra:20.0072, dec:22.711, d:64.5, mag:7.67, spec:'K',
    desc:'An orange dwarf whose famous blue planet is one of the best-studied atmospheres beyond the solar system.' },
  { id:'55cnc', rSun:0.943, con:'Cnc', name:'55 Cancri', ra:8.8526, dec:28.331, d:41, mag:5.95, spec:'G',
    desc:'A naked-eye star, just, with five known planets — including a scorched super-Earth.' },
  { id:'kepler186', rSun:0.523, con:'Cyg', name:'Kepler-186', ra:19.9103, dec:43.954, d:579, mag:14.60, spec:'M',
    desc:'A red dwarf with five planets, the outermost the first Earth-sized world confirmed in a habitable zone.' },
  { id:'kepler452', rSun:1.11, con:'Cyg', name:'Kepler-452', ra:19.7339, dec:44.278, d:1800, mag:13.40, spec:'G',
    desc:'A star much like the Sun but 1.5 billion years older — a preview of our own future.' },
  { id:'kepler16', rSun:0.6489, sizeWhat:'the larger of its two stars', con:'Cyg', name:'Kepler-16', ra:19.2705, dec:51.758, d:245, mag:11.70, spec:'K',
    desc:'Two stars orbiting each other, with a planet circling both — a real Tatooine.' },
  { id:'k218', rSun:0.411, con:'Leo', name:'K2-18', ra:11.5031, dec:7.584, d:124, mag:13.50, spec:'M',
    desc:'A red dwarf whose sub-Neptune planet showed water vapour, and later hints of carbon chemistry.' },
  { id:'toi700', rSun:0.4104, con:'Dor', name:'TOI-700', ra:6.4733, dec:-65.579, d:101.4, mag:13.10, spec:'M',
    desc:'A quiet red dwarf with multiple planets, two of them Earth-sized and temperate.' },
  { id:'lhs1140', rSun:0.2159, con:'Cet', name:'LHS 1140', ra:0.7486, dec:-15.276, d:48.9, mag:14.20, spec:'M',
    desc:'A nearby red dwarf whose dense super-Earth is a leading target in the search for an atmosphere.' },
  { id:'wasp12', rSun:1.69, con:'Aur', name:'WASP-12', ra:6.5083, dec:29.673, d:1410, mag:11.60, spec:'G',
    desc:'A star slowly eating its own planet, pulling it into an egg shape and swallowing its atmosphere.' },
  { id:'betapic', rSun:1.54, sizeNote:'computed from its measured angular diameter and its distance', con:'Pic', name:'Beta Pictoris', ra:5.7880, dec:-51.067, d:63.4, mag:3.86, spec:'A', note:'Young debris disc',
    desc:'Only 23 million years old and encircled by a vast disc of dust and gas — a planetary system caught in the act of forming.' },
  { id:'hr8799', rSun:1.44, con:'Peg', name:'HR 8799', ra:23.1262, dec:21.134, d:133, mag:5.96, spec:'A', note:'Directly imaged planets',
    desc:'The first star whose planets were photographed directly rather than inferred — four giants, all visibly orbiting.' },
  /* Gliese 1245: Gaia DR4 nearest-stars paper (Kervella et al. 2026, arXiv:2612.03619): hierarchical triple, A and C a 17-year pair (Table 3:
     16.875 ± 0.025 yr; the authors' Fig. 11 and Zenodo table: 17.052 ± 0.037 yr), B round the pair in ≈342 yr (period from the literature);
     system parallax 214.702 ± 0.008 mas → 15.19 ly; dynamical masses A 0.1190 ± 0.0021, C 0.0812 ± 0.0021 Suns; B photometric 0.113 (Gaia
     archive gaiadr4.nearest_stars_dynamics, after Mann et al. 2015). Position: barycentre (authors' Zenodo table). mag: V of A with the
     unresolved C, 13.41 ± 0.03 (Weis 1996, as listed by Benedict et al. 2016, AJ 152, 141, Tables 2 and 10; Harrington & Dahn 1980 and
     CNS3 also give 13.41). B (V 14.01) is left out, as 61 Cyg B is for 61 Cygni. A alone ≈ 13.46 and C ≈ 16.75 (RECONS; from 13.41 and
     the HST ΔV of 3.29, Henry et al. 1999). Not SIMBAD's 13.13 for G 208-44: that is UCAC4's copy of an APASS value (quality D) on an
     image UCAC4 flags as blended, so it mixes in light from B. rSun: A's radius in the same Gaia table (from its absolute G magnitude via the Pecaut & Mamajek 2013 tables, ±3%).
     A = V1581 Cyg (flare star, AAVSO VSX). The paper's Tables 2-3 and the Zenodo table label the stars by position: their A is
     GJ 1245 B and their B is GJ 1245 A (Fig. 11's panel titles say so); the masses above use the real names. Wikipedia's article had
     the two swapped in December 2026, so don't 'correct' this to match it. */
  { id:'gj1245', con:'Cyg', rSun:0.164, sizeNote:'estimated for star A from its brightness and distance (the nearest-stars table in Gaia\'s fourth data release)', name:'Gliese 1245', ra:19.89871, dec:44.4123, d:15.19, mag:13.41, spec:'M', note:'Triple red dwarf',
    aliases:['GJ 1245', 'Gl 1245', 'GJ 1245 A', 'GJ 1245 B', 'GJ 1245 C', 'G 208-44', 'G 208-45', 'V1581 Cygni', 'V1581 Cyg', 'LHS 3494', 'LHS 3495'],
    desc:'Three small red dwarfs about 15 light years away in Cygnus. Two of them, A and C, circle each other every 17 years, and the third, B, goes round the pair over a few centuries. From the pair\'s orbit, Gaia\'s fourth data release (2026) weighs A at 0.119 Suns and C at 0.081 Suns; C is close to the smallest mass a star can have and still shine by fusing hydrogen. A is also a flare star, V1581 Cygni.',
    stats:{ 'Stars':'Three red dwarfs: A, B and C', 'Masses':'A 0.119 and C 0.081 Suns, from their orbit in Gaia\'s fourth data release', 'Star B':'≈0.11 Suns, from its brightness',
            'Inner orbit':'A and C, about 17 years', 'Distance':'15.19 light years (worked out from its parallax in Gaia\'s fourth data release)' } },
  /* PDS 70: Ségransan et al. 2026 (Gaia DR4, arXiv:2612.06171, accepted A&A) and ESA's DR4 exoplanet story: K7 weak-line T Tauri star, 5.4 ± 1.0 Myr,
     113.2 pc (→ 369 ly; ESA 370). mag: V from SIMBAD (CD-40 8434). rSun: Gaia DR3 FLAME estimate 1.16 (GSP-Phot 1.21).
     Age, disputed: 5.4 ± 1.0 Myr is Müller et al. 2018's MIST isochrone fit (A&A 617, L2), used by Ségransan et al. and ESA ('only 5 million
     years old'); also 5.8 ± 0.3 (Donati et al. 2024, MNRAS 535, 3363), 8 (Pecaut & Mamajek 2016) and 8 ± 1 (Wang et al. 2021, AJ 161, 148;
     the NASA archive's default). Its group is older: Upper Centaurus-Lupus 16 ± 2 Myr (Pecaut & Mamajek 2016); Sco-Cen component T, 15 ± 3
     Myr from motions (Žerjal et al. 2023, MNRAS 519, 3992); the nu Cen cluster 15.7 Myr with PARSEC models, 9.5-14.6 with BHAC15
     (Ratzenböck et al. 2023); ≈12-16 Myr from motions (Arunima, Ireland & Krumholz 2026, arXiv:2610.25987, a preprint submitted to MNRAS).
     Wahhaj et al. 2024 (A&A 687, A257) argue the young age fits the group's spread of ages. PDS 70 d: 'A third, inner point-like source at
     ∼13 au, the candidate PDS 70 d, remains debated as a protoplanet or a disk feature' (Ségransan et al. 2026). */
  { id:'pds70', con:'Cen', rSun:1.16, sizeNote:'a Gaia estimate from its brightness, colour and distance', name:'PDS 70', ra:14.13615, dec:-41.3979, d:369, mag:12.18, spec:'K', note:'Planets still forming',
    aliases:['V1032 Cen', 'CD-40 8434'],
    desc:'A young orange star, still surrounded by the disc of gas and dust its planets are forming from. Its age is disputed: models of the star give about 5 to 8 million years, but the group of young stars it belongs to points to about 15 million. Two young giant planets, PDS 70 b and c, have been photographed directly in a gap in that disc; in 2026 Gaia found another, PDS 70 e, much closer in, from the star\'s wobble. A spot seen in images about 13 AU from the star, called PDS 70 d, may be another forming planet or just a feature of the disc; astronomers still debate it.' },
  /* HD 224810 = Gaia-14 (host of Gaia-14 b): Ségransan et al. 2026 (arXiv:2612.06171): solar-type primary 0.987 Suns with an M dwarf of
     0.335 Suns, P = 34.5442 d; parallax 11.140 mas → 89.8 pc → 293 ly (no zero-point correction). mag, spectral type: SIMBAD (V 8.97, G3/5V).
     rSun: Gaia DR3 FLAME estimate 1.34 (GSP-Phot 1.35). */
  { id:'hd224810', con:'Cet', rSun:1.34, sizeNote:'a Gaia estimate from its brightness, colour and distance', name:'HD 224810', ra:0.01466, dec:-12.8290, d:293, mag:8.97, spec:'G', note:'Sun-like star with a red-dwarf partner',
    aliases:['Gaia-14', 'HIP 72'],
    desc:'A Sun-like star with a small red dwarf going round it every 34.5 days. In 2026 Gaia found something much heavier than Jupiter circling both of them: Gaia-14 b.',
    stats:{ 'Distance':'≈293 light years (worked out from its parallax in Gaia\'s fourth data release)' } }
];

/* ---------------- Exotic objects ---------------- */
const EXOTIC = [
  { id:'sgrA', name:'Sagittarius A*', type:'Supermassive black hole', kind:'blackhole', aliases:['Sgr A*', 'Sgr A', 'galactic centre', 'galactic center'],
    ra:17.7611, dec:-29.0078, d: 26996, color:'#ffb45e',
    massSuns: 4.297e6, shadowKm: 2.4e7,
    desc:'The black hole at the centre of the Milky Way, 4.3 million times the mass of the Sun. Everything in the galaxy — including us — orbits it. The Event Horizon Telescope photographed its shadow in 2022.',
    stats:{ 'Mass':'4.3 million Suns', 'Distance':'27,000 light years', 'Event horizon':'≈ 25 million km across', 'Orbital period of the Sun':'≈ 215 million years', 'First imaged':'12 May 2022' } },
  /* M87*: EHT 2019 (ApJL 875, L1): mass (6.5 ± 0.7) × 10^9 Suns, ring 42 ± 3 microarcseconds, distance 16.8 Mpc; horizon diameter from the mass, 2 × 2.953 km per solar mass */
  { id:'m87star', name:'M87*', type:'Supermassive black hole', kind:'blackhole', aliases:['M87 black hole', 'M 87*', 'Powehi', 'Pōwehi', 'Virgo A black hole'], links:['m87'],
    ra:12.5137, dec:12.391, d: 53500000, color:'#ffb45e',
    massSuns: 6.5e9,
    desc:'The black hole at the heart of the giant galaxy M87, and the first ever photographed: on 10 April 2019 the Event Horizon Telescope showed a ring of hot gas around a dark shadow about 42 millionths of an arcsecond across. Six and a half billion Suns of mass sit inside, driving a jet that reaches thousands of light years out of the galaxy. Hawaiian scholars named it Pōwehi, "the adorned fathomless dark creation".',
    stats:{ 'Mass':'≈ 6.5 billion Suns', 'Distance':'53.5 million light years', 'Event horizon':'≈ 38 billion km across (≈ 260 AU)', 'Shadow in the image':'42 microarcseconds', 'First imaged':'10 April 2019 (data from April 2017)' } },
  /* more black holes in other galaxies and middleweights (2026-10-29); agn:true marks an active nucleus */
/* Omega Centauri IMBH candidate: Häberle et al. 2024, Nature 631, 285 (arXiv:2405.06015): 7 fast stars within 3" (0.08 pc) of the AvdM10 centre; "firm lower limit of the black hole mass of ~8,200 Msun" from velocities alone; 21,100 Msun (99%) when accelerations are modelled; N-body models with 39,000 and 47,000 Msun are "most consistent" (fast-star fraction best matched by 39,000, overall velocity distribution by 47,000); no IMBH, a stellar-BH cluster, or > 50,000 "strongly ruled out". massSuns = 39,000, one of those two published model masses. Counter-claim: Bañares-Hernández et al. 2025, A&A 693, A104 (arXiv:2408.00939), stellar kinematics + pulsar accelerations: extended central mass ~2–3 × 10^5 Msun favoured over an IMBH, 3σ upper limit 6 × 10^3 Msun. Centre: Anderson & van der Marel 2010 (arXiv:0905.0627) 13:26:47.24 −47:28:46.45 (Häberle's preferred IMBH position is 0.77" NE of it). Distance 5.43 kpc (Baumgardt & Vasiliev 2021, adopted by Häberle) → 17,710 ly. NOTE: the app's omegacen entry still has d:15800; it should be updated to 17,700 so the two coincide. */
  { id:'omegacenbh', name:'Omega Centauri black hole', type:'Intermediate-mass black hole (candidate)', kind:'blackhole', imbh:true, aliases:['ω Cen IMBH','Omega Cen IMBH','Omega Centauri IMBH','NGC 5139 black hole'], links:['omegacen'],
    ra:13.44646, dec:-47.4796, d: 17700, color:'#ffb45e', massSuns: 3.9e4,
    massNote:'the lighter of the two best-fitting models, 39,000 and 47,000; the fast stars alone require at least 8,200, and a 2025 study puts any black hole there below 6,000',
    desc:'A possible middleweight black hole at the heart of Omega Centauri, the most massive globular cluster of the Milky Way. In 2024 a team using twenty years of Hubble images found seven stars near the centre moving faster than the cluster\'s gravity alone could hold, so something of at least 8,200 Suns must be keeping them there; their computer models fit best with about 39,000 to 47,000 Suns. It is still disputed: a 2025 study that adds the motions of pulsars in the cluster prefers a spread-out swarm of dead stars, and allows a black hole of no more than about 6,000 Suns.',
    stats:{ 'Mass':'≥ 8,200 Suns; models ≈ 39,000–47,000', 'Distance':'≈17,700 light years',
            'Evidence':'7 fast-moving stars (Hubble)', 'Status':'Candidate, disputed', 'Reported':'2024' } },
  /* HLX-1: Farrell et al. 2009, Nature 460, 73 (discovery in XMM-Newton data; > 500 Msun). Association with ESO 243-49 and 95 Mpc: Wiersema et al. 2010, ApJL 721, L102 (arXiv:1008.4125); peak 0.2–10 keV luminosity 1.2 × 10^42 erg/s. Mass ~2 × 10^4 Msun: Godet et al. 2012, ApJ 752, 34 (arXiv:1204.3461), disc fits assuming a non-spinning hole seen face-on. Other estimates: 9 × 10^3 – 9 × 10^4 (Webb et al. 2012, Science 337, 554, radio flares); 6,300 – 191,700 over all spins and tilts (Straub et al. 2014, A&A 569, A116). Minor-merger origin proposed by Farrell et al. 2012, ApJL 747, L13 (arXiv:1110.6510). Distance 95 Mpc → 310 million ly (computed). Position: SIMBAD [FWB2009] HLX-1, checked. */
  { id:'hlx1', name:'HLX-1', type:'Intermediate-mass black hole (candidate)', kind:'blackhole', imbh:true, aliases:['ESO 243-49 HLX-1','2XMM J011028.1-460421','Hyper-Luminous X-ray source 1'],
    ra:1.17453, dec:-46.0729, d: 310000000, color:'#ffb45e', massSuns: 2.0e4,
    massNote:'one model\'s estimate; others run from about 6,000 to 190,000',
    desc:'An extremely bright X-ray source on the outskirts of the galaxy ESO 243-49, picked out in 2009 from XMM-Newton data. At its peak it gives off about 400 times more X-rays than a black hole of 20 Suns should be able to, so it is one of the best candidates for a middleweight black hole. In its first years of monitoring it flared up roughly once a year. It may have arrived with a small galaxy that ESO 243-49 swallowed.',
    stats:{ 'Mass':'≈ 20,000 Suns (estimates 6,000–190,000)', 'Distance':'≈310 million light years',
            'Host':'Edge of galaxy ESO 243-49', 'Found':'2009 (XMM-Newton)', 'Status':'Candidate' } },
  /* NGC 4395 nucleus: 9,100 +1,500/−1,600 Msun ("about 10,000") from an 83 ± 14 min Hα reverberation lag: Woo et al. 2019, Nature Astronomy 3, 755 (arXiv:1905.00145); 4 (+8/−3) × 10^5 (3σ) from H2 gas dynamics: den Brok et al. 2015, ApJ 809, 101 (arXiv:1507.04358); (3.6 ± 1.1) × 10^5 from C IV reverberation: Peterson et al. 2005, ApJ 632, 799. Woo et al. quote the literature range 10^4 – 5 × 10^5. Distance 4.4 Mpc adopted by den Brok et al. 2015 (between Cepheid 4.0/4.3 and TRGB 4.6/4.76 Mpc) → 14.35 million ly (computed). Position: SIMBAD, checked. */
  { id:'ngc4395bh', name:'NGC 4395 black hole', type:'Intermediate-mass black hole (candidate), dwarf Seyfert nucleus', kind:'blackhole', imbh:true, aliases:['NGC 4395 nucleus','NGC 4395 AGN'],
    ra:12.43024, dec:33.5469, d: 14400000, color:'#ffb45e', massSuns: 9.1e3,
    massNote:'from the timing of light echoes; gas motions and an earlier echo study give about 40 times more',
    desc:'A small, actively feeding black hole at the centre of NGC 4395, a faint dwarf spiral with no central bulge. Its light flickers so quickly that the echo from surrounding gas arrives only about 83 minutes later, which points to about 10,000 Suns. Other methods, from the motions of gas and earlier echo timing, give about 40 times more, so its true weight is still argued over.',
    stats:{ 'Mass':'≈ 9,100 Suns; other methods ≈ 400,000', 'Distance':'≈14 million light years',
            'Host':'Dwarf spiral NGC 4395', 'Light echo':'≈83 minutes (2019)' } },
/* ---- Supermassive black holes in nearby galaxies: quiet ones ---- */
  /* M31*: Bender et al. 2005, ApJ 631, 280: 1.4 (1-sigma 1.1–2.3) × 10^8 Suns from the P3 disc; P3 = A-type stars, ~200 Myr, peak velocity dispersion 1183 ± 201 km/s (the "up to 1000 km/s" in that abstract refers to RED stars near P2, not P3); distance = the app's M31 entry */
  { id:'m31star', name:'M31*', type:'Supermassive black hole', kind:'blackhole', aliases:['M31 black hole', 'M 31*', 'Andromeda black hole', 'Andromeda\'s black hole'], links:['m31'],
    ra:0.71232, dec:41.2691, d: 2537000, color:'#ffb45e', massSuns: 1.4e8, agn:false,
    desc:'The black hole at the centre of the Andromeda Galaxy, about 140 million Suns, some 30 times the mass of the Milky Way\'s. Andromeda\'s core looks double because an off-centre disc of old stars circles the black hole. Hubble also found a tiny cluster of young blue stars, about 200 million years old, orbiting so close and so fast that it gives the black hole\'s mass. Today the black hole is very quiet and feeds only faintly.',
    stats:{ 'Mass':'≈ 140 million Suns (110–230 million)', 'Method':'Orbits of the blue star cluster P3 (Hubble)', 'Distance':'2.5 million light years', 'Host':'Andromeda Galaxy (M31)' } },
  /* M32: van den Bosch & de Zeeuw 2010, MNRAS 401, 1770: (2.4 ± 1.0) × 10^6 at 0.79 Mpc (Kormendy & Ho 2013: 2.45 (1.43–3.46) × 10^6 at 0.805 Mpc); first dynamical BH case: Tonry 1984, 1987 (5.8 and 7.5 × 10^6), Dressler & Richstone 1988 (9.3 × 10^6), per KH13 §2 and Table 2; distance = the app's M32 entry */
  { id:'m32bh', name:'M32 black hole', type:'Supermassive black hole', kind:'blackhole', aliases:['M 32 black hole', 'M32*'], links:['m32', 'm31'],
    ra:0.71163, dec:40.8654, d: 2490000, color:'#ffb45e', massSuns: 2.4e6, agn:false,
    desc:'M32 is a small, dense elliptical galaxy orbiting Andromeda, and its centre holds a black hole of about 2.4 million Suns, a little over half the mass of the Milky Way\'s. It is where the first case for a black hole from the motions of stars was made, in the 1980s, though those early estimates came out two to four times too high. It shows almost no activity.',
    stats:{ 'Mass':'≈ 2.4 million Suns (± 1.0 million)', 'Method':'Star motions (orbit models)', 'Distance':'≈ 2.5 million light years', 'Host':'M32, a satellite of Andromeda' } },
  /* Sombrero: Jardel et al. 2011, ApJ 739, 21: (6.6 ± 0.4) × 10^8 (KH13: 6.65 (6.24–7.05) × 10^8 at 9.87 Mpc); discovery Kormendy 1988b; HST confirmation Kormendy et al. 1996a (~1.1 × 10^9, "not very accurate", KH13); faint nucleus: Pellegrini et al. 2003 (Chandra/XMM, L(2–10 keV) ≈ 1.5 × 10^40 erg/s), Hada et al. 2013 (VLBA radio core and jet); distance = the app's M104 entry (TRGB 9.55 Mpc = 31.1 Mly, McQuinn et al. 2016, AJ 152, 144) */
  { id:'m104bh', name:'Sombrero black hole', type:'Supermassive black hole', kind:'blackhole', aliases:['Sombrero Galaxy black hole', 'M104 black hole', 'M 104 black hole', 'NGC 4594 black hole'], links:['m104'],
    ra:12.66651, dec:-11.6231, d: 29500000, color:'#ffb45e', massSuns: 6.6e8, agn:false,
    desc:'The Sombrero Galaxy\'s central black hole weighs about 660 million Suns, roughly 150 times the Milky Way\'s. It was one of the first giant black holes found from the motions of stars, in 1988, and Hubble later confirmed it. Its nucleus glows faintly in radio and X-rays, a sign of slow, weak feeding.',
    stats:{ 'Mass':'≈ 660 million Suns (older models up to ≈ 1.1 billion)', 'Method':'Star motions (orbit models)', 'Distance':'≈ 29–31 million light years', 'Host':'Sombrero Galaxy (M104)' } },
  /* NGC 3115: Emsellem, Dejonghe & Bacon 1999, as adopted by Kormendy & Ho 2013: 8.97 (6.20–9.54) × 10^8 at 9.54 Mpc; other published values 5 × 10^8 to 2 × 10^9 (KH13 notes); Chandra Bondi flow: Wong et al. 2011, ApJL 736, L23 (Bondi radius 4–5", implied ~2 × 10^9, temperature rising inward; the authors' own "first" claim) */
  { id:'ngc3115bh', name:'NGC 3115 black hole', type:'Supermassive black hole', kind:'blackhole', aliases:['NGC 3115', 'Caldwell 53'],
    ra:10.08722, dec:-7.7186, d: 31100000, color:'#ffb45e', massSuns: 9.0e8, agn:false,
    desc:'An edge-on, lens-shaped galaxy in Sextans holding a black hole of nearly a billion Suns, one of the nearest that heavy. In 2011 the Chandra X-ray telescope traced hot gas growing hotter towards the centre, inside the zone where the black hole\'s gravity takes control; the team reported it as the first time gas had been followed that far in around a supermassive black hole. Yet the nucleus barely shines, so very little of that gas seems to reach the black hole.',
    stats:{ 'Mass':'≈ 0.9 billion Suns (published 0.5–2 billion)', 'Method':'Star motions; X-ray gas points to the high end', 'Distance':'≈ 31 million light years', 'Galaxy':'Edge-on lenticular (S0)' } },
  /* NGC 4889: McConnell et al. 2011, Nature 480, 215 (68% range 0.6–3.7 × 10^10, midpoint 2.1 × 10^10 adopted) and 2012, ApJ 756, 179 (2.1 ± 1.6 × 10^10, 103.2 Mpc comoving); quasar-remnant suggestion: same Nature paper; distance = the app's Coma Cluster entry */
  { id:'ngc4889bh', name:'NGC 4889 black hole', type:'Supermassive black hole', kind:'blackhole', aliases:['NGC 4889', 'Caldwell 35'], links:['comacluster'],
    ra:13.00226, dec:27.9769, d: 321000000, color:'#ffb45e', massSuns: 2.1e10, agn:false,
    desc:'The brightest galaxy in the Coma Cluster has one of the heaviest black holes measured nearby, about 21 billion Suns. Its mass came from the speeds of stars near the centre, published in 2011, but the uncertainty is large: anywhere from about 6 to 37 billion Suns. It is quiet now; its discoverers suggested that black holes this big are the dormant remains of the brilliant quasars of the early universe.',
    stats:{ 'Mass':'≈ 21 billion Suns (≈ 6–37 billion)', 'Method':'Star motions (orbit models)', 'Distance':'≈ 320–340 million light years', 'Redshift':'z = 0.0215' } },
  /* Holm 15A: Mehrgan et al. 2019, ApJ 887, 195: (4.0 ± 0.80) × 10^10, "the most massive black hole with a direct dynamical detection in the local universe"; z = 0.055; cusp radius 3.7" = 4.11 kpc ≈ 13,400 ly; merger of two cored galaxies favoured; no larger stellar-dynamical mass found as of October 2026. Lensing comparisons: Abell 1201 BCG 3.27 ± 2.12 × 10^10 (Nightingale et al. 2023, MNRAS 521, 3298, z = 0.169); Cosmic Horseshoe 3.6 × 10^10 (Melo-Carneiro et al. 2025, MNRAS 541, 2853, z = 0.44). Distance computed: comoving distance at z = 0.055 with the app's Planck 2018 cosmology (241.4 Mpc) */
  { id:'holm15abh', name:'Holm 15A black hole', type:'Supermassive black hole', kind:'blackhole', aliases:['Holm 15A', 'Holm 15A*', 'Holmberg 15A', 'Abell 85 BCG'],
    ra:0.69735, dec:-9.3031, d: 787000000, color:'#ffb45e', massSuns: 4.0e10, agn:false,
    desc:'The central galaxy of the cluster Abell 85 holds a black hole of about 40 billion Suns, the heaviest yet weighed directly from the motions of stars in the nearby universe. The galaxy\'s core is unusually faint and spread out, about 13,000 light years in radius; the favoured explanation is that pairs of merging black holes flung the central stars away. A few black holes much farther off, weighed with the help of gravitational lensing, come out similar.',
    stats:{ 'Mass':'≈ 40 billion Suns (± 8 billion)', 'Method':'Star motions (orbit models)', 'Distance':'≈ 790 million light years (computed from the redshift)', 'Redshift':'z = 0.055', 'Core radius':'≈ 13,000 light years' } },
  /* NGC 1277: van den Bosch et al. 2012, Nature 491, 729: 1.7 × 10^10, 14% of the galaxy's stellar mass; Walsh et al. 2016, ApJ 817, 2: (4.9 ± 1.6) × 10^9 (1 sigma) at 71 Mpc, "an order of magnitude larger than expectations from the M–L relation"; Graham et al. 2016, ApJ 819, 43: 1.2 × 10^9, "probable upper limit"; relic: Trujillo et al. 2014, ApJL 780, L20; distance = the app's Perseus Cluster entry */
  { id:'ngc1277bh', name:'NGC 1277 black hole', type:'Supermassive black hole', kind:'blackhole', aliases:['NGC 1277'], links:['perseuscluster', 'ngc1275'],
    ra:3.33097, dec:41.5736, d: 240000000, color:'#ffb45e', massSuns: 4.9e9, agn:false,
    desc:'A small, dense galaxy in the Perseus Cluster that has barely changed in about 10 billion years, a relic of the early universe. In 2012 its black hole was claimed to weigh 17 billion Suns, about 14 per cent of the mass of all its stars. Sharper observations in 2016 brought that down to about 5 billion, still about ten times more than expected for a galaxy this bright, while another study argued for at most 1.2 billion. How oversized it really is remains disputed.',
    stats:{ 'Mass':'≈ 5 billion Suns (published 1.2–17 billion)', 'Method':'Star motions (adaptive optics)', 'Distance':'≈ 230–250 million light years', 'Redshift':'z = 0.0167' } },
  /* M60-UCD1: Seth et al. 2014, Nature 513, 398: 2.1 (+1.4 −0.7, 1 sigma) × 10^7, 15% of the object's total mass, stellar mass 1.2 × 10^8, r_e = 24 pc, 6.6 kpc from M60, 16.5 Mpc; distance = the app's M60 entry */
  { id:'m60ucd1', name:'M60-UCD1 black hole', type:'Supermassive black hole · ultracompact dwarf galaxy', kind:'blackhole', aliases:['M60-UCD1', 'M60 UCD1'], links:['m60'],
    ra:12.72666, dec:11.5348, d: 55000000, color:'#ffb45e', massSuns: 2.1e7, agn:false,
    desc:'M60-UCD1 is an ultracompact dwarf galaxy orbiting close to the giant elliptical M60: half its light comes from within about 80 light years of its centre. At its heart is a black hole of about 21 million Suns, some 15 per cent of the whole galaxy\'s mass, where in the Milky Way the share is a tiny fraction of a per cent. It is probably the stripped core of a once larger galaxy that M60 tore apart.',
    stats:{ 'Mass':'≈ 21 million Suns (14–35 million)', 'Method':'Star motions (Gemini adaptive optics)', 'Share of its galaxy\'s mass':'≈ 15 %', 'Distance':'≈ 54–55 million light years' } },

  /* ---- Supermassive black holes in nearby galaxies: active ones ---- */
  /* NGC 4258 = M106: Reid, Pesce & Riess 2019, ApJL 886, L27: D = 7.576 ± 0.082 (stat) ± 0.076 (sys) Mpc, M = (3.98 ± 0.04) × 10^7 (Table 2); 7.576 Mpc = 24.7 million ly. The app's m106 entry (22 Mly) should move to 24,700,000 */
  { id:'m106bh', name:'M106 black hole', type:'Low-luminosity active nucleus · water masers', kind:'blackhole', aliases:['NGC 4258 black hole', 'M 106 black hole', 'NGC 4258 maser'], links:['m106'],
    ra:12.31597, dec:47.3040, d: 24700000, color:'#ffb45e', massSuns: 3.98e7, agn:true,
    desc:'A black hole of 40 million Suns whose mass is known to about 1 per cent, one of the most precise anywhere. Clouds of water vapour in a thin disc around it act as natural masers, microwave lasers, and radio telescopes follow them as they orbit. Watching the same clouds drift and speed up also gives the galaxy\'s distance by pure geometry, which makes M106 an anchor for measuring the expansion of the universe. The nucleus is weakly active, with small radio jets.',
    stats:{ 'Mass':'≈ 40 million Suns (± 1 %)', 'Method':'Water masers orbiting in a disc', 'Distance':'24.7 million light years (from the masers)', 'Host':'M106 (NGC 4258)' } },
  /* Centaurus A: Cappellari et al. 2009, MNRAS 394, 660: (5.5 ± 3.0, 3 sigma) × 10^7 from stars (KH13 rescale: 5.69 (4.65–6.73) × 10^7 at 3.62 Mpc); gas-disc values since 2006 at 3.62 Mpc: 4.7, 6.3, 8.5 × 10^7 (KH13 notes); EHT: Janssen et al. 2021, Nature Astronomy 5, 1017 (19 July 2021), edge-brightened jet, sub-light-day scales; lobes: NASA Fermi release 1 April 2010, "each plume is nearly a million light-years long"; distance = the app's Cen A entry (best estimate 3.8 ± 0.1 Mpc = 12.4 Mly, Harris, Rejkuba & Harris 2010, PASA 27, 457) */
  { id:'cenabh', name:'Centaurus A black hole', type:'Radio galaxy · active nucleus', kind:'blackhole', aliases:['Cen A black hole', 'NGC 5128 black hole', 'Centaurus A nucleus'], links:['cena'],
    ra:13.42434, dec:-43.0191, d: 13000000, color:'#ffb45e', massSuns: 5.5e7, agn:true,
    desc:'The black hole of about 55 million Suns at the centre of Centaurus A, the nearest large radio galaxy. Its jets feed two giant radio lobes, each nearly a million light years long. In 2021 the Event Horizon Telescope imaged the base of the jet on scales smaller than one light day, and found it bright along its edges, much like the jet of M87.',
    stats:{ 'Mass':'≈ 55 million Suns (gas and star studies since 2006: 47–85 million)', 'Distance':'≈ 12–13 million light years', 'Jet imaged':'EHT, published July 2021', 'Host':'Centaurus A (NGC 5128)' } },
  /* NGC 1068 = M77: maser disc-mass models (Lodato & Bertin 2003; Huré 2002) averaged by Kormendy & Ho 2013: (8.39 ± 0.44) × 10^6 at 15.9 Mpc. massSuns here is COMPUTED: rescaled (M ∝ D) to the Cepheid distance 10.72 ± 0.52 Mpc (Markham, Bentz et al. 2026, ApJ accepted, arXiv:2602.22407) = 35.0 Mly: 8.39 × 10.72/15.9 = 5.66 × 10^6. A Keplerian fit ignoring the disc's mass gives ≈ 1.9× more (1.60 vs 0.84 × 10^7 in Lodato & Bertin 2003 / KH13). TRGB: 11.14 ± 0.54 Mpc (Tikhonov & Galazutdinova 2021). Antonucci & Miller 1985, ApJ 297, 621; IceCube 2022, Science 378, 538: 79 (+22 −20) events, 4.2 sigma, 2011–2020 data. The app's m77 entry (47 Mly) should move to 35,000,000 */
  { id:'m77bh', name:'M77 black hole', type:'Active galaxy · Seyfert 2', kind:'blackhole', aliases:['NGC 1068 black hole', 'M 77 black hole', 'NGC 1068 nucleus', 'M77 nucleus'], links:['m77'],
    ra:2.71131, dec:-0.0133, d: 35000000, color:'#ffb45e', massSuns: 5.7e6, agn:true,
    desc:'The active nucleus of M77 (NGC 1068) is the textbook Seyfert 2: thick dust hides the black hole from our direction. In 1985 light reflected off gas above it revealed the bright hidden core, a key step towards the idea that many kinds of active galaxy are the same thing seen from different angles. Water masers in a disc around it give a black hole of roughly 6 million Suns at the galaxy\'s newest distance. In 2022 the IceCube detector found evidence that it gives off high-energy neutrinos.',
    stats:{ 'Mass':'≈ 6 million Suns (rescaled to the 2026 distance; ≈ 2× more if the disc\'s own mass is ignored)', 'Method':'Water masers', 'Distance':'≈ 35 million light years (Cepheids, 2026)', 'Neutrinos':'≈ 79 events, 4.2σ (IceCube 2022)' } },
  /* M81*: Kormendy & Ho 2013: 6.5 (5–9) × 10^7 at 3.604 Mpc, the average of Bower et al. 2000 (HST STIS stars, 6 × 10^7, unrefereed abstract) and Devereux et al. 2003, AJ 125, 1226 (HST STIS gas, 7.0 (6.0–8.9) × 10^7); one-sided jet: Bietenholz, Bartel & Rupen 2000, ApJ 532, 895 ("A stationary core with a one-sided jet in the center of M81"); distance = the app's M81 entry (Cepheids, Freedman et al. 1994: 3.63 Mpc) */
  { id:'m81star', name:'M81*', type:'Low-luminosity active nucleus', kind:'blackhole', aliases:['M81 black hole', 'M 81*', 'Bode\'s Galaxy black hole', 'NGC 3031 black hole'], links:['m81'],
    ra:9.92588, dec:69.0653, d: 11800000, color:'#ffb45e', massSuns: 6.5e7, agn:true,
    desc:'Bode\'s Galaxy has a black hole of about 65 million Suns, some 15 times the Milky Way\'s, that feeds slowly. It is one of the nearest active nuclei: feeble by quasar standards, but clear in radio and X-rays, with a small one-sided radio jet. Its mass comes from the motions of stars and of gas around it, both measured with Hubble, and the two methods agree.',
    stats:{ 'Mass':'≈ 65 million Suns (≈ 50–90 million)', 'Method':'Gas and star motions (Hubble)', 'Distance':'11.8 million light years (Cepheids)', 'Host':'Bode\'s Galaxy (M81)' } },
  /* M84: Walsh, Barth & Sarzi 2010, ApJ 721, 762: (8.5 +0.9 −0.8) × 10^8 (68%) at 17.0 Mpc, from the same archival STIS data as Bower et al. 1998, ApJL 492, L111: (1.5 +1.1 −0.6) × 10^9 at 17.0 Mpc. massSuns uses Kormendy & Ho 2013's rescaling to 18.51 Mpc, 9.25 (8.38–10.23) × 10^8, which matches the app's M84 distance (60 Mly = 18.4 Mpc). First BH discovery with HST STIS: KH13 notes */
  { id:'m84bh', name:'M84 black hole', type:'Radio galaxy · active nucleus', kind:'blackhole', aliases:['NGC 4374 black hole', 'M 84 black hole', '3C 272.1'], links:['m84', 'virgocluster'],
    ra:12.41771, dec:12.8870, d: 60000000, color:'#ffb45e', massSuns: 9.2e8, agn:true,
    desc:'A giant elliptical in the Virgo Cluster whose black hole, about 900 million Suns, drives twin radio jets: the radio source 3C 272.1. It was the first black hole found with Hubble\'s STIS spectrograph, in 1998, from a disc of glowing gas spinning around it. A 2010 reanalysis of the same data, allowing for the gas\'s own random motions, brought the first estimate down by about 40 per cent.',
    stats:{ 'Mass':'≈ 900 million Suns (first estimate ≈ 1.5 billion)', 'Method':'Gas disc motions (Hubble)', 'Distance':'≈ 60 million light years', 'Radio source':'3C 272.1' } },
  /* NGC 4151: Bentz, Williams & Treu 2022, ApJ 934, 168: log M = 7.22 (+0.11 −0.10) = 1.66 (+0.48 −0.34) × 10^7 (dynamical modelling of reverberation data, distance-independent); other estimates 3.57–4.57 × 10^7 (reverberation with older calibrations, Bentz et al. 2006 and as quoted by Onken et al. 2014) and 3.76 ± 1.15 × 10^7 (stellar dynamics, Onken et al. 2014, ApJ 791, 37); distance: Yuan et al. 2020, ApJ 902, 26: 15.8 ± 0.4 Mpc (35 Cepheids) */
  { id:'ngc4151', name:'NGC 4151', type:'Active galaxy · Seyfert 1', kind:'blackhole', aliases:['NGC 4151 black hole', 'NGC 4151 nucleus'],
    ra:12.17572, dec:39.4058, d: 51500000, color:'#ffb45e', massSuns: 1.66e7, agn:true,
    desc:'One of the nearest and brightest Seyfert galaxies, and one of the galaxies in Carl Seyfert\'s 1943 study that gave this kind of active galaxy its name. Its core changes in brightness over days to years as the black hole\'s feeding varies. Timing how long those changes take to echo in the surrounding gas, a method called reverberation mapping, gives a black hole of about 17 million Suns; the motions of stars around it suggest about twice that.',
    stats:{ 'Mass':'≈ 17 million Suns (other estimates ≈ 36–46 million)', 'Method':'Reverberation mapping', 'Distance':'51.5 million light years (Cepheids)', 'Type':'Seyfert 1' } },
  /* Circinus: Greenhill et al. 2003, ApJ 590, 162: (1.7 ± 0.3) × 10^6 at an assumed 4.2 Mpc (Freeman et al. 1977), disc 0.11–0.40 pc (0.36–1.3 ly); Kormendy & Ho 2013 rescale to (1.14 ± 0.20) × 10^6 at 2.82 Mpc (Karachentsev et al. 2004); 4.2 Mpc also the Tully–Fisher distance of Tully et al. 2009; 4.2 Mpc = 13.7 million ly. Discovery: Freeman et al. 1977, A&A 55, 445; b ≈ −3.8° */
  { id:'circinusgal', name:'Circinus Galaxy', type:'Active galaxy · Seyfert 2', kind:'blackhole', aliases:['Circinus Galaxy black hole', 'ESO 97-G13'],
    ra:14.21943, dec:-65.3391, d: 13700000, color:'#ffb45e', massSuns: 1.7e6, agn:true,
    desc:'A spiral galaxy hidden behind the dust of the Milky Way, only about 4 degrees from its plane, so it went unnoticed until 1977. It holds one of the closest Seyfert nuclei, heavily hidden by its own dust. Water masers in a warped disc, about 0.4 to 1.3 light years from the centre, give a black hole of about 1.7 million Suns, smaller than the Milky Way\'s own.',
    stats:{ 'Mass':'≈ 1.1–1.7 million Suns (depends on distance)', 'Method':'Water masers', 'Distance':'≈ 9–14 million light years (estimates differ)', 'Type':'Seyfert 2' } },
  /* Cygnus A: Tadhunter et al. 2003, MNRAS 342, 861: (2.5 ± 0.7) × 10^9, z = 0.0560 (Kormendy & Ho 2013: 2.66 (1.91–3.40) × 10^9, "probably underestimated"); history: Hey, Parsons & Phillips 1946 (Nature 158, 234) found the compact fluctuating source and named it Cygnus A (Chandra Chronicle, chandra.harvard.edu/chronicle/0101/cyga1.html); optical identification by Baade & Minkowski, made 1951–52 and published 1954, ApJ 119, 206. Reber 1939 claim removed (no primary source checked). Distance computed: comoving distance at z = 0.056 with the app's Planck 2018 cosmology (245.8 Mpc) */
  { id:'cyga', name:'Cygnus A', type:'Radio galaxy · active nucleus', kind:'blackhole', aliases:['Cyg A', '3C 405', 'Cygnus A black hole'],
    ra:19.99121, dec:40.7339, d: 802000000, color:'#ffb45e', massSuns: 2.5e9, agn:true,
    desc:'One of the brightest radio sources in the sky and the classic powerful radio galaxy: two jets from its black hole run far beyond the galaxy and end in bright hotspots and lobes. In 1946 radio astronomers found it to be a compact source, and in the early 1950s Walter Baade and Rudolph Minkowski matched it to a faint, distant galaxy, which showed that radio sources could be enormously powerful. Gas orbiting the centre gives a black hole of about 2.5 billion Suns.',
    stats:{ 'Mass':'≈ 2.5 billion Suns (± 0.7 billion; may be low)', 'Method':'Gas motions (Keck, Hubble)', 'Distance':'≈ 800 million light years (computed from the redshift)', 'Redshift':'z = 0.056', 'Radio source':'3C 405' } },
  /* NGC 1275 = Perseus A: Nagai et al. 2019, ApJ 883, 193: (1.1 +0.3 −0.5) × 10^9 (gas mass 4 × 10^8) or (1.2 +0.1 −0.6) × 10^9 (gas mass 5 × 10^7), ALMA CO disc, inclination 45–46° at the lower limit of the search range; warm-H2 values 3 × 10^8 (Wilman et al. 2005) and 8 × 10^8 (Scharwächter et al. 2013); broad-line (virial) values (2.9 ± 0.4) × 10^7 (Onori et al. 2017, broad Pa-beta) and ~1.4 × 10^7 (Koss et al. 2017, broad H-alpha), both as quoted by Sani et al. 2018, Front. Astron. Space Sci. 5, 2 (arXiv:1803.11013); sound waves: Fabian et al. 2003, MNRAS 344, L43 / Chandra release 9 Sept 2003; z = 0.01767 (NED); distance = the app's Perseus Cluster entry */
  { id:'ngc1275', name:'NGC 1275', type:'Radio galaxy · active nucleus', kind:'blackhole', aliases:['Perseus A', '3C 84', 'Caldwell 24', 'NGC 1275 black hole'], links:['perseuscluster'],
    ra:3.33004, dec:41.5117, d: 240000000, color:'#ffb45e', massSuns: 1.1e9, agn:true,
    desc:'The giant galaxy at the heart of the Perseus Cluster. Outbursts from its black hole have blown bubbles in the cluster\'s hot gas and sent ripples through it; in 2003 Chandra showed them as sound waves with a pitch about 57 octaves below middle C. That heating is thought to stop the gas cooling into vast numbers of new stars. The black hole\'s mass is badly disputed: a spinning disc of gas suggests about a billion Suns, but fast gas very close to the black hole suggests only about 30 million.',
    stats:{ 'Mass':'≈ 30 million to 1.2 billion Suns (methods disagree)', 'Method':'Molecular gas disc (ALMA) gives ≈ 1.1 billion', 'Distance':'≈ 240 million light years', 'Redshift':'z = 0.0177', 'Radio source':'3C 84 (Perseus A)' } },
  /* NGC 6240: Komossa et al. 2003, ApJL 582, L15; Chandra release 19 Nov 2002 ("for the first time ... two supermassive black holes exist together in the same galaxy", "about 3000 light years apart"); Kollatschny et al. 2020, A&A 633, A79: three nuclei within 1 kpc, S1–S2 198 pc apart, M–sigma masses N 3.6 ± 0.8 × 10^8, S1 7.1 ± 0.8 × 10^8, S2 0.90 ± 0.07 × 10^8, "might be overestimated"; S2 has no radio counterpart, "suggesting that it is an inactive nucleus"; z = 0.02448 (paper mean; NED 0.0243); other estimates 1.4–2.0 × 10^8 (Engel et al. 2010); ALMA (Medling et al. 2019, ApJL 885, L21) finds much of the earlier dynamical mass of the southern nucleus may be gas; massSuns = S1. Distance computed: comoving distance at z = 0.0245 with the app's Planck 2018 cosmology (108.3 Mpc) */
  { id:'ngc6240', name:'NGC 6240', type:'Merging galaxies · two active nuclei', kind:'blackhole', aliases:['IC 4625', 'NGC 6240 black holes'],
    ra:16.88302, dec:2.4009, d: 353000000, color:'#ffb45e', massSuns: 7.1e8, agn:true,
    desc:'Two galaxies in the last stages of colliding, with their black holes less than 3,000 light years apart. In 2002 Chandra showed that both are feeding, the first time two active supermassive black holes had been found in one galaxy. A 2020 study with the Very Large Telescope reported that the southern nucleus is itself two, one of them quiet, which would make three black holes in all; that has not yet been confirmed by others. They are expected to merge eventually.',
    stats:{ 'Mass':'≈ 1–7 × 10⁸ Suns each (from star speeds via a scaling rule; may be too high)', 'Separation':'< 3,000 light years', 'Distance':'≈ 350 million light years (computed from the redshift)', 'Redshift':'z = 0.024' } }
];

/* ---------------- The Solar System as one thing, for sizes and the cosmic address ----------------
   Taken out to the outer edge of the Kuiper Belt, 50 AU from the Sun (the belt entry below gives the same 30-50 AU range).
   Heliopause: Voyager 1 crossed it on 25 August 2012 at 121 AU (NASA). Age: 4.57 billion years (meteorite dating). */
const SOLAR_SYSTEM = { id:'solarsystem', name:'Solar System', rAU:50, color:'#ffd27a', aliases:['our solar system','the solar system','solar sys'], links:['sun','kuiperbelt','oortcloud'],
  desc:'The Sun and everything bound to it. Here it is taken out to the far edge of the Kuiper Belt, 50 AU from the Sun: the disc of the planets and the icy leftovers beyond Neptune. The Sun\'s wind reaches more than twice as far, to the heliopause that Voyager 1 crossed at 121 AU, and its gravity holds the Oort Cloud about two thousand times farther out.',
  stats:{ 'Width':'≈ 100 AU, to the outer edge of the Kuiper Belt', 'Planets':'8', 'Age':'≈ 4.57 billion years', 'Heliopause':'≈ 120 AU (Voyager 1 crossed it in 2012, at 121 AU)', 'Oort Cloud':'out to about 100,000 AU' } };

/* ---------------- Powers of ten ----------------
   Each rung is the camera's distance from Earth, 10^k AU; the frame then reaches about 0.45 of that above and below
   Earth. The captions say what fits at that scale and what has just shrunk to a dot. Distances are the usual ones:
   Moon 384,000 km; Venus no closer than 38 million km; Jupiter 5.2 AU, Neptune 30 AU, Kuiper Belt to 50 AU, Sedna out to
   about 900 AU, Oort Cloud about 2,000-100,000 AU; Proxima 4.2 ly, Barnard's Star 6 ly, Sirius 8.6 ly, Aldebaran 65 ly,
   Pleiades 444 ly, Betelgeuse about 550 ly, Orion Nebula 1,344 ly; Sagittarius Arm about 5,000 ly in, Perseus Arm about
   6,000 ly out, galactic centre 27,000 ly; Milky Way 100,000 ly across, Magellanic Clouds 160,000-200,000 ly, Andromeda
   2.5 and Triangulum 2.7 million ly, Centaurus A and M81 about 12 million ly, Virgo Cluster 54 million ly, Laniakea
   about 520 million ly across, observable universe 46 billion ly in radius. */
const POWERS_OF_TEN = [
  [-2, 'Earth and the Moon\'s orbit, 384,000 km out: the farthest any person has travelled. Light crosses this frame in about five seconds.'],
  [-1, 'Earth is a dot and the Moon\'s orbit a small ring. Nothing else lives here: Venus, the nearest planet, never comes closer than 38 million km.'],
  [0, 'A frame the size of the Earth-Sun gap. Venus and Mars pass through at times, still tens of millions of km away; the Sun itself sits just beyond the edge, 150 million km off.'],
  [1, 'The Sun and the inner planets. Jupiter\'s orbit, 5.2 AU across its radius, touches the edge; Saturn and the rest are still outside.'],
  [2, 'The whole planetary system: Neptune at 30 AU and the Kuiper Belt out to 50 AU fill the frame. The Solar System you compare sizes against is this.'],
  [3, 'The planets have shrunk to a dot in the middle. Out here only scattered icy bodies: Sedna swings out to about 900 AU at its farthest.'],
  [4, 'Dark, empty space. The inner edge of the Oort Cloud lies about 2,000 AU out; light takes almost a month to cross this frame.'],
  [5, 'The Oort Cloud, the Sun\'s last belongings, reaching out to about 100,000 AU. Light needs more than a year to cross the frame.'],
  [6, 'The nearest stars: Proxima and Alpha Centauri at 4.2-4.4 light years, Barnard\'s Star at 6. Sirius, 8.6 light years away, is just outside.'],
  [7, 'A few thousand stars, including many of the brightest in our sky: Vega, Arcturus, Capella, Altair, Fomalhaut, and Aldebaran near the edge at 65 light years.'],
  [8, 'Our stretch of the Orion Spur: the Pleiades (444 light years), Betelgeuse (about 550) and the Hyades. The Orion Nebula, 1,344 light years away, is beyond the frame.'],
  [9, 'A slice of the galaxy\'s disc: the Sagittarius Arm about 5,000 light years inward and the Perseus Arm about 6,000 outward. The galactic centre, 27,000 light years away, is outside.'],
  [10, 'The Milky Way almost whole, 100,000 light years across; the far rim just clips the edge. The Magellanic Clouds, 160,000-200,000 light years away, lie beyond.'],
  [11, 'The Milky Way with its dwarf companions, the Magellanic Clouds among them. Andromeda is still outside the frame, 2.5 million light years away.'],
  [12, 'The Local Group: the Milky Way, Andromeda (2.5 million light years), Triangulum (2.7 million) and their dwarfs. The next groups, Centaurus A and M81 at about 12 million, lie beyond.'],
  [13, 'The Virgo Supercluster: the Virgo Cluster 54 million light years away, the Local Void beside us, and thousands of galaxies.'],
  [14, 'Laniakea, about 520 million light years across, and the great walls and voids of the cosmic web around it.'],
  [15, 'Superclusters are grains now and the cosmic web a foam. Light from the edge of this frame takes some seven billion years to reach us.'],
  [16, 'The observable universe: a ball 46 billion light years in radius, and everything in it. Beyond the ball, nothing can ever be seen.']
];

/* ---------------- Belts ---------------- */
const BELTS = {
  asteroid: { id:'asteroidbelt', name:'Asteroid Belt', count: 2200, rMin: 2.06, rMax: 3.28, span:[2.1, 3.3], incSigma: 7,
              color:'#b9a98f', maxCamAU: 260,
              desc:'Between Mars and Jupiter lie millions of rocky leftovers that Jupiter\'s gravity never let form into a planet. Their combined mass is less than 4% of the Moon\'s.',
              stats:{ 'Range':'2.1 - 3.3 AU', 'Known objects':'over 1.3 million', 'Largest':'Ceres, 946 km', 'Total mass':'≈ 3% of the Moon',
                      'Gaia\'s fourth data release (2026)':'434,237 asteroids across the solar system, most of them in this belt; 718 of these may have moons (candidates)' } },
  kuiper:   { id:'kuiperbelt', name:'Kuiper Belt', count: 2600, rMin: 30, rMax: 50, span:[30, 50], incSigma: 10,
              color:'#8fa3c4', maxCamAU: 4000,
              desc:'A vast ring of icy bodies beyond Neptune — the source of most short-period comets, and home to Pluto, Haumea, Makemake and hundreds of thousands of smaller worlds.',
              stats:{ 'Range':'30 - 50 AU', 'Known objects':'over 3,000 catalogued', 'Estimated':'100,000+ larger than 100 km' } },
  oort:     { id:'oortcloud', name:'Oort Cloud', count: 1800, rMin: 2000, rMax: 90000, span:[2000, 100000], spherical: true,
              color:'#7d8aa8', minCamAU: 300, maxCamAU: 900000,
              desc:'A spherical shell of icy bodies surrounding the entire solar system, reaching perhaps a quarter of the way to the nearest star. No spacecraft will reach it for another 300 years.',
              stats:{ 'Inner edge':'≈ 2,000 AU', 'Outer edge':'≈ 100,000 AU', 'Objects':'possibly trillions', 'Voyager 1 arrives':'≈ year 2325' } }
};

/* ---------------- Categories for the browse panel ---------------- */
const CATEGORIES = [
  { id:'featured',    name:'Featured',      sub:'Hand-picked highlights',       icon:'star' },
  { id:'solarsystem', name:'Solar System',  sub:'Our home in space',            icon:'orbit' },
  { id:'moons',       name:'Moons',         sub:'Worlds orbiting worlds',       icon:'moon' },
  { id:'dwarfs',      name:'Dwarf Planets', sub:'Pluto and the small worlds',   icon:'dwarf' },
  { id:'asteroids',   name:'Asteroids',     sub:'Small rocky bodies',           icon:'asteroid' },
  { id:'comets',      name:'Comets',        sub:'Icy visitors from the cold',   icon:'comet' },
  { id:'belts',       name:'Belts & Clouds',sub:'Debris of a forming system',   icon:'belt' },
  { id:'probes',      name:'Spacecraft',    sub:'Where our machines are now',   icon:'rocket' },
  { id:'satellites',  name:'Satellites',    sub:'In orbit around Earth',        icon:'satellite' },
  { id:'telescopes',  name:'Space Telescopes', sub:'Our eyes above the air',    icon:'telescope' },
  { id:'stars',       name:'Stars',         sub:'The nearest and the brightest', icon:'sparkle' },
  { id:'exoplanets',  name:'Exoplanets',    sub:'Worlds beyond our system',     icon:'exoplanet' },
  { id:'remnants',    name:'Stellar Remnants', sub:'What stars leave behind',  icon:'remnant' },
  { id:'clusters',    name:'Star Clusters', sub:'Stars born together',          icon:'cluster' },
  { id:'nebulae',     name:'Nebulae',       sub:'Cosmic clouds of gas and dust', icon:'nebula' },
  { id:'galaxies',    name:'Galaxies',      sub:'Billions of star systems',     icon:'galaxy' },
  { id:'structure',   name:'Our Address',   sub:'From the Solar System to Laniakea', icon:'address' },
  { id:'deepuniverse', name:'Deep Universe', sub:'Quasars, clusters and cosmic walls', icon:'quasar' },
  { id:'deepfields',  name:'Telescope Views', sub:'What Hubble, Webb and others stared at', icon:'deepfield' },
  { id:'constellations', name:'Constellations', sub:'The 88 figures of the sky', icon:'constellation' },
  { id:'blackholes',  name:'Black Holes',   sub:'Where gravity wins',           icon:'blackhole' }
];

const FEATURED_IDS = ['sun','earth','saturn','europa','pluto','voyager1','alphacenA','sgrA','milkyway','m31'];
/* The well-known clusters, shown first in the Star Clusters list (Yash's autumn list, in his order) */
const FAMOUS_CLUSTER_IDS = ['m13','c16','m39','m29','m52','c37','c42','c13','c8','m15','m103','c10','m56','m71','doublecluster','c1','c47','c28','m2','m34','m92','m72'];

/* ---------------- On this day ---------------- */
const EVENTS = {
  '01-01': [{ y:2019, t:'New Horizons flies past Arrokoth, the most distant object ever visited up close.' }],
  '01-04': [{ y:2004, t:'The rover Spirit lands in Gusev Crater on Mars.' }],
  '01-07': [{ y:1610, t:'Galileo sees three "stars" beside Jupiter — the first moons found orbiting another world.' }],
  '01-14': [{ y:2005, t:'The Huygens probe lands on Titan, the only landing in the outer solar system.' }],
  '01-19': [{ y:2006, t:'New Horizons launches toward Pluto.' }],
  '02-14': [{ y:1990, t:'Voyager 1 turns around and photographs Earth as a "Pale Blue Dot" from 6 billion km.' }],
  '02-18': [{ y:1930, t:'Clyde Tombaugh discovers Pluto at Lowell Observatory.' }],
  '03-02': [{ y:1972, t:'Pioneer 10 launches — the first spacecraft sent to the outer solar system.' }],
  '03-13': [{ y:1781, t:'William Herschel discovers Uranus, doubling the known size of the solar system.' }],
  '03-27': [{ y:2025, t:'ESA switches off the Gaia space telescope after sending it into its own orbit around the Sun.' }],
  '04-06': [{ y:1973, t:'Pioneer 11 launches toward Jupiter and Saturn.' }],
  '04-12': [{ y:1961, t:'Yuri Gagarin becomes the first human in space.' }],
  '04-24': [{ y:1990, t:'The Hubble Space Telescope is launched into orbit.' }],
  '05-12': [{ y:2022, t:'The Event Horizon Telescope releases the first image of Sagittarius A*.' }],
  '06-30': [{ y:1908, t:'The Tunguska event flattens 2,000 km² of Siberian forest.' }],
  '07-04': [{ y:1054, t:'Chinese astronomers record the supernova that left behind the Crab Nebula.' }],
  '07-14': [{ y:2015, t:'New Horizons flies past Pluto and reveals its heart-shaped nitrogen plain.' }],
  '07-16': [{ y:1969, t:'Apollo 11 launches for the Moon.' }],
  '07-20': [{ y:1969, t:'Apollo 11 lands in the Sea of Tranquillity.' }, { y:1976, t:'Viking 1 becomes the first spacecraft to land successfully on Mars.' }],
  '08-12': [{ y:2018, t:'Parker Solar Probe launches to fly through the Sun\'s corona.' }],
  '08-20': [{ y:1977, t:'Voyager 2 launches, beginning the only tour of all four giant planets.' }],
  '08-25': [{ y:2012, t:'Voyager 1 crosses the heliopause and enters interstellar space.' }],
  '09-05': [{ y:1977, t:'Voyager 1 launches, carrying the Golden Record.' }],
  '09-15': [{ y:2017, t:'Cassini ends its mission by diving into Saturn\'s atmosphere.' }],
  '09-23': [{ y:1846, t:'Neptune is found by Johann Galle, within a degree of where mathematics predicted it.' }],
  '10-04': [{ y:1957, t:'Sputnik 1 becomes the first artificial satellite.' }],
  '11-05': [{ y:2018, t:'Voyager 2 crosses into interstellar space.' }],
  '11-13': [{ y:1971, t:'Mariner 9 becomes the first spacecraft to orbit another planet.' }],
  '11-18': [{ y:2026, t:'Voyager 1 becomes the first spacecraft one light day from Earth: a radio signal now takes a full day to reach it.' }],
  '11-21': [{ y:2026, t:'BepiColombo, the joint ESA and JAXA mission, enters orbit around Mercury.' }],
  '12-02': [{ y:2026, t:'Gaia\'s fourth data release adds 23 dormant black holes, among them Gaia BH21, about 650 light years away and the nearest then known, and Gaia BH15, about 37 Suns, probably the heaviest stellar-mass black hole known in the Milky Way.' }],
  '12-07': [{ y:1995, t:'Galileo arrives at Jupiter and drops a probe into its atmosphere.' }],
  '12-18': [{ y:1995, t:'Hubble begins a ten-day exposure of one empty patch of sky — the Hubble Deep Field.' }],
  '12-25': [{ y:2021, t:'The James Webb Space Telescope launches.' }]
};



/* ---------------- Exoplanets ----------------
   a = semi-major axis (AU), period in days, radius in Earth radii.
   Each orbits its host star's real 3D position, so flying to one
   takes you to an actual system, not a decoration.               */
const EXOPLANETS = [
  /* Proxima b has no measured radius: it does not transit (Spitzer, Jenkins et al. 2019, arXiv:1905.01336; TESS, Gilbert et al. 2021,
     arXiv:2110.10702). rE 1.02 is the NASA Exoplanet Archive's calculated value (pscomppars pl_rade, flagged Calculated Value: the Chen &
     Kipping 2017 mass-radius relation applied to m sin i = 1.055 ± 0.055 Earth masses, Suárez Mascareño et al. 2025, A&A 700, A11, NASA's
     default; Faria et al. 2022 had 1.07 ± 0.06). The old 1.10 matched the climate-model convention of 1.4 Earth masses at Earth's density,
     7160 km (Turbet et al. 2016, A&A 596, A112; Boutle et al. 2017, A&A 601, A120). With the coplanar true mass of 1.44 ± 0.21 (Suárez
     Mascareño et al. 2025) the same rule gives ≈1.12 (worked out here). Proxima d orbits the same star at 0.029 AU, so b is not 'the'
     closest exoplanet. */
  { id:'proximab', name:'Proxima b', host:'proxima', a:0.04857, period:11.186, rE:1.02, color:'#7d96b8',
    sizeNote:'estimated by NASA from its minimum mass, not measured: it never passes in front of its star as seen from Earth (it may be a little larger)',
    desc:'One of the two closest known exoplanets: it and its lighter inner neighbour, Proxima d, orbit the nearest star to the Sun. It sits in the temperate zone, though its star lashes it with flares.',
    stats:{ 'Discovered':'2016', 'Mass':'≥1.06 × Earth', 'Radius':'≈1.02 × Earth (estimated from its mass; not measured)', 'Year':'11.2 days', 'Type':'Probably rocky (only its minimum mass is known), temperate zone' } },
  { id:'trappist1b', name:'TRAPPIST-1 b', host:'trappist1', a:0.01154, period:1.511, rE:1.12, color:'#d2703f',
    desc:'The innermost of the seven, scorched and almost certainly airless.',
    stats:{ 'Year':'1.5 days', 'Radius':'1.12 × Earth' } },
  { id:'trappist1c', name:'TRAPPIST-1 c', host:'trappist1', a:0.01580, period:2.422, rE:1.10, color:'#c9764c',
    desc:'A Venus-like world, hot and probably stripped of any thick atmosphere.',
    stats:{ 'Year':'2.4 days', 'Radius':'1.10 × Earth' } },
  { id:'trappist1d', name:'TRAPPIST-1 d', host:'trappist1', a:0.02227, period:4.050, rE:0.79, color:'#c98f6a',
    desc:'The smallest of the seven, sitting just inside the temperate zone.',
    stats:{ 'Year':'4.0 days', 'Radius':'0.79 × Earth' } },
  { id:'trappist1e', name:'TRAPPIST-1 e', host:'trappist1', a:0.02925, period:6.100, rE:0.92, color:'#5b8fd0',
    desc:'The most Earth-like of the seven — rocky, roughly Earth-sized, and squarely in the habitable zone.',
    stats:{ 'Year':'6.1 days', 'Radius':'0.92 × Earth', 'Type':'Rocky, habitable zone' } },
  { id:'trappist1f', name:'TRAPPIST-1 f', host:'trappist1', a:0.03849, period:9.207, rE:1.05, color:'#6f9ec4',
    desc:'A likely water-rich world in the outer habitable zone.',
    stats:{ 'Year':'9.2 days', 'Radius':'1.05 × Earth' } },
  { id:'trappist1g', name:'TRAPPIST-1 g', host:'trappist1', a:0.04683, period:12.353, rE:1.13, color:'#83aac9',
    desc:'The largest of the seven, probably carrying a deep layer of ice or water.',
    stats:{ 'Year':'12.4 days', 'Radius':'1.13 × Earth' } },
  { id:'trappist1h', name:'TRAPPIST-1 h', host:'trappist1', a:0.06189, period:18.773, rE:0.76, color:'#a9c4d8',
    desc:'The cold outermost world, beyond where water would stay liquid.',
    stats:{ 'Year':'18.8 days', 'Radius':'0.76 × Earth' } },
  { id:'51pegb', name:'51 Pegasi b', host:'51peg', a:0.0527, period:4.231, rE:19.0, color:'#e0955c',
    desc:'The planet that started it all — a Jupiter-mass world skimming its star every four days, something nobody thought possible.',
    stats:{ 'Discovered':'1995', 'Year':'4.2 days', 'Type':'Hot Jupiter', 'Nobel Prize':'2019' } },
  { id:'hd209458b', name:'HD 209458 b', host:'hd209458', a:0.04747, period:3.525, rE:15.5, color:'#e08a55',
    desc:'Nicknamed Osiris. The first planet caught transiting its star, the first with a detected atmosphere, and the first seen evaporating.',
    stats:{ 'Discovered':'1999', 'Year':'3.5 days', 'Type':'Hot Jupiter', 'Notable':'First atmosphere detected' } },
  { id:'hd189733b', name:'HD 189733 b', host:'hd189733', a:0.03142, period:2.219, rE:12.7, color:'#3f6fd0',
    desc:'Deep cobalt blue, but not for pleasant reasons: the colour comes from silicate clouds, and it likely rains molten glass sideways at 7,000 km/h.',
    stats:{ 'Year':'2.2 days', 'Winds':'≈7,000 km/h', 'Type':'Hot Jupiter' } },
  { id:'55cnce', name:'55 Cancri e', host:'55cnc', a:0.01544, period:0.7365, rE:1.88, color:'#e05a3a',
    desc:'A super-Earth so close to its star that its year lasts 18 hours and its day side is an ocean of lava.',
    stats:{ 'Year':'18 hours', 'Day-side temp':'≈2,400 °C', 'Type':'Lava world' } },
  { id:'kepler186f', name:'Kepler-186f', host:'kepler186', a:0.432, period:129.94, rE:1.17, color:'#6b8f6a',
    desc:'The first Earth-sized planet confirmed in the habitable zone of another star. Its red dwarf sun would look dim and orange from the surface.',
    stats:{ 'Discovered':'2014', 'Year':'130 days', 'Radius':'1.17 × Earth', 'Type':'Rocky, habitable zone' } },
  { id:'kepler452b', name:'Kepler-452b', host:'kepler452', a:1.046, period:384.84, rE:1.63, color:'#5f92b8',
    desc:"Sometimes called Earth's older cousin — a super-Earth orbiting a Sun-like star on a 385-day year.",
    stats:{ 'Discovered':'2015', 'Year':'385 days', 'Radius':'1.63 × Earth' } },
  { id:'kepler16b', name:'Kepler-16b', host:'kepler16', a:0.7048, period:228.78, rE:8.27, color:'#b8a98f',
    desc:'A Saturn-sized world orbiting two stars at once. Stand on it and you would watch a double sunset.',
    stats:{ 'Discovered':'2011', 'Year':'229 days', 'Type':'Circumbinary' } },
  { id:'k218b', name:'K2-18 b', host:'k218', a:0.1429, period:32.94, rE:2.61, color:'#7fb0c8',
    desc:'A sub-Neptune in the habitable zone, and the first habitable-zone planet with water vapour detected in its air.',
    stats:{ 'Year':'33 days', 'Radius':'2.61 × Earth', 'Notable':'Water vapour detected' } },
  { id:'toi700d', name:'TOI-700 d', host:'toi700', a:0.1633, period:37.42, rE:1.07, color:'#6f9a86',
    desc:"The first Earth-sized habitable-zone planet found by NASA's TESS mission, around a calm and well-behaved red dwarf.",
    stats:{ 'Discovered':'2020', 'Year':'37 days', 'Radius':'1.07 × Earth' } },
  { id:'lhs1140b', name:'LHS 1140 b', host:'lhs1140', a:0.0946, period:24.737, rE:1.73, color:'#6c86a8',
    desc:'A dense, rocky super-Earth in the habitable zone of a quiet nearby star — among the best candidates for finding an atmosphere.',
    stats:{ 'Year':'24.7 days', 'Radius':'1.73 × Earth', 'Type':'Rocky, habitable zone' } },
  { id:'wasp12b', name:'WASP-12b', host:'wasp12', a:0.0234, period:1.0914, rE:20.5, color:'#3a2a26',
    desc:'One of the darkest planets known, absorbing almost all the light that hits it. Its star is pulling it apart and will consume it within about ten million years.',
    stats:{ 'Year':'26 hours', 'Temperature':'≈2,250 °C', 'Fate':'Being consumed by its star' } },
  { id:'betapicb', name:'Beta Pictoris b', host:'betapic', a:10.0, period:8400, rE:17.0, color:'#c98a5f',
    desc:'A young giant still glowing from the heat of its own formation, photographed directly inside its star\'s dust disc.',
    stats:{ 'Year':'≈23 years', 'Age':'≈23 million years', 'Notable':'Directly imaged' } },
  { id:'hr8799e', name:'HR 8799 e', host:'hr8799', a:16.4, period:16400, rE:13.0, color:'#d07a4a',
    desc:'The innermost of four giant planets that were photographed directly — the first family portrait of another solar system.',
    stats:{ 'Year':'≈45 years', 'Type':'Directly imaged giant', 'Siblings':'HR 8799 b, c, d' } },
  /* PDS 70 b and c: directly imaged (2018, 2019); orbit radii 20.8 and 34.1 au and the masses as adopted by Ségransan et al. 2026 (b 1.4 +2.1/−1.0,
     c 6.5 +4.4/−3.8 Jupiter masses, dynamical, Trevascus et al. 2025; NASA's archive lists 3.2 and 7.5), so the panel gives ranges. Periods
     ≈3.5e4 and ≈7.4e4 days (paper). Radii: not measured directly; fits of atmosphere models to their infrared light give effective radii
     of 1.8–2.2 (b) and 1.7–2.3 (c) Jupiter radii (Wang et al. 2021, AJ 161, 148; NASA's default 1.96 and 1.98; other fits differ), so
     rE 22.4 (2 Jupiter radii) is drawn and labelled as a model estimate. b: ESO eso1821 calls it 'the first confirmed image of a planet
     caught in the act of forming'. PDS 70 e: Ségransan et al. 2026, Table 9: 9.2 +1.4/−1.1 Jupiter masses, P = 865 ± 26 d, a = 1.76 ± 0.04 au;
     called confirmed there (two Gaia pipelines; archival HARPS spectra exclude a similar-brightness companion star); not yet independently
     confirmed or in NASA's archive. */
  { id:'pds70b', name:'PDS 70 b', host:'pds70', a:20.8, period:35000, color:'#c58466',
    rE:22.4, sizeNote:'estimated by fitting atmosphere models to its infrared light (Wang et al. 2021: 1.8 to 2.2 times Jupiter; other fits differ), not measured directly',
    desc:'In 2018 it became the first confirmed planet photographed while still forming: a young giant still glowing from its own birth and still gathering gas from the disc around its star.',
    stats:{ 'Orbit radius':'≈20.8 AU', 'Radius':'≈2 × Jupiter (estimated from atmosphere models)', 'Mass':'≈0.4–3.5 Jupiter masses (uncertain)', 'Year':'≈96 years', 'Discovered':'2018, imaged directly' } },
  { id:'pds70c', name:'PDS 70 c', host:'pds70', a:34.1, period:74000, color:'#c99a74',
    rE:22.4, sizeNote:'estimated by fitting atmosphere models to its infrared light (Wang et al. 2021: 1.7 to 2.3 times Jupiter; other fits differ), not measured directly',
    desc:'The outer of the two giant planets photographed in PDS 70\'s disc, found in 2019. It has a disc of its own around it, where moons could be forming.',
    stats:{ 'Orbit radius':'≈34.1 AU', 'Radius':'≈2 × Jupiter (estimated from atmosphere models)', 'Mass':'≈3–11 Jupiter masses (uncertain)', 'Year':'≈200 years', 'Discovered':'2019, imaged directly' } },
  { id:'pds70e', name:'PDS 70 e', host:'pds70', a:1.76, period:865, color:'#b4785a',
    desc:'Found in Gaia\'s fourth data release (2026) from the tiny wobble it gives its star: a giant of about nine Jupiter masses, far closer in than its two photographed siblings. The Gaia team counts it as confirmed, since old spectra rule out a second star of similar brightness; as of December 2026 no one else had confirmed it.',
    stats:{ 'Orbit radius':'1.76 AU', 'Mass':'≈9.2 Jupiter masses', 'Year':'865 days (2.4 years)', 'Discovered':'2026, in Gaia\'s fourth data release, from the star\'s wobble', 'Status':'Confirmed by the Gaia team; independent checks awaited (December 2026)' } },
  /* Gaia-14 b: Ségransan et al. 2026 (arXiv:2612.06171), Table 10: 0.0194 +0.0038/−0.0023 Suns ≈ 20 Jupiter masses, P = 1344 +67/−42 d, e = 0.42,
     mutual inclination with the binary 5.1 +3.3/−2.5 deg. The paper names it and calls it confirmed (abstract: 'likely'); ESA's press release says
     'possible exoplanet'. a = 2.6 au is worked out here from the period and the total mass (Kepler), not published. */
  { id:'gaia14b', name:'Gaia-14 b', host:'hd224810', a:2.6, period:1344, color:'#bca07c',
    desc:'A world with two suns, like Tatooine in Star Wars: it circles both stars of the HD 224810 pair every 3.7 years, its orbit nearly lined up with theirs. The Gaia team counts it as a confirmed planet, but at about 20 times Jupiter\'s mass it is above the 13-Jupiter-mass limit the IAU uses for planets, so many astronomers would call it a brown dwarf, an object too heavy to be a planet but too light to shine by fusing hydrogen as stars do; ESA\'s press release calls it a possible exoplanet.',
    stats:{ 'Distance':'≈293 light years (worked out from the parallax in Gaia\'s fourth data release)', 'Mass':'≈20 Jupiter masses', 'Year':'1,344 days (3.7 years)', 'Orbit radius':'≈2.6 AU (worked out from its period and the two stars\' masses)', 'Orbits':'Both stars of a 34.5-day pair', 'Discovered':'2026, in Gaia\'s fourth data release', 'Status':'Confirmed by the Gaia team; ESA calls it a possible exoplanet, and it may be a brown dwarf' } }
];

/* ---------------- Deep sky ----------------
   ra   hours (J2000) | dec degrees | d light years
   size = true diameter in light years, so angular size falls
   out of the geometry: fly toward M31 and it grows.
   sub: galaxy | spiral | nebula | planetary | supernova |
        globular | open                                        */
const DEEP_SKY = [
  /* --- Galaxies --- */
/* Gaia DR4 for the LMC, SMC, M31 and M33: Gaia Collaboration, Jiménez-Arranz et al. 2026, 'From the Magellanic Clouds to M31 and M33' (A&A, arXiv:2612.04025): clean member samples LMC 14,013,185, SMC 2,356,728, M31 52,190, M33 28,236; LMC disc inclination 28.5 (+5.7/−2.8) deg from proper motions plus line-of-sight velocities (uncertainties systematic, from modelling choices; a DR4 proper-motion-only fit gives 34.2 deg, DR3 34.08), changing with radius (≈15° at ≈1 kpc to ≈33° in the outer disc; the paper calls this consistent with a warped disc); SMC expanding at ≈50 μas/yr per degree, ≈14 km/s per kpc, confirming earlier HST and Gaia DR2 results; disc rotation in M31 and M33 confirms the DR2 detection (from many stars averaged: single-star errors are too large to map; the samples are likely members, with up to ≈15% and ≈18% Milky Way foreground). The LMC's parallax-based 3D shape is from ESA's DR4 story (its paper, Recio-Blanco et al., is cited as in prep. in arXiv:2612.04025 and was not on arXiv on 5 Dec 2026; ESA's DR4 papers page marks it available through an ESA SharePoint folder, not read here). ESA's press release (2 Dec 2026), note 4, says the disc's 3D shape was first mapped earlier in 2026 from Gaia DR3 data on millions of stars, and that DR4 gives the first direct 3D map from parallaxes. ESA names no paper; the DR3 map is probably Oden et al. 2026, ApJ 1003, 9 (online 11 May 2026; arXiv:2512.04200; ≈2.3 million Gaia DR3 red-clump stars), our inference. ESA's 'first mapped' is too strong: Choi et al. 2018, ApJ 866, 90 had already mapped the disc in 3D from ≈2.2 million SMASH red-clump stars and found it warped and twisted. The app repeats only ESA's narrower claim (first direct map from parallaxes), attributed to ESA. */
  { id:'m31', name:'Andromeda Galaxy', aliases:['M31', 'NGC 224', 'Andromeda'], sub:'spiral', cat:'galaxies', ra:0.71232, dec:41.2691, d:2537000, size:152000, color:'#cfd8f2', tilt:0.6, flat:0.34,
    desc:'The nearest large galaxy and the most distant thing most people can see with the naked eye. It holds about a trillion stars and is heading toward us at 110 km/s. It makes its first close pass in about 5 billion years; the two galaxies will probably, but not certainly, merge a few billion years after that.',
    stats:{ 'Type':'Barred spiral (SA(s)b)', 'Distance':'2.54 million ly', 'Diameter':'≈152,000 ly', 'Stars':'≈1 trillion', 'Apparent size':'3° — six full Moons',
            'Gaia\'s fourth data release (2026)':'52,190 likely member stars measured; their average motions confirm the disc\'s rotation' } },
  { id:'m33', name:'Triangulum Galaxy', sub:'spiral', cat:'galaxies', ra:1.5641, dec:30.660, d:2730000, size:60000, color:'#c8d4ee', tilt:-0.4, flat:0.6,
    desc:'The third-largest galaxy in our Local Group and a challenging naked-eye target under very dark skies.',
    stats:{ 'Type':'Spiral (SA(s)cd)', 'Distance':'2.73 million ly', 'Diameter':'≈60,000 ly', 'Gaia\'s fourth data release (2026)':'28,236 likely member stars measured; their average motions confirm the disc\'s rotation' } },
  { id:'lmc', name:'Large Magellanic Cloud', sub:'galaxy', cat:'galaxies', ra:5.3928, dec:-69.756, d:163000, size:32200, color:'#dfe4f5', tilt:0.3, flat:0.75,
    desc:'A satellite galaxy of the Milky Way, visible to the naked eye from the southern hemisphere. It hosted SN 1987A, the closest observed supernova in four centuries. Gaia\'s fourth data release (2026) follows the motions of 14 million of its stars. ESA says it also gives the first map of the galaxy\'s 3D shape built directly from parallaxes, Gaia\'s geometric distance measurements, showing a warped and twisted outer disc. As of December 2026, the paper behind this map had not yet been published in a journal.',
    stats:{ 'Type':'Irregular / barred dwarf', 'Distance':'163,000 ly', 'Diameter':'≈32,000 ly', 'Gaia\'s fourth data release (2026)':'14 million likely member stars measured',
            'Disc tilt (Gaia, 2026)':'≈28.5° from face-on, from the motions of its stars; it changes with distance from the centre, consistent with a warp' } },
  { id:'smc', name:'Small Magellanic Cloud', sub:'galaxy', cat:'galaxies', ra:0.8764, dec:-72.829, d:200000, size:18900, color:'#dbe1f2', tilt:1.1, flat:0.62,
    desc:'The smaller companion to the LMC. Gaia\'s fourth data release (2026) maps in more detail an expansion already measured with Hubble and earlier Gaia data: its stars are moving outwards from its centre, faster the farther out they are, by about 14 km/s for every kiloparsec (3,260 light years). The suggested causes are the pull of the LMC and a past burst of star formation.',
    stats:{ 'Type':'Dwarf irregular', 'Distance':'200,000 ly', 'Diameter':'≈19,000 ly', 'Gaia\'s fourth data release (2026)':'2.4 million likely member stars measured; expanding' } },
  { id:'sgrdsph', name:'Sgr dSph', sub:'galaxy', cat:'galaxies', ra:18.9000, dec:-30.500, d:65000, size:10000, color:'#c6c2dd', tilt:0.2, flat:0.55,
    desc:'A dwarf galaxy caught mid-swallow — the Milky Way is pulling it apart and strands of its stars now wrap right around our sky.',
    stats:{ 'Type':'Dwarf elliptical', 'Distance':'65,000 ly', 'Status':'Merging with the Milky Way' } },
  { id:'m51', name:'Whirlpool Galaxy', sub:'spiral', cat:'galaxies', ra:13.4979, dec:47.195, d:23000000, size:76000, color:'#cdd8f0', tilt:0.1, flat:0.85,
    desc:'The first galaxy recognised as a spiral, in 1845. Its arms are being stirred by a smaller galaxy passing behind it.',
    stats:{ 'Type':'Grand-design spiral', 'Distance':'23 million ly', 'Diameter':'≈76,000 ly' } },
  { id:'m104', name:'Sombrero Galaxy', aliases:['NGC 4594'], sub:'galaxy', cat:'galaxies', ra:12.66651, dec:-11.6231, d:29500000, size:49000, color:'#e0dccb', tilt:0.05, flat:0.28,
    desc:'Seen almost exactly edge-on, with a brilliant bulge cut by a sharp dust lane — hence the hat.',
    stats:{ 'Type':'Lenticular / spiral', 'Distance':'29.5 million ly', 'Diameter':'≈49,000 ly' } },
  { id:'m87', name:'M87', links:['m87star'], aliases:['Virgo A', 'NGC 4486', 'Messier 87'], sub:'galaxy', cat:'galaxies', ra:12.5137, dec:12.391, d:53500000, size:132000, color:'#ece6d8', tilt:0, flat:0.9,
    desc:'A giant elliptical galaxy whose central black hole — 6.5 billion solar masses — was the first ever photographed, in 2019.',
    stats:{ 'Type':'Giant elliptical', 'Distance':'53.5 million ly', 'Central black hole':'6.5 billion Suns', 'First imaged':'10 April 2019' } },
  { id:'cena', name:'Centaurus A', aliases:['NGC 5128'], sub:'galaxy', cat:'galaxies', ra:13.42434, dec:-43.0191, d:13000000, size:60000, color:'#ded6c6', tilt:0.9, flat:0.8,
    desc:'The nearest active galaxy, split by a thick dust lane left over from a collision, and firing jets of plasma a million light years long.',
    stats:{ 'Type':'Lenticular, active', 'Distance':'13 million ly', 'Radio jets':'≈1 million ly' } },

  /* --- Nebulae --- */
  { id:'m42', name:'Orion Nebula', sub:'nebula', cat:'nebulae', ra:5.5881, dec:-5.391, d:1344, size:24, color:'#8fb6e8', color2:'#e08a6a',
    desc:'The closest region of massive star formation, and the middle "star" of Orion\'s sword. Around a thousand young stars are taking shape inside it right now.',
    stats:{ 'Type':'H II region / stellar nursery', 'Distance':'1,344 ly', 'Diameter':'24 ly', 'Age':'≈3 million years' } },
  { id:'m57', name:'Ring Nebula', sub:'planetary', cat:'nebulae', ra:18.8935, dec:33.029, d:2570, size:2.6, color:'#e8a24d', color2:'#7fc7e8',
    desc:'A dying Sun-like star that has thrown off its outer layers, leaving a glowing barrel of gas we happen to be looking straight down. The white dwarf core sits at the centre.',
    stats:{ 'Type':'Planetary nebula', 'Distance':'2,570 ly', 'Diameter':'2.6 ly', 'Expanding at':'≈20 km/s' } },
  { id:'m8', name:'Lagoon Nebula', sub:'nebula', cat:'nebulae', ra:18.0606, dec:-24.383, d:4100, size:55, color:'#e0708f', color2:'#8fa8e0',
    desc:'A vast glowing cloud in Sagittarius, one of only two star-forming nebulae faintly visible to the naked eye from mid-northern latitudes.',
    stats:{ 'Type':'H II region', 'Distance':'4,100 ly', 'Diameter':'≈55 ly' } },
  { id:'m16', name:'Eagle Nebula', sub:'nebula', cat:'nebulae', ra:18.3128, dec:-13.792, d:5700, size:70, color:'#c48fd0', color2:'#e0a070',
    desc:'Home of the Pillars of Creation — towers of cold gas several light years tall, being eaten away by radiation from the young stars they helped create.',
    stats:{ 'Type':'H II region', 'Distance':'5,700 ly', 'Diameter':'≈70 ly', 'Famous for':'Pillars of Creation' } },
  { id:'m1', name:'Crab Nebula', sub:'supernova', cat:'nebulae', ra:5.5755, dec:22.015, d:6200, size:11, color:'#d88f6a', color2:'#7fd0d8',
    desc:'The wreckage of a star seen exploding in 1054 AD. At its heart a neutron star spins thirty times a second, lighting the whole cloud.',
    stats:{ 'Type':'Supernova remnant', 'Distance':'6,200 ly', 'Diameter':'11 ly', 'Exploded':'seen 4 July 1054', 'Pulsar spin':'30 times per second' } },
  { id:'m27', name:'Dumbbell Nebula', sub:'planetary', cat:'nebulae', ra:19.9935, dec:22.721, d:1360, size:2.9, color:'#7fd0a8', color2:'#e0908f',
    desc:'The first planetary nebula ever discovered, in 1764, and one of the brightest in the sky.',
    stats:{ 'Type':'Planetary nebula', 'Distance':'1,360 ly', 'Diameter':'≈2.9 ly' } },
  { id:'helix', name:'Helix Nebula', sub:'planetary', cat:'nebulae', ra:22.4942, dec:-20.837, d:655, size:2.9, color:'#6fc0e0', color2:'#e08a7a',
    desc:'The closest bright planetary nebula — a dying star\'s shells seen face-on, sometimes nicknamed the Eye of God.',
    stats:{ 'Type':'Planetary nebula', 'Distance':'655 ly', 'Diameter':'≈2.9 ly' } },
  { id:'carinanebula', name:'Carina Nebula', sub:'nebula', cat:'nebulae', ra:10.7517, dec:-59.867, d:7600, size:410, color:'#e09070', color2:'#9fb0e8',
    desc:'One of the largest star-forming regions known, covering four times as much sky as the Orion Nebula and containing the unstable supergiant Eta Carinae.',
    stats:{ 'Type':'H II region', 'Distance':'≈7,600 ly', 'Diameter':'≈410 ly' } },
  { id:'rosette', name:'Rosette Nebula', sub:'nebula', cat:'nebulae', ra:6.5578, dec:4.950, d:5200, size:130, color:'#e0798f', color2:'#a0b8e0',
    desc:'A great flower of hydrogen with a hole blown through the middle by the winds of the young cluster inside it.',
    stats:{ 'Type':'H II region', 'Distance':'5,200 ly', 'Diameter':'≈130 ly' } },
  /* The North America / Pelican complex: one H II region (Sh2-117 / W80) at the Gaia distance of Kuhn et al. 2020 (795 pc);
     sizes are worked out from the catalogue angular sizes (Steinicke 120' x 100'; Lynds 60' x 50') and labelled as such */
  { id:'ngc7000', name:'North America Nebula', also:'NGC 7000 · Caldwell 20', aliases:['NGC7000','Caldwell 20','C20','Sh2-117','Cygnus Wall'], links:['pelican'], sub:'nebula', cat:'nebulae', ra:20.9797, dec:44.3300, d:2590, arcmin:120, color:'#d8798f', color2:'#8fb0e0',
    desc:'The eastern half of a huge cloud of glowing hydrogen in Cygnus, whose continent-like outline is drawn by the dark foreground clouds L933 and L935, the "Gulf of Mexico" and "Atlantic". The whole region is lit mainly by a single hidden star, the Bajamar Star, found only in 2005 behind ten magnitudes of dust just off the "Florida" coast: the only star of a type earlier than O4 known within a kiloparsec, about 3,300 light years.',
    stats:{ 'Type':'H II region (Sh2-117, shared with the Pelican Nebula)', 'Lit by':'the Bajamar Star, found in 2005 and since shown to be an O3.5 + O8 binary', 'Young stars':'≈ 2,000 candidates in the complex (Spitzer)', 'Found':'William Herschel, 1786; photographed and named by Max Wolf in the 1890s' } },
  { id:'pelican', name:'Pelican Nebula', also:'IC 5070', aliases:['IC5070','IC 5070','IC 5067','Sh2-117'], links:['ngc7000'], sub:'nebula', cat:'nebulae', ra:20.8500, dec:44.3667, d:2590, arcmin:60, color:'#d8798f', color2:'#8fb0e0',
    desc:'The western half of the same giant cloud of glowing hydrogen as the North America Nebula, split from it on the sky by the dark lane L933/L935. Its bright edge is an ionisation front being eaten into by ultraviolet light from the region\'s hidden O stars, chiefly the Bajamar Star, though a candidate O star in the Pelican\'s neck may do much of the work, and jets such as HH 555 shoot from the tips of the pillars where new stars are forming.',
    stats:{ 'Type':'H II region (Sh2-117, shared with the North America Nebula)', 'Lit by':'mainly the hidden Bajamar Star; an O-star candidate in the Pelican\'s neck may light its rim', 'Star formation':'jets from the pillar tips (HH 555); ≈ 2,000 young-star candidates in the complex', 'Found':'photographed by Max Wolf, 1891; catalogued from Espin\'s 1899 observation' } },
  /* IC 1396 and its Elephant's Trunk, at the Gaia DR3 distance of Trumpler 37 (Das et al. 2023, 917 pc) */
  { id:'ic1396', name:'IC 1396', also:'Sh2-131', aliases:['IC1396','Sh2-131','Trumpler 37'], links:['elephanttrunk'], sub:'nebula', cat:'nebulae', ra:21.6497, dec:57.5139, d:2990, arcmin:170, color:'#d8798f', color2:'#8fb0e0',
    desc:'A classic H II region: a roughly circular bubble of glowing hydrogen in Cepheus nearly three degrees across, blown and lit by the O-star system HD 206267 at the centre of the young cluster Trumpler 37. Its rim is studded with more than twenty bright-rimmed globules being eroded by the star, the Elephant\'s Trunk the most famous of them, and the red supergiant Mu Cephei, Herschel\'s Garnet Star, sits on its northern edge.',
    stats:{ 'Type':'H II region', 'Lit by':'HD 206267, an O6.5 multiple star', 'Cluster':'Trumpler 37: about 1,200 Gaia members, a few million years old (estimates run from about 1.5 to 4 million years)', 'Found':'E. E. Barnard, 1893' } },
  /* position = the Lynds LBN 452 centre of the trunk; SIMBAD's IC 1396A is a rounded quality-E position 4' away */
  { id:'elephanttrunk', name:'Elephant\'s Trunk Nebula', also:'IC 1396A', aliases:['IC1396A','IC 1396A','Elephant Trunk','vdB 142','LBN 452'], links:['ic1396'], sub:'nebula', cat:'nebulae', ra:21.5923, dec:57.3908, d:2990, arcmin:14, sizeLabel:'Length', sizeNote:'worked out from the catalogued length of the trunk (Lynds 452, 14′) and its distance; behind the tail, fainter globules and rims extend over more than half a degree, over 25 light years at this distance', color:'#c06a7a', color2:'#5a4a58',
    desc:'A dark, comet-shaped pillar of dust and gas in Cepheus, lit along its eastern rim and slowly eroded by the O-type multiple star HD 206267 at the heart of the surrounding nebula IC 1396. In 2003 Spitzer\'s infrared cameras saw through the dust and found a litter of newborn protostars inside it, mostly along its bright rim; the hollow "eye" at its head was blown clear by a pair of young stars that formed there.',
    stats:{ 'Type':'Dark globule with a bright rim, inside the H II region IC 1396', 'Eroded by':'HD 206267, an O6.5 multiple star some 15′ to the east, roughly 13–15 light years away in projection', 'Star formation':'protostars found by Spitzer in 2003; inside its head is a hollow cavity about a light year across', 'Fate':'should be evaporated away in about 2 million years' } },
  { id:'horsehead', name:'Horsehead Nebula', sub:'nebula', cat:'nebulae', ra:5.6811, dec:-2.458, d:1375, size:3.5, color:'#c06a7a', color2:'#5a4a58',
    desc:'A pillar of cold dust silhouetted against glowing hydrogen behind it — one of the most recognisable shapes in the sky.',
    stats:{ 'Type':'Dark nebula', 'Distance':'1,375 ly', 'Diameter':'≈3.5 ly' } },
  { id:'m20', name:'Trifid Nebula', sub:'nebula', cat:'nebulae', ra:18.0453, dec:-23.030, d:5200, size:42, color:'#d87f9f', color2:'#7fa0e0',
    desc:'Three nebulae in one: glowing pink hydrogen, blue reflected starlight, and dark dust lanes cutting it into thirds.',
    stats:{ 'Type':'H II + reflection + dark', 'Distance':'5,200 ly', 'Diameter':'≈42 ly' } },

  /* --- Globular clusters --- */
  { id:'m13', name:'Hercules Globular Cluster', also:'M 13 · NGC 6205', aliases:['M13','NGC 6205','Hercules Cluster','Great Globular Cluster in Hercules','Great Hercules Cluster'],
    sub:'globular', cat:'clusters', ra:16.6948, dec:36.4599, d:24200, arcmin:20, mag:5.8, con:'Hercules', color:'#ffe9c8',
    desc:'The Great Globular Cluster in Hercules: one of the brightest globulars in northern skies, found by Edmond Halley in 1714 and just visible to the naked eye on a dark night. In 1974 the Arecibo radio telescope beamed a deliberate message toward it, the Arecibo message, which will take about 25,000 years to arrive.',
    stats:{ 'Mass':'≈ 480,000 Suns', 'Age':'≈ 12 billion years', 'Discovered':'Edmond Halley, 1714' } },
  { id:'omegacen', name:'Omega Centauri', aliases:['NGC 5139'], sub:'globular', cat:'clusters', ra:13.4463, dec:-47.479, d:17700, size:150, color:'#ffeed2',
    desc:'The largest globular cluster orbiting the Milky Way — ten million stars, and quite possibly the stripped core of a swallowed dwarf galaxy.',
    stats:{ 'Type':'Globular cluster', 'Distance':'17,700 ly', 'Diameter':'≈150 ly', 'Stars':'≈10 million' } },
  { id:'47tuc', name:'47 Tucanae', sub:'globular', cat:'clusters', ra:0.4010, dec:-72.081, d:13000, size:120, color:'#ffe8c0',
    desc:'The second-brightest globular cluster, with a core so crowded that stars collide and merge there.',
    stats:{ 'Type':'Globular cluster', 'Distance':'13,000 ly', 'Diameter':'≈120 ly' } },
  { id:'m22', name:'M 22', sub:'globular', cat:'clusters', ra:18.6065, dec:-23.904, d:10600, size:97, color:'#ffe6c4',
    desc:'One of the nearest globular clusters, and one of the first ever found.',
    stats:{ 'Type':'Globular cluster', 'Distance':'10,600 ly', 'Diameter':'≈97 ly' } },
  { id:'m5', name:'M 5', sub:'globular', cat:'clusters', ra:15.3092, dec:2.081, d:24500, size:165, color:'#ffe9c9',
    desc:'One of the oldest globulars known, at roughly 13 billion years — nearly as old as the universe.',
    stats:{ 'Type':'Globular cluster', 'Distance':'24,500 ly', 'Age':'≈13 billion years' } },
  { id:'m3', name:'M 3', sub:'globular', cat:'clusters', ra:13.7031, dec:28.377, d:33900, size:180, color:'#ffe7c6',
    desc:'Half a million stars, and an unusually rich hunting ground for variable stars.',
    stats:{ 'Type':'Globular cluster', 'Distance':'33,900 ly', 'Stars':'≈500,000' } },
  { id:'m4', name:'M 4', sub:'globular', cat:'clusters', ra:16.3934, dec:-26.526, d:7200, size:75, color:'#ffe4bd',
    desc:'The closest globular cluster to us, containing some of the oldest white dwarfs ever measured.',
    stats:{ 'Type':'Globular cluster', 'Distance':'7,200 ly', 'Diameter':'≈75 ly' } },
  { id:'m2', name:'M 2', also:'NGC 7089', aliases:['M2','NGC 7089'], sub:'globular', cat:'clusters', ra:21.5575, dec:-0.8233, d:38100, arcmin:16, mag:6.5, con:'Aquarius', color:'#ffe8c8',
    desc:'A rich, slightly elliptical globular cluster in Aquarius, and the first of its kind to enter Messier\'s catalogue. It appears to be a survivor of the Gaia-Enceladus dwarf galaxy that merged with the Milky Way, and Gaia has traced a long tidal stream of stars trailing behind it.',
    stats:{ 'Mass':'≈ 620,000 Suns', 'Age':'≈ 11.75 billion years', 'Discovered':'Jean-Dominique Maraldi, 1746' } },

  /* --- Open clusters --- */
  { id:'m45', name:'Pleiades', sub:'open', cat:'clusters', ra:3.7900, dec:24.117, d:444, size:13, color:'#bcd2ff',
    desc:'The Seven Sisters — hot young blue stars still wrapped in wisps of dust they are drifting through. Recognised by almost every culture on Earth.',
    stats:{ 'Type':'Open cluster', 'Distance':'444 ly', 'Diameter':'≈13 ly', 'Age':'≈100 million years', 'Stars':'over 1,000' } },
  { id:'hyades', name:'Hyades', sub:'open', cat:'clusters', ra:4.4700, dec:15.870, d:153, size:33, color:'#ffe0b8',
    desc:'The nearest open cluster, forming the V-shaped face of Taurus. Aldebaran appears among its stars but is only half as far away.',
    stats:{ 'Type':'Open cluster', 'Distance':'153 ly', 'Age':'≈625 million years' } },
  { id:'m44', name:'Beehive Cluster', sub:'open', cat:'clusters', ra:8.6700, dec:19.667, d:577, size:23, color:'#dfe6ff',
    desc:'A hazy patch to the naked eye that Galileo resolved into forty stars with his first telescope.',
    stats:{ 'Type':'Open cluster', 'Distance':'577 ly', 'Stars':'≈1,000' } },
  { id:'m7', name:'Ptolemy Cluster', sub:'open', cat:'clusters', ra:17.8967, dec:-34.793, d:980, size:25, color:'#e8ecff',
    desc:'Recorded by Ptolemy in 130 AD, which makes it one of the oldest documented deep-sky objects.',
    stats:{ 'Type':'Open cluster', 'Distance':'980 ly', 'First recorded':'130 AD' } },
  { id:'m6', name:'Butterfly Cluster', sub:'open', cat:'clusters', ra:17.6714, dec:-32.253, d:1600, size:12, color:'#dde6ff',
    desc:'Its brighter stars trace the outline of a butterfly with open wings.',
    stats:{ 'Type':'Open cluster', 'Distance':'1,600 ly' } },
  { id:'jewelbox', name:'Jewel Box', sub:'open', cat:'clusters', ra:12.8936, dec:-60.348, d:6440, size:20, color:'#cfe0ff',
    desc:'A striking contrast of blue supergiants around one red one, near the Southern Cross.',
    stats:{ 'Type':'Open cluster', 'Distance':'6,440 ly' } },
  { id:'doublecluster', name:'Double Cluster', typeName:'Open cluster pair', sizeLabel:'Span', sizeNote:'end to end across the pair, worked out from its apparent size of 1° and its distance', also:'NGC 869 & 884 · Caldwell 14', aliases:['C14','Caldwell 14','NGC 869','NGC 884','h and chi Persei','h Persei','chi Persei','Sword Handle'], sub:'open', cat:'clusters', ra:2.3428, dec:57.1400, d:7460, arcmin:60, con:'Perseus', color:'#d8e4ff',
    desc:'Two rich, very young star clusters side by side in Perseus, close enough in space to be a true pair, and together visible to the naked eye as a hazy patch between Perseus and Cassiopeia. Known since Hipparchus recorded them around 130 BC, the pair splits cleanly in binoculars into two swarms of hot blue stars sprinkled with a few red supergiants.',
    stats:{ 'Magnitude':'4.3 and 4.4', 'Apparent size':'≈ 1° for the pair, ≈ 30′ each', 'Member stars (Gaia)':'≈ 690', 'Deep survey':'≈ 5,000 stars near the two cores', 'Age':'≈ 13–14 million years', 'Recorded':'Hipparchus, about 130 BC' } },

  /* --- Caldwell clusters (distances: Hunt & Reffert 2023 for open clusters, Baumgardt & Vasiliev 2021 for globulars) --- */
  { id:'c13', name:'Owl Cluster', also:'NGC 457 · Caldwell 13', aliases:['C13','Caldwell 13','NGC 457','E.T. Cluster','ET Cluster','Dragonfly Cluster','Kachina Doll Cluster','Phi Cassiopeiae Cluster'], sub:'open', cat:'clusters', ra:1.3262, dec:58.2757, d:9130, arcmin:13, mag:6.4, con:'Cassiopeia', color:'#dbe6ff',
    desc:'A bright, young open cluster in Cassiopeia whose two brightest stars form the eyes of the Owl, or of E.T. phoning home, with chains of fainter stars for the outstretched arms. Gaia places its roughly 850 members about 9,100 light years away, though whether the brilliant supergiant Phi Cassiopeiae truly belongs to the cluster is still debated.',
    stats:{ 'Member stars (Gaia)':'≈ 850', 'Age':'≈ 20–25 million years', 'The eyes':'Phi Cas (mag 5.0) and HD 7902 (mag 7.0)', 'Discovered':'William Herschel, 1780' } },
  { id:'c8', name:'NGC 559', also:'Caldwell 8', aliases:['C8','Caldwell 8','Ghost\'s Goblet'], sub:'open', cat:'clusters', ra:1.4926, dec:63.3043, d:9040, arcmin:7, mag:9.5, con:'Cassiopeia', color:'#dbe6ff',
    desc:'A compact, rather faint open cluster in Cassiopeia whose central knot of 12th-magnitude stars reminded Stephen O\'Meara of a jewelled goblet fading away, so he called it the Ghost\'s Goblet. Gaia measurements put it about 9,000 light years away and only a few hundred million years old, much younger than older guidebooks suggested.',
    stats:{ 'Member stars (Gaia)':'≈ 890', 'Age':'≈ 220–260 million years', 'Variable stars':'70 in its field, 30 members', 'Discovered':'William Herschel, 1787' } },
  { id:'c10', name:'Lawnmower Cluster', also:'NGC 663 · Caldwell 10', aliases:['C10','Caldwell 10','NGC 663','Horseshoe Cluster','Letter S Cluster'], sub:'open', cat:'clusters', ra:1.7690, dec:61.1983, d:8700, arcmin:15, mag:7.1, con:'Cassiopeia', color:'#dbe6ff',
    desc:'A rich, young open cluster in Cassiopeia, part of the same Cassiopeia OB8 star-forming complex as nearby M 103, about 8,700 light years away in the Perseus Arm. It is famous for its many Be stars, hot B-type stars spinning so fast they throw off disks of gas, and with a mass near 5,300 Suns it may be the most massive cluster in that arm.',
    stats:{ 'Member stars (Gaia)':'≈ 1,100', 'Age':'≈ 22–28 million years', 'Be stars':'27 among its 308 B-type stars', 'Discovered':'Caroline Herschel, 1783' } },
  { id:'c1', name:'Polarissima Cluster', also:'NGC 188 · Caldwell 1', aliases:['C1','Caldwell 1','NGC 188','Polarissima'], sub:'open', cat:'clusters', ra:0.7891, dec:85.2515, d:5940, arcmin:14, mag:8.1, con:'Cepheus', color:'#dbe6ff',
    desc:'One of the oldest open clusters known, sitting only a few degrees from the north celestial pole, which earns it the first slot in the Caldwell catalogue and the nickname Polarissima. Its great age is possible because it orbits about 2,300 light years above the plane of the galaxy, out of reach of the tides that normally scatter open clusters long before they grow this old; three quarters of its blue stragglers turn out to be binary stars.',
    stats:{ 'Member stars (Gaia)':'≈ 1,300', 'Age':'≈ 6.4–7.8 billion years', 'Above the galactic disc':'≈ 2,300 ly', 'Discovered':'John Herschel, 1831' } },
  { id:'c28', name:'NGC 752', also:'Caldwell 28', aliases:['C28','Caldwell 28'], sub:'open', cat:'clusters', ra:1.9440, dec:37.7930, d:1410, arcmin:60, mag:5.7, con:'Andromeda', color:'#dbe6ff',
    desc:'A large, sparse and unusually old open cluster in Andromeda, spread over two full-Moon widths and easy to sweep up in binoculars. Gaia has shown that it is slowly coming apart, trailing long tails of escaped stars along its orbit around the galaxy; only a few hundred Suns\' worth of stars remain in its core.',
    stats:{ 'Member stars (Gaia)':'≈ 440', 'Age':'≈ 1.3 billion years', 'Tidal tails':'more than 850 ly tip to tip', 'Discovered':'William & Caroline Herschel, 1783 (possibly Hodierna, before 1654)' } },
  { id:'c16', name:'NGC 7243', also:'Caldwell 16', aliases:['C16','Caldwell 16'], sub:'open', cat:'clusters', ra:22.2545, dec:49.8250, d:2820, arcmin:21, mag:6.4, con:'Lacerta', color:'#dbe6ff',
    desc:'A loose, scattered open cluster in the small constellation Lacerta, bright enough for binoculars and set against the rich Milky Way near Cepheus. A dedicated search for planets among its stars turned up dozens of eclipsing and pulsating variables and one transit candidate.',
    stats:{ 'Member stars (Gaia)':'≈ 500', 'Age':'≈ 100–250 million years', 'Mass':'≈ 1,200 Suns', 'Discovered':'William Herschel, 1788' } },
  { id:'c37', name:'NGC 6885', also:'Caldwell 37', aliases:['C37','Caldwell 37','NGC 6882','20 Vulpeculae Cluster'], sub:'open', cat:'clusters', ra:20.2003, dec:26.4780, d:5040, arcmin:7, mag:8.1, con:'Vulpecula', color:'#dbe6ff',
    desc:'A loose knot of faint stars around the bright blue star 20 Vulpeculae, which Gaia shows is a foreground star about a thousand light years away; the cluster behind it lies roughly five thousand light years off, dimmed by nearly two magnitudes of dust. Herschel logged it on two consecutive nights in 1784, so it carries two NGC numbers, and catalogues still disagree about which stars belong to it.',
    stats:{ 'Magnitude':'8.1 (5.7 with 20 Vul in front)', 'Member stars (Gaia)':'≈ 250', 'Age':'≈ 70 million years (45–110)', 'Discovered':'William Herschel, 1784' } },
  { id:'c42', name:'NGC 7006', also:'Caldwell 42', aliases:['C42','Caldwell 42'], sub:'globular', cat:'clusters', ra:21.0248, dec:16.1873, d:128000, arcmin:2.8, mag:10.6, con:'Delphinus', color:'#ffe8c6',
    desc:'A remote, compact globular cluster in Delphinus, catalogued by William Herschel, that lies far out in the Milky Way\'s halo at about five times the Sun\'s distance from the galactic centre. Its highly eccentric orbit suggests it was born in a small galaxy that the Milky Way later swallowed.',
    stats:{ 'Mass':'≈ 130,000 Suns', 'Age':'≈ 12.25 billion years', 'Orbit reaches':'≈ 330,000 ly from the galactic centre' } },
  { id:'c47', name:'NGC 6934', also:'Caldwell 47', aliases:['C47','Caldwell 47'], sub:'globular', cat:'clusters', ra:20.5698, dec:7.4045, d:51300, arcmin:5.9, mag:8.8, con:'Delphinus', color:'#ffe8c6',
    desc:'A bright, moderately concentrated globular cluster in Delphinus, first spotted by William Herschel in 1785, that swings through the galactic halo on a steeply tilted and highly eccentric orbit. It is rich in RR Lyrae variable stars and shows the star-to-star chemical differences of a so-called Type II globular.',
    stats:{ 'Mass':'≈ 150,000 Suns', 'Age':'≈ 11.75 billion years', 'Variable stars':'85 in its field, 79 of them RR Lyrae', 'Discovered':'William Herschel, 1785' } },

  /* ---- The rest of the Messier catalogue (M1-M110 now complete) ----
     Positions J2000. Angular sizes and distances are catalogue values;
     galaxy distances in particular carry real uncertainty. ---- */
  { id:'m9', name:'M 9', sub:'globular', cat:'clusters', ra:17.32, dec:-18.52, d:25800, arcmin:12, mag:7.7, con:'Ophiuchus', color:'#ffe8c6',
    desc:'A globular hugging the galactic bulge, dimmed by the dust lying between us and it.' },
  { id:'m10', name:'M 10', sub:'globular', cat:'clusters', ra:16.952, dec:-4.1, d:14300, arcmin:20, mag:6.6, con:'Ophiuchus', color:'#ffe8c6',
    desc:'One of the brighter globulars, roughly 16 light years across at its dense core.' },
  { id:'m11', name:'Wild Duck Cluster', sub:'open', cat:'clusters', ra:18.852, dec:-6.27, d:6200, arcmin:14, mag:6.3, con:'Scutum', color:'#dbe6ff',
    desc:'One of the richest open clusters known — its brighter stars form a V, like a flight of ducks.' },
  { id:'m12', name:'M 12', sub:'globular', cat:'clusters', ra:16.787, dec:-1.95, d:15700, arcmin:16, mag:6.7, con:'Ophiuchus', color:'#ffe8c6',
    desc:'A loose globular that appears to have been stripped of much of its low-mass population by the galaxy.' },
  { id:'m14', name:'M 14', sub:'globular', cat:'clusters', ra:17.627, dec:-3.25, d:30300, arcmin:11, mag:7.6, con:'Ophiuchus', color:'#ffe8c6',
    desc:'A distant globular holding several hundred thousand stars.' },
  { id:'m15', name:'Great Pegasus Cluster', also:'M 15 · NGC 7078', aliases:['M15','NGC 7078','Pegasus Cluster'], sub:'globular', cat:'clusters', ra:21.4995, dec:12.1670, d:34900, arcmin:18, mag:6.2, con:'Pegasus', color:'#ffe8c6',
    desc:'One of the densest globular clusters in the Milky Way: its core has collapsed into a tight central cusp that may hide a mid-sized black hole. It was the first globular found to hold a planetary nebula, Pease 1, and it has a rich population of pulsars, including one in orbit with another neutron star.',
    stats:{ 'Mass':'≈ 520,000 Suns', 'Age':'≈ 12.75 billion years', 'Pulsars known':'15' } },
  { id:'m17', name:'Omega Nebula', sub:'nebula', cat:'nebulae', ra:18.347, dec:-16.18, d:5500, arcmin:11, mag:6.0, con:'Sagittarius', color:'#dc8296', color2:"#8fb0e0",
    desc:'Also called the Swan. One of the brightest star-forming regions in the galaxy.' },
  { id:'m18', name:'M 18', sub:'open', cat:'clusters', ra:18.332, dec:-17.13, d:4900, arcmin:9, mag:7.5, con:'Sagittarius', color:'#dbe6ff',
    desc:'A small, young open cluster set against the Sagittarius star clouds.' },
  { id:'m19', name:'M 19', sub:'globular', cat:'clusters', ra:17.043, dec:-26.27, d:28700, arcmin:17, mag:6.8, con:'Ophiuchus', color:'#ffe8c6',
    desc:'Noticeably oval — flattened by the tidal pull of the nearby galactic centre.' },
  { id:'m21', name:'M 21', sub:'open', cat:'clusters', ra:18.077, dec:-22.5, d:4250, arcmin:13, mag:6.5, con:'Sagittarius', color:'#dbe6ff',
    desc:'A compact young cluster beside the Trifid Nebula.' },
  { id:'m23', name:'M 23', sub:'open', cat:'clusters', ra:17.947, dec:-19.02, d:2050, arcmin:27, mag:6.9, con:'Sagittarius', color:'#dbe6ff',
    desc:'A rich scattering of around 150 stars.' },
  { id:'m24', name:'Sagittarius Star Cloud', sub:'open', cat:'clusters', ra:18.282, dec:-18.5, d:10000, arcmin:90, mag:4.6, con:'Sagittarius', color:'#dbe6ff',
    desc:'Not a cluster but a window — a gap in the dust letting us see straight through to a distant arm of the Milky Way.' },
  { id:'m25', name:'M 25', sub:'open', cat:'clusters', ra:18.527, dec:-19.25, d:2000, arcmin:32, mag:4.6, con:'Sagittarius', color:'#dbe6ff',
    desc:'A bright, loose cluster visible to the naked eye under dark skies.' },
  { id:'m26', name:'M 26', sub:'open', cat:'clusters', ra:18.753, dec:-9.4, d:5000, arcmin:15, mag:8.0, con:'Scutum', color:'#dbe6ff',
    desc:'A modest cluster with a curious low-density region near its centre.' },
  { id:'m28', name:'M 28', sub:'globular', cat:'clusters', ra:18.409, dec:-24.87, d:17900, arcmin:11, mag:6.8, con:'Sagittarius', color:'#ffe8c6',
    desc:'A compact globular, and one of the few known to contain a millisecond pulsar.' },
  { id:'m29', name:'Cooling Tower Cluster', also:'M 29 · NGC 6913', aliases:['M29','NGC 6913','Cooling Tower'], sub:'open', cat:'clusters', ra:20.3961, dec:38.4867, d:5570, arcmin:7, mag:7.1, con:'Cygnus', color:'#dbe6ff',
    desc:'A small, bright knot of hot young B-type stars just south of Sadr in the heart of Cygnus, part of the Cygnus OB1 association; its brightest stars form what John Mallas called a stubby dipper. Thick interstellar dust dims it by about three magnitudes, which is why its distance stayed uncertain until Gaia parallaxes placed it well beyond the 4,000 light years in older guides.',
    stats:{ 'Member stars (Gaia)':'≈ 70', 'Age':'≈ 5–20 million years', 'Discovered':'Charles Messier, 1764' } },
  { id:'m30', name:'M 30', sub:'globular', cat:'clusters', ra:21.673, dec:-23.18, d:27100, arcmin:12, mag:7.7, con:'Capricornus', color:'#ffe8c6',
    desc:'A core-collapsed globular racing through the galaxy on a retrograde orbit.' },
  { id:'m32', name:'M 32', aliases:['NGC 221'], sub:'galaxy', cat:'galaxies', ra:0.71163, dec:40.8654, d:2490000, arcmin:8, mag:8.1, con:'Andromeda', color:'#e6e0d2', tilt:-0.02, flat:0.31,
    desc:'A compact dwarf elliptical orbiting Andromeda, its outer stars long since stripped away.' },
  { id:'m34', name:'Spiral Cluster', also:'M 34 · NGC 1039', aliases:['M34','NGC 1039'], sub:'open', cat:'clusters', ra:2.7032, dec:42.7220, d:1600, arcmin:35, mag:5.5, con:'Perseus', color:'#dbe6ff',
    desc:'A loose, nearby open cluster in Perseus whose brighter stars seem to curl outward in arms, which earned it the nickname Spiral Cluster. It is faintly visible to the naked eye from a dark site, breaks into dozens of stars in binoculars, and is a benchmark for dating stars by their spin: a five-month survey of its members gave an age of about 240 million years.',
    stats:{ 'Member stars (Gaia)':'≈ 1,100', 'Age':'≈ 200–250 million years', 'Discovered':'Probably Giovanni Hodierna, before 1654; Charles Messier, 1764' } },
  { id:'m35', name:'M 35', sub:'open', cat:'clusters', ra:6.148, dec:24.33, d:2800, arcmin:28, mag:5.3, con:'Gemini', color:'#dbe6ff',
    desc:'A large naked-eye cluster with the much older, more distant NGC 2158 beside it.' },
  { id:'m36', name:'M 36', sub:'open', cat:'clusters', ra:5.605, dec:34.13, d:4100, arcmin:12, mag:6.3, con:'Auriga', color:'#dbe6ff',
    desc:'The youngest of Auriga\'s three clusters, full of hot blue stars.' },
  { id:'m37', name:'M 37', sub:'open', cat:'clusters', ra:5.872, dec:32.55, d:4500, arcmin:24, mag:6.2, con:'Auriga', color:'#dbe6ff',
    desc:'The richest of the Auriga clusters, with over 500 members.' },
  { id:'m38', name:'M 38', sub:'open', cat:'clusters', ra:5.478, dec:35.85, d:4200, arcmin:21, mag:7.4, con:'Auriga', color:'#dbe6ff',
    desc:'An oblique cross of stars, with a yellow giant near its centre.' },
  { id:'m39', name:'M 39', also:'NGC 7092', aliases:['M39','NGC 7092','Pyramid Cluster'], sub:'open', cat:'clusters', ra:21.5259, dec:48.2469, d:965, arcmin:32, mag:4.6, con:'Cygnus', color:'#dbe6ff',
    desc:'A large, loose triangle of main-sequence stars in northern Cygnus, wider than the full Moon and just visible to the naked eye under dark skies. It is one of the closest clusters in Messier\'s catalogue, so binoculars or the lowest telescope power show it best.',
    stats:{ 'Member stars (Gaia)':'≈ 150', 'Age':'≈ 250–450 million years', 'Discovered':'Messier, 1764 (possibly Le Gentil, 1749)' } },
  { id:'m40', name:'Winnecke 4', sub:'open', cat:'clusters', ra:12.373, dec:58.08, d:510, arcmin:1, mag:9.6, con:'Ursa Major', color:'#dbe6ff',
    desc:'Messier\'s mistake — not a nebula at all, just two unrelated stars that happen to line up.' },
  { id:'m41', name:'M 41', sub:'open', cat:'clusters', ra:6.767, dec:-20.73, d:2300, arcmin:38, mag:4.5, con:'Canis Major', color:'#dbe6ff',
    desc:'A bright cluster just south of Sirius, possibly noted by Aristotle.' },
  { id:'m43', name:'De Mairan\'s Nebula', sub:'nebula', cat:'nebulae', ra:5.593, dec:-5.27, d:1600, arcmin:20, mag:9.0, con:'Orion', color:'#dc8296', color2:"#8fb0e0",
    desc:'A lobe of the Orion Nebula, separated from it by a dark lane of dust.' },
  { id:'m46', name:'M 46', sub:'open', cat:'clusters', ra:7.697, dec:-14.82, d:5400, arcmin:27, mag:6.1, con:'Puppis', color:'#dbe6ff',
    desc:'A rich cluster with a planetary nebula apparently inside it — a chance alignment.' },
  { id:'m47', name:'M 47', sub:'open', cat:'clusters', ra:7.61, dec:-14.48, d:1600, arcmin:30, mag:4.2, con:'Puppis', color:'#dbe6ff',
    desc:'A bright, coarse cluster of hot young stars beside its richer neighbour M 46.' },
  { id:'m48', name:'M 48', sub:'open', cat:'clusters', ra:8.228, dec:-5.75, d:1500, arcmin:54, mag:5.5, con:'Hydra', color:'#dbe6ff',
    desc:'A large scattered cluster that Messier recorded in the wrong place, leaving it \'lost\' for two centuries.' },
  { id:'m49', name:'M 49', sub:'galaxy', cat:'galaxies', ra:12.497, dec:8.0, d:56000000, arcmin:9, mag:8.4, con:'Virgo', color:'#e6e0d2', tilt:-1.05, flat:0.6,
    desc:'The brightest galaxy in the Virgo Cluster, and the first member ever discovered.' },
  { id:'m50', name:'M 50', sub:'open', cat:'clusters', ra:7.053, dec:-8.33, d:3200, arcmin:16, mag:5.9, con:'Monoceros', color:'#dbe6ff',
    desc:'A heart-shaped cluster of around 200 stars.' },
  { id:'m52', name:'Scorpion Cluster', also:'M 52 · NGC 7654', aliases:['M52','NGC 7654','Cassiopeia Salt-and-Pepper Cluster'], sub:'open', cat:'clusters', ra:23.4130, dec:61.5900, d:5120, arcmin:13, mag:7.3, con:'Cassiopeia', color:'#dbe6ff',
    desc:'A rich, compressed open cluster in Cassiopeia that Messier found in 1774 while tracking a comet passing nearby. A yellow giant marks its southwest edge, and the faint Bubble Nebula sits just beyond it in the same low-power field.',
    stats:{ 'Member stars (Gaia)':'≈ 1,200', 'Age':'≈ 60–160 million years', 'Mass':'≈ 1,200 Suns (brighter stars only)', 'Discovered':'Charles Messier, 1774' } },
  { id:'m53', name:'M 53', sub:'globular', cat:'clusters', ra:13.215, dec:18.17, d:58000, arcmin:13, mag:7.6, con:'Coma Berenices', color:'#ffe8c6',
    desc:'One of the more distant globulars from the galactic centre.' },
  { id:'m54', name:'M 54', sub:'globular', cat:'clusters', ra:18.918, dec:-30.48, d:87400, arcmin:12, mag:7.6, con:'Sagittarius', color:'#ffe8c6',
    desc:'Not ours at all — it belongs to the Sagittarius dwarf galaxy the Milky Way is swallowing.' },
  { id:'m55', name:'M 55', sub:'globular', cat:'clusters', ra:19.667, dec:-30.97, d:17600, arcmin:19, mag:6.3, con:'Sagittarius', color:'#ffe8c6',
    desc:'A large, loose globular that resolves into stars easily.' },
  { id:'m56', name:'M 56', also:'NGC 6779', aliases:['M56','NGC 6779'], sub:'globular', cat:'clusters', ra:19.2765, dec:30.1835, d:34000, arcmin:8.8, mag:8.3, con:'Lyra', color:'#ffe8c6',
    desc:'A loose, metal-poor globular cluster in Lyra, roughly halfway between Albireo and Gamma Lyrae, that Charles Messier found in 1779 while tracking a comet. Gaia measurements of its motion suggest it was brought into the Milky Way by the Gaia-Enceladus merger rather than forming here.',
    stats:{ 'Mass':'≈ 170,000 Suns', 'Age':'≈ 12.75 billion years', 'Discovered':'Charles Messier, 1779' } },
  { id:'m58', name:'M 58', sub:'spiral', cat:'galaxies', ra:12.628, dec:11.82, d:62000000, arcmin:6, mag:9.7, con:'Virgo', color:'#cdd8f0', tilt:0.33, flat:0.71,
    desc:'One of only four barred spirals in Messier\'s list.' },
  { id:'m59', name:'M 59', sub:'galaxy', cat:'galaxies', ra:12.7, dec:11.65, d:60000000, arcmin:5, mag:9.6, con:'Virgo', color:'#e6e0d2', tilt:0.98, flat:0.64,
    desc:'An elliptical in the Virgo Cluster whose core rotates opposite to the rest of it.' },
  { id:'m60', name:'M 60', aliases:['NGC 4649'], sub:'galaxy', cat:'galaxies', ra:12.728, dec:11.55, d:55000000, arcmin:7, mag:8.8, con:'Virgo', color:'#e6e0d2', tilt:-1.52, flat:0.57,
    desc:'A giant elliptical locked in a gravitational embrace with the spiral NGC 4647.' },
  { id:'m61', name:'M 61', sub:'spiral', cat:'galaxies', ra:12.365, dec:4.47, d:52500000, arcmin:6, mag:9.7, con:'Virgo', color:'#cdd8f0', tilt:-0.87, flat:0.5,
    desc:'A face-on barred spiral and an unusually productive supernova factory.' },
  { id:'m62', name:'M 62', sub:'globular', cat:'clusters', ra:17.02, dec:-30.11, d:22500, arcmin:15, mag:6.5, con:'Ophiuchus', color:'#ffe8c6',
    desc:'One of the most distorted globulars known, pulled out of shape near the galactic centre.' },
  { id:'m63', name:'Sunflower Galaxy', sub:'spiral', cat:'galaxies', ra:13.263, dec:42.03, d:29300000, arcmin:12, mag:8.6, con:'Canes Venatici', color:'#cdd8f0', tilt:0.42, flat:0.36,
    desc:'A flocculent spiral — its arms are patchy and feathered rather than sweeping.' },
  { id:'m64', name:'Black Eye Galaxy', sub:'spiral', cat:'galaxies', ra:12.945, dec:21.68, d:17300000, arcmin:10, mag:8.5, con:'Coma Berenices', color:'#cdd8f0', tilt:1.07, flat:0.89,
    desc:'A dark band of dust across its bright core, and gas in its outer disc that rotates backwards.' },
  { id:'m65', name:'M 65', sub:'spiral', cat:'galaxies', ra:11.315, dec:13.09, d:35000000, arcmin:8, mag:9.3, con:'Leo', color:'#cdd8f0', tilt:-1.43, flat:0.82,
    desc:'A tidy, tilted spiral, one of the Leo Triplet.' },
  { id:'m66', name:'M 66', sub:'spiral', cat:'galaxies', ra:11.337, dec:12.99, d:36000000, arcmin:9, mag:8.9, con:'Leo', color:'#cdd8f0', tilt:-0.78, flat:0.75,
    desc:'Its arms have been visibly warped by an encounter with its neighbours in the Leo Triplet.' },
  { id:'m67', name:'M 67', sub:'open', cat:'clusters', ra:8.855, dec:11.82, d:2700, arcmin:30, mag:6.1, con:'Cancer', color:'#dbe6ff',
    desc:'One of the oldest open clusters known, at around four billion years — about the Sun\'s age.' },
  { id:'m68', name:'M 68', sub:'globular', cat:'clusters', ra:12.658, dec:-26.74, d:33600, arcmin:11, mag:7.8, con:'Hydra', color:'#ffe8c6',
    desc:'A southern globular of roughly 100,000 stars.' },
  { id:'m69', name:'M 69', sub:'globular', cat:'clusters', ra:18.523, dec:-32.35, d:29700, arcmin:10, mag:7.6, con:'Sagittarius', color:'#ffe8c6',
    desc:'A metal-rich globular close to the galactic centre.' },
  { id:'m70', name:'M 70', sub:'globular', cat:'clusters', ra:18.72, dec:-32.29, d:29300, arcmin:8, mag:7.9, con:'Sagittarius', color:'#ffe8c6',
    desc:'A core-collapsed globular; comet Hale-Bopp was found right beside it in 1995.' },
  { id:'m71', name:'M 71', also:'NGC 6838', aliases:['M71','NGC 6838','Angelfish Cluster','Arrowhead Cluster'], sub:'globular', cat:'clusters', ra:19.8962, dec:18.7792, d:13000, arcmin:7.2, mag:8.2, con:'Sagitta', color:'#ffe8c6',
    desc:'A small, loose globular cluster in Sagitta, sometimes called the Angelfish Cluster, that astronomers long mistook for a rich open cluster; its stars are unusually metal-rich for a globular and it has no RR Lyrae variables at all. It sits beside the star 9 Sagittae and is an easy binocular target in the summer Milky Way.',
    stats:{ 'Mass':'≈ 38,000 Suns', 'Age':'≈ 11 billion years', 'Confirmed a globular':'1970s' } },
  { id:'m72', name:'M 72', also:'NGC 6981', aliases:['M72','NGC 6981'], sub:'globular', cat:'clusters', ra:20.8910, dec:-12.5373, d:54300, arcmin:6.6, mag:9.3, con:'Aquarius', color:'#ffe8c6',
    desc:'A faint, loosely concentrated globular cluster in western Aquarius, discovered by Pierre Méchain in 1780 and among the most distant of all the Messier globulars. Its orbit, measured with Gaia, ties it to the Helmi streams, the scattered remains of a dwarf galaxy swallowed by the Milky Way.',
    stats:{ 'Mass':'≈ 81,000 Suns', 'Age':'≈ 11.5 billion years', 'Variable stars':'49, of them 44 RR Lyrae', 'Discovered':'Pierre Méchain, 1780' } },
  { id:'m73', name:'M 73', sub:'open', cat:'clusters', ra:20.982, dec:-12.63, d:2000, arcmin:3, mag:9.0, con:'Aquarius', color:'#dbe6ff',
    desc:'Four unrelated stars in a chance asterism — no cluster at all.' },
  { id:'m74', name:'Phantom Galaxy', sub:'spiral', cat:'galaxies', ra:1.612, dec:15.78, d:32000000, arcmin:10, mag:9.4, con:'Pisces', color:'#cdd8f0', tilt:1.24, flat:0.79,
    desc:'A textbook face-on grand-design spiral, and notoriously hard to see for how bright it is listed.' },
  { id:'m75', name:'M 75', sub:'globular', cat:'clusters', ra:20.102, dec:-21.92, d:67500, arcmin:7, mag:8.5, con:'Sagittarius', color:'#ffe8c6',
    desc:'One of the most concentrated globulars, and among the most distant.' },
  { id:'m76', name:'Little Dumbbell', sub:'planetary', cat:'nebulae', ra:1.707, dec:51.58, d:2500, arcmin:3, mag:10.1, con:'Perseus', color:'#7fd0c0', color2:"#e0908f",
    desc:'A small, faint planetary nebula shaped like its larger namesake.' },
  { id:'m77', name:'M 77', aliases:['NGC 1068'], sub:'spiral', cat:'galaxies', ra:2.71131, dec:-0.0133, d:35000000, arcmin:7, mag:8.9, con:'Cetus', color:'#cdd8f0', tilt:0.04, flat:0.58,
    desc:'The archetypal Seyfert galaxy — a blazingly active core powered by a feeding black hole.' },
  { id:'m78', name:'M 78', sub:'nebula', cat:'nebulae', ra:5.778, dec:0.05, d:1600, arcmin:8, mag:8.3, con:'Orion', color:'#dc8296', color2:"#8fb0e0",
    desc:'The brightest reflection nebula in the sky, glowing with light scattered off dust.' },
  { id:'m79', name:'M 79', sub:'globular', cat:'clusters', ra:5.408, dec:-24.52, d:41000, arcmin:9, mag:8.6, con:'Lepus', color:'#ffe8c6',
    desc:'Oddly placed opposite the galactic centre — likely stolen from a passing dwarf galaxy.' },
  { id:'m80', name:'M 80', sub:'globular', cat:'clusters', ra:16.284, dec:-22.98, d:32600, arcmin:10, mag:7.9, con:'Scorpius', color:'#ffe8c6',
    desc:'A dense globular that produced a rare nova outburst in 1860.' },
  { id:'m81', name:'Bode\'s Galaxy', aliases:['NGC 3031'], sub:'spiral', cat:'galaxies', ra:9.92588, dec:69.0653, d:11800000, arcmin:27, mag:6.9, con:'Ursa Major', color:'#cdd8f0', tilt:-0.52, flat:0.3,
    desc:'A grand-design spiral with a supermassive black hole 70 million times the Sun\'s mass.' },
  { id:'m82', name:'Cigar Galaxy', sub:'galaxy', cat:'galaxies', ra:9.932, dec:69.68, d:11500000, arcmin:11, mag:8.4, con:'Ursa Major', color:'#e6e0d2', tilt:0.12, flat:0.83,
    desc:'A starburst galaxy, forming stars ten times faster than ours and blasting plumes of hot gas out both poles.' },
  { id:'m83', name:'Southern Pinwheel', sub:'spiral', cat:'galaxies', ra:13.617, dec:-29.87, d:15000000, arcmin:13, mag:7.5, con:'Hydra', color:'#cdd8f0', tilt:0.77, flat:0.76,
    desc:'A bright barred spiral seen face-on, and a prolific producer of supernovae.' },
  { id:'m84', name:'M 84', aliases:['NGC 4374'], sub:'galaxy', cat:'galaxies', ra:12.41771, dec:12.8870, d:60000000, arcmin:6, mag:9.1, con:'Virgo', color:'#e6e0d2', tilt:1.41, flat:0.69,
    desc:'A lenticular galaxy at the heart of Markarian\'s Chain.' },
  { id:'m85', name:'M 85', sub:'galaxy', cat:'galaxies', ra:12.423, dec:18.19, d:60000000, arcmin:7, mag:9.1, con:'Coma Berenices', color:'#e6e0d2', tilt:-1.08, flat:0.62,
    desc:'The northernmost member of the Virgo Cluster, showing signs of a past merger.' },
  { id:'m86', name:'M 86', sub:'galaxy', cat:'galaxies', ra:12.437, dec:12.95, d:52000000, arcmin:9, mag:8.9, con:'Virgo', color:'#e6e0d2', tilt:-0.44, flat:0.55,
    desc:'Approaching us at 244 km/s — it is falling through the Virgo Cluster toward us.' },
  { id:'m88', name:'M 88', sub:'spiral', cat:'galaxies', ra:12.533, dec:14.42, d:47000000, arcmin:7, mag:9.6, con:'Coma Berenices', color:'#cdd8f0', tilt:0.21, flat:0.48,
    desc:'A neat multi-armed spiral seen at a pleasing tilt.' },
  { id:'m89', name:'M 89', sub:'galaxy', cat:'galaxies', ra:12.595, dec:12.56, d:50000000, arcmin:5, mag:9.8, con:'Virgo', color:'#e6e0d2', tilt:0.86, flat:0.41,
    desc:'The most nearly spherical elliptical known, wrapped in a faint envelope of gas.' },
  { id:'m90', name:'M 90', sub:'spiral', cat:'galaxies', ra:12.613, dec:13.16, d:58700000, arcmin:9, mag:9.5, con:'Virgo', color:'#cdd8f0', tilt:1.5, flat:0.34,
    desc:'One of the few galaxies moving toward us, its gas stripped away by the cluster.' },
  { id:'m91', name:'M 91', sub:'spiral', cat:'galaxies', ra:12.59, dec:14.5, d:63000000, arcmin:5, mag:10.2, con:'Coma Berenices', color:'#cdd8f0', tilt:-0.99, flat:0.87,
    desc:'A barred spiral, and the faintest object in Messier\'s catalogue.' },
  { id:'m92', name:'M 92', also:'NGC 6341', aliases:['M92','NGC 6341'], sub:'globular', cat:'clusters', ra:17.2854, dec:43.1359, d:27700, arcmin:14, mag:6.4, con:'Hercules', color:'#ffe8c6',
    desc:'Hercules\' second globular cluster, often overlooked next to M 13 but only a little fainter, and among the most ancient and metal-poor star clusters in the Milky Way: a 2023 study put its age at 13.8 billion years, essentially as old as the universe. Every 26,000 years or so Earth\'s precessing axis points almost straight at it, making it a temporary pole cluster.',
    stats:{ 'Mass':'≈ 270,000 Suns', 'Age':'≈ 12.75 billion years (13.8 in a 2023 study)', 'Discovered':'Johann Bode, 1777' } },
  { id:'m93', name:'M 93', sub:'open', cat:'clusters', ra:7.743, dec:-23.87, d:3600, arcmin:22, mag:6.2, con:'Puppis', color:'#dbe6ff',
    desc:'A bright wedge-shaped cluster of about 80 stars.' },
  { id:'m94', name:'M 94', sub:'spiral', cat:'galaxies', ra:12.848, dec:41.12, d:16000000, arcmin:11, mag:8.2, con:'Canes Venatici', color:'#cdd8f0', tilt:0.94, flat:0.66,
    desc:'Ringed by a bright halo of newly forming stars.' },
  { id:'m95', name:'M 95', sub:'spiral', cat:'galaxies', ra:10.733, dec:11.7, d:32600000, arcmin:7, mag:9.7, con:'Leo', color:'#cdd8f0', tilt:-1.55, flat:0.59,
    desc:'A barred spiral with a striking ring of star formation around its core.' },
  { id:'m96', name:'M 96', sub:'spiral', cat:'galaxies', ra:10.78, dec:11.82, d:31000000, arcmin:7, mag:9.2, con:'Leo', color:'#cdd8f0', tilt:-0.91, flat:0.52,
    desc:'The brightest galaxy of the Leo I group, with visibly asymmetric arms.' },
  { id:'m97', name:'Owl Nebula', sub:'planetary', cat:'nebulae', ra:11.247, dec:55.02, d:2030, arcmin:3, mag:9.9, con:'Ursa Major', color:'#7fd0c0', color2:"#e0908f",
    desc:'Two dark hollows in the shell give it a pair of staring eyes.' },
  { id:'m98', name:'M 98', sub:'spiral', cat:'galaxies', ra:12.23, dec:14.9, d:44400000, arcmin:10, mag:10.1, con:'Coma Berenices', color:'#cdd8f0', tilt:0.38, flat:0.38,
    desc:'An edge-on spiral approaching us — unusual for a Virgo Cluster member.' },
  { id:'m99', name:'M 99', sub:'spiral', cat:'galaxies', ra:12.313, dec:14.42, d:50200000, arcmin:5, mag:9.9, con:'Coma Berenices', color:'#cdd8f0', tilt:1.03, flat:0.31,
    desc:'A face-on spiral with one arm clearly drawn out by a recent encounter.' },
  { id:'m100', name:'M 100', sub:'spiral', cat:'galaxies', ra:12.382, dec:15.82, d:55000000, arcmin:7, mag:9.3, con:'Coma Berenices', color:'#cdd8f0', tilt:-1.47, flat:0.84,
    desc:'One of the brightest spirals in the Virgo Cluster, used to help calibrate the expansion of the universe.' },
  { id:'m101', name:'Pinwheel Galaxy', sub:'spiral', cat:'galaxies', ra:14.053, dec:54.35, d:20900000, arcmin:29, mag:7.9, con:'Ursa Major', color:'#cdd8f0', tilt:-0.82, flat:0.77,
    desc:'A huge, sprawling face-on spiral nearly twice the width of the Milky Way.' },
  { id:'m102', name:'Spindle Galaxy', sub:'galaxy', cat:'galaxies', ra:15.108, dec:55.76, d:50000000, arcmin:5, mag:9.9, con:'Draco', color:'#e6e0d2', tilt:-0.17, flat:0.7,
    desc:'A lenticular seen exactly edge-on, cut by a clean dust lane.' },
  { id:'m103', name:'M 103', also:'NGC 581', aliases:['M103','NGC 581'], sub:'open', cat:'clusters', ra:1.5559, dec:60.6589, d:8240, arcmin:6, mag:7.4, con:'Cassiopeia', color:'#dbe6ff',
    desc:'A small, fan-shaped cluster in Cassiopeia and the final entry in Messier\'s original catalogue, added on Méchain\'s word in 1781. The bright foreground double star Struve 131 dominates the view, while a red giant glows at the cluster\'s heart among its hot blue members; it belongs to the same Cassiopeia OB8 complex in the Perseus Arm as NGC 663.',
    stats:{ 'Member stars (Gaia)':'≈ 210', 'Age':'≈ 15–30 million years', 'Discovered':'Pierre Méchain, 1781' } },
  { id:'m105', name:'M 105', sub:'galaxy', cat:'galaxies', ra:10.797, dec:12.58, d:32000000, arcmin:5, mag:9.3, con:'Leo', color:'#e6e0d2', tilt:1.12, flat:0.56,
    desc:'An elliptical harbouring a black hole of some 200 million solar masses.' },
  { id:'m106', name:'M 106', aliases:['NGC 4258'], sub:'spiral', cat:'galaxies', ra:12.31597, dec:47.3040, d:24700000, arcmin:19, mag:8.4, con:'Canes Venatici', color:'#cdd8f0', tilt:-1.38, flat:0.49,
    desc:'Its core drives strange extra arms of glowing gas, heated by a black hole devouring matter.' },
  { id:'m107', name:'M 107', sub:'globular', cat:'clusters', ra:16.542, dec:-13.05, d:20900, arcmin:13, mag:8.9, con:'Ophiuchus', color:'#ffe8c6',
    desc:'A loose globular threaded with dark obscuring regions.' },
  { id:'m108', name:'M 108', sub:'spiral', cat:'galaxies', ra:11.192, dec:55.67, d:46000000, arcmin:8, mag:10.0, con:'Ursa Major', color:'#cdd8f0', tilt:-0.09, flat:0.35,
    desc:'An edge-on barred spiral, mottled with dust and bright knots.' },
  { id:'m109', name:'M 109', sub:'spiral', cat:'galaxies', ra:11.96, dec:53.37, d:83500000, arcmin:7, mag:9.8, con:'Ursa Major', color:'#cdd8f0', tilt:0.56, flat:0.88,
    desc:'A barred spiral, the most distant galaxy Messier catalogued.' },
  { id:'m110', name:'M 110', sub:'galaxy', cat:'galaxies', ra:0.673, dec:41.69, d:2690000, arcmin:22, mag:8.5, con:'Andromeda', color:'#e6e0d2', tilt:1.21, flat:0.81,
    desc:'The other dwarf companion to Andromeda, unusual for a dwarf elliptical in containing dust and young stars.' },
  { id:'casA', name:'Cassiopeia A', sub:'supernova', cat:'nebulae', ra:23.3900, dec:58.8150, d:11000, arcmin:5, mag:8.4, con:'Cassiopeia',
    color:'#e0a07a', color2:'#7fc0d8',
    desc:'The youngest known supernova remnant in our galaxy, from a star that blew up around 1680. Oddly, almost nobody recorded seeing it — thick dust probably hid the explosion.',
    stats:{ 'Exploded':'≈1680, seen faintly if at all', 'Expanding at':'≈6,000 km/s',
            'Contains':'A neutron star at its centre' } },
  { id:'tychosnr', name:"Tycho's Supernova Remnant", sub:'supernova', cat:'nebulae', ra:0.4226, dec:64.1408, d:9800, arcmin:8, mag:8.0, con:'Cassiopeia',
    color:'#e09080', color2:'#8fb8e0',
    desc:'The wreckage of the star Tycho Brahe watched appear in 1572 — an event that helped break the ancient belief that the heavens never changed.',
    stats:{ 'Exploded':'seen November 1572', 'Type':'Type Ia supernova',
            'Observed by':'Tycho Brahe' } },
  { id:'keplersnr', name:"Kepler's Supernova Remnant", sub:'supernova', cat:'nebulae', ra:17.5117, dec:-21.4833, d:20000, arcmin:3, mag:9.5, con:'Ophiuchus',
    color:'#e0987a', color2:'#8fb0e0',
    desc:'The last supernova seen with the naked eye inside our own galaxy, in 1604. Nothing closer has been observed exploding in the four centuries since.',
    stats:{ 'Exploded':'seen October 1604', 'Observed by':'Johannes Kepler',
            'Note':'Last naked-eye Galactic supernova' } },
  { id:'sn1987a', name:'SN 1987A', sub:'supernova', cat:'nebulae', ra:5.5911, dec:-69.2697, d:168000, arcmin:1, mag:3.0, con:'Dorado',
    color:'#e8b088', color2:'#9fc8e8',
    desc:'The nearest supernova observed since 1604, in the Large Magellanic Cloud. Detectors on Earth caught its neutrinos three hours before the light arrived — the first time a star was seen collapsing from the inside.',
    stats:{ 'Exploded':'seen 23 February 1987', 'Location':'Large Magellanic Cloud',
            'Neutrinos detected':'3 hours before the light', 'Distance':'≈168,000 ly' } }
];



/* ---------------- Stellar remnants ----------------
   What stars leave behind. rKm is the true radius (a neutron star is a city;
   a stellar black hole's horizon is a small town), spinS the rotation period
   in seconds. Distances to Galactic remnants carry real uncertainty — several
   of these are known to a factor of two at best.
   sub: pulsar | neutron | magnetar | whitedwarf | stellarbh                 */
const REMNANTS = [
  /* --- Pulsars and neutron stars --- */
  { id:'crabpulsar', name:'Crab Pulsar', sub:'pulsar', ra:5.5756, dec:22.0145, d:6200,
    rKm:11, spinS:0.0335, mass:1.4, beams:true, color:'#a8d8ff',
    desc:'The collapsed core of the star seen exploding in 1054, sitting at the heart of the Crab Nebula. It spins 30 times a second, and the beam sweeping past us is what lights the whole nebula.',
    stats:{ 'Type':'Young pulsar', 'Spin':'30 times per second', 'Mass':'≈1.4 Suns',
            'Diameter':'≈22 km', 'Born':'supernova of 1054', 'Slowing by':'about 38 ns per day' } },
  { id:'velapulsar', name:'Vela Pulsar', sub:'pulsar', ra:8.5890, dec:-45.1764, d:959,
    rKm:11, spinS:0.0893, mass:1.4, beams:true, color:'#b0dcff',
    desc:'One of the brightest gamma-ray sources in the sky and the first pulsar tied firmly to a supernova remnant, which settled the argument about where neutron stars come from.',
    stats:{ 'Type':'Young pulsar', 'Spin':'11 times per second', 'Distance':'≈959 light years',
            'Age':'≈11,000 years' } },
  { id:'psr1919', name:'PSR B1919+21', sub:'pulsar', ra:19.3624, dec:21.8839, d:2300,
    rKm:11, spinS:1.3373, mass:1.4, beams:true, color:'#c0e0ff',
    desc:'The first pulsar ever found, spotted by Jocelyn Bell Burnell in 1967. The signal was so regular it was half-jokingly catalogued LGM-1, for "little green men", before a natural explanation was found.',
    stats:{ 'Type':'Pulsar', 'Spin':'once every 1.34 s', 'Discovered':'1967',
            'Originally labelled':'LGM-1' } },
  { id:'psr1257', name:'PSR B1257+12', sub:'pulsar', ra:13.0008, dec:12.6822, d:2300,
    rKm:11, spinS:0.00621, mass:1.4, beams:true, color:'#b8d8ff',
    desc:'A millisecond pulsar with three planets, found in 1992 — the first planets ever confirmed outside our solar system, orbiting the corpse of a star rather than a living one.',
    stats:{ 'Type':'Millisecond pulsar', 'Spin':'161 times per second',
            'Planets':'3, confirmed 1992', 'Note':'First exoplanets ever found' } },
  { id:'psr1913', name:'Hulse-Taylor Binary', sub:'pulsar', ra:19.2578, dec:16.1075, d:21000,
    rKm:11, spinS:0.0590, mass:1.44, beams:true, color:'#a8ccff',
    desc:'Two neutron stars orbiting each other. Their orbit is shrinking at exactly the rate general relativity predicts if the system radiates gravitational waves — the first evidence such waves exist, and a Nobel Prize in 1993.',
    stats:{ 'Type':'Binary pulsar', 'Spin':'17 times per second', 'Orbit':'7.75 hours',
            'Orbit shrinking by':'≈7 mm per day', 'Nobel Prize':'1993' } },
  { id:'geminga', name:'Geminga', sub:'neutron', ra:6.5650, dec:17.7703, d:815,
    rKm:11, spinS:0.2371, mass:1.4, beams:false, color:'#cfe4ff',
    desc:'A nearby neutron star that is bright in gamma rays but almost silent in radio — its beam misses us. It went unidentified for twenty years after its discovery.',
    stats:{ 'Type':'Radio-quiet neutron star', 'Spin':'once every 0.24 s',
            'Distance':'≈815 light years', 'Age':'≈340,000 years' } },
  { id:'psr0740', name:'PSR J0740+6620', sub:'pulsar', ra:7.6794, dec:66.3425, d:4600,
    rKm:12.4, spinS:0.00289, mass:2.08, beams:true, color:'#a0d0ff',
    desc:'One of the most massive neutron stars ever weighed — about two Suns squeezed inside 25 km. Any heavier and it would collapse into a black hole, which makes it a hard limit on how stiff nuclear matter can be.',
    stats:{ 'Type':'Massive millisecond pulsar', 'Mass':'≈2.08 Suns', 'Diameter':'≈25 km',
            'Spin':'346 times per second', 'Why it matters':'Constrains the neutron-star equation of state' } },
  { id:'rxj1856', name:'RX J1856.5-3754', sub:'neutron', ra:18.9432, dec:-37.9100, d:400,
    rKm:11, spinS:7.055, mass:1.4, beams:false, color:'#d8e8ff',
    desc:'The closest neutron star known, and one of the few whose bare surface we can see directly — no nebula, no companion, just a hot cinder about 400 light years away.',
    stats:{ 'Type':'Isolated neutron star', 'Distance':'≈400 light years',
            'Surface temp':'≈700,000 °C', 'Note':'Nearest known neutron star' } },
  { id:'psr1748', name:'PSR J1748-2446ad', sub:'pulsar', ra:17.8144, dec:-24.7800, d:18000,
    rKm:11, spinS:0.0013965, mass:1.4, beams:true, color:'#9ec8ff',
    desc:'The fastest-spinning object known: 716 rotations every second. Its equator moves at roughly a quarter the speed of light, close to the point where the star would tear itself apart.',
    stats:{ 'Type':'Millisecond pulsar', 'Spin':'716 times per second',
            'Equatorial speed':'≈24% of light speed', 'Location':'Cluster Terzan 5' } },

  /* --- Magnetars --- */
  { id:'sgr1806', name:'SGR 1806-20', sub:'magnetar', ra:18.1442, dec:-20.4111, d:28000,
    rKm:11, spinS:7.548, mass:1.4, beams:false, color:'#d8a0ff',
    desc:'A magnetar with the strongest magnetic field ever measured. In December 2004 it released a flare that was, for a fifth of a second, the brightest extrasolar event ever recorded — it disturbed Earth\'s ionosphere from tens of thousands of light years away.',
    stats:{ 'Type':'Magnetar (soft gamma repeater)', 'Magnetic field':'≈2 × 10¹⁵ gauss',
            'Giant flare':'27 December 2004', 'Distance':'≈28,000 ly (uncertain)',
            'Field strength':'≈10¹⁵ × Earth\'s' } },
  { id:'sgr1935', name:'SGR 1935+2154', sub:'magnetar', ra:19.5821, dec:21.8967, d:30000,
    rKm:11, spinS:3.245, mass:1.4, beams:false, color:'#cf9cff',
    desc:'In April 2020 this magnetar produced the first fast radio burst ever traced to a source inside our own galaxy, linking a cosmic mystery to a specific, identifiable object.',
    stats:{ 'Type':'Magnetar', 'Notable':'First Galactic fast radio burst, April 2020',
            'Spin':'once every 3.2 s' } },
  { id:'1e2259', name:'1E 2259+586', sub:'magnetar', ra:23.0189, dec:58.8789, d:10000,
    rKm:11, spinS:6.979, mass:1.4, beams:false, color:'#c99cff',
    desc:'A magnetar sitting inside a supernova remnant, notable for a 2002 outburst and for occasionally speeding up rather than slowing down.',
    stats:{ 'Type':'Anomalous X-ray pulsar', 'Spin':'once every 7.0 s', 'Host remnant':'CTB 109' } },
  { id:'4u0142', name:'4U 0142+61', sub:'magnetar', ra:1.7729, dec:61.7508, d:13000,
    rKm:11, spinS:8.689, mass:1.4, beams:false, color:'#c898ff',
    desc:'One of the brightest magnetars in X-rays, and possibly ringed by a debris disc left over from the supernova that made it.',
    stats:{ 'Type':'Magnetar', 'Spin':'once every 8.7 s', 'Possible feature':'Debris disc' } },

  /* --- White dwarfs --- */
  { id:'procyonB', con:'CMi', absMag:13.0, name:'Procyon B', sub:'whitedwarf', ra:7.6550, dec:5.2250, d:11.46,
    rKm:8600, mass:0.602, color:'#e8f0ff',
    desc:'The faint companion to brilliant Procyon, predicted from the wobble of the bright star decades before anyone managed to see it.',
    stats:{ 'Type':'White dwarf', 'Mass':'0.60 Suns', 'Diameter':'≈17,200 km',
            'Distance':'11.46 light years', 'Predicted':'1844, seen 1896' } },
  { id:'vanmaanen', con:'Psc', absMag:14.2, name:"Van Maanen's Star", sub:'whitedwarf', ra:0.8194, dec:5.3886, d:14.1,
    rKm:7850, sizeApprox:'worked out from its measured brightness and temperature', mass:0.68, color:'#eef2ff',
    desc:'The nearest white dwarf that is not part of a binary, and the first found with heavy elements in its atmosphere — debris from a shattered planetary system raining onto its surface.',
    stats:{ 'Type':'White dwarf', 'Distance':'14.1 light years',
            'Notable':'Nearest solitary white dwarf', 'Atmosphere':'Polluted by accreted debris' } },
  { id:'keidB', con:'Eri', absMag:11.0, name:'40 Eridani B', sub:'whitedwarf', ra:4.2561, dec:-7.6581, d:16.3,
    rKm:9000, mass:0.573, color:'#e4eeff',
    desc:'The first white dwarf ever recognised for what it is. Its density was so absurd on discovery that Eddington called the idea of it nonsense — a star the size of Earth with the mass of the Sun.',
    stats:{ 'Type':'White dwarf', 'Mass':'0.57 Suns', 'Distance':'16.3 light years',
            'Notable':'First white dwarf identified' } },
  { id:'ikpegB', con:'Peg', absMag:8.9, name:'IK Pegasi B', sub:'whitedwarf', ra:21.4407, dec:19.3756, d:154,
    rKm:4200, sizeApprox:'worked out from its mass; not measured directly', mass:1.15, color:'#f0f4ff',
    desc:'The nearest supernova candidate. It is already close to the mass limit a white dwarf can hold, and its companion will eventually swell and feed it the rest — though not for millions of years, and not from close enough to hurt us.',
    stats:{ 'Type':'White dwarf', 'Mass':'1.15 Suns', 'Distance':'154 light years',
            'Fate':'Likely type Ia supernova, far in the future' } },

  /* --- Stellar-mass black holes --- */
  { id:'cygx1', name:'Cygnus X-1', sub:'stellarbh', ra:19.9727, dec:35.2017, d:7200,
    mass:21.2, color:'#ffb45e',
    desc:'The first object widely accepted as a black hole. Hawking bet Kip Thorne it was not one, and conceded in 1990 — a bet he later said he had made as insurance against being wrong about his life\'s work.',
    stats:{ 'Type':'Stellar-mass black hole', 'Mass':'≈21 Suns', 'Horizon':'≈125 km across',
            'Distance':'≈7,200 light years', 'Companion':'Blue supergiant HDE 226868',
            'Settled':'Hawking conceded the bet in 1990' } },
  /* Gaia BH1: published masses that disagree by more than their error bars: El-Badry et al. 2023 (MNRAS 518, 1057,
     arXiv:2209.06833) 9.62 ± 0.18 Suns; Chakrabarti et al. 2023 (AJ 166, 6, arXiv:2210.05003) 11.39 +1.51/−1.31 from their own
     RVs alone and 9.32 +0.22/−0.21 from a joint fit with El-Badry's data; Nagarajan et al. 2024 (PASP 136, 014202, arXiv:2312.05313,
     ESPRESSO RVs + Gaia DR3 inclination) 9.27 ± 0.10; Gaia DR4 (Gaia Collaboration, Mazeh et al. 2026, arXiv:2612.04279, Table 1,
     improved orbit using the Nagarajan RVs) 8.69 ± 0.20. mass = 9.27 sets the drawn horizon. Distance: 1/parallax, DR4 2.114 mas
     → 1,543 ly (El-Badry 2023: 480 pc). Nearest known until December 2026: Gaia BH27 (≈422 ly, preprint), BH21 (≈650 ly) and BH26
     (≈963 ly) are nearer. Position: Gaia DR4 (4373465352415301632). */
  { id:'gaiabh1', name:'Gaia BH1', sub:'stellarbh', dormant:true, ra:17.47808, dec:-0.5811, d:1540,
    mass:9.27, color:'#aab6ff', aliases:['Gaia DR3 4373465352415301632','Gaia DR4 4373465352415301632'], sizeMassNote:'published values range from 8.7 to 9.6',
    desc:'Found in 2022 not by its X-rays but by watching a perfectly ordinary Sun-like star orbit something invisible. It was the closest black hole known until December 2026, when three nearer ones turned up: Gaia BH21 and BH26 in Gaia\'s fourth data release, and Gaia BH27 in a preprint posted the next day.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈8.7–9.6 Suns (published values differ, from 9.6 in 2023 to 8.7 from Gaia\'s fourth data release in 2026)',
            'Horizon':'≈51–57 km across (worked out from the mass)', 'Distance':'≈1,540 light years (from its Gaia parallax)', 'Companion':'Sun-like star, 185-day orbit',
            'Constellation':'Ophiuchus', 'Found':'2022, by stellar motion', 'Note':'Nearest known black hole from 2022 until December 2026; now fourth, counting a preprint' } },
  { id:'a0620', name:'A0620-00', sub:'stellarbh', ra:6.3790, dec:-0.3458, d:3500,
    mass:6.6, color:'#ffb45e',
    desc:'A black hole in a binary that flared brightly in 1975 and has been quiet since, still feeding slowly off its small companion star.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈6.6 Suns',
            'Distance':'≈3,500 light years', 'Last outburst':'1975' } },
  { id:'v404cyg', name:'V404 Cygni', sub:'stellarbh', ra:20.4011, dec:33.8672, d:7800,
    mass:9.0, color:'#ffb45e',
    desc:'A black hole that wakes up every few decades. Its 2015 outburst was bright enough to follow with amateur telescopes, and showed its accretion disc wobbling wildly as the hole dragged spacetime around with it.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈9 Suns',
            'Distance':'≈7,800 light years', 'Outbursts':'1938, 1989, 2015' } },
  { id:'grs1915', name:'GRS 1915+105', sub:'stellarbh', ra:19.2532, dec:10.9456, d:36000,
    mass:12.4, color:'#ffb45e',
    desc:'Fires jets of plasma that appear to move faster than light — an illusion of geometry, but the first such superluminal source found inside our own galaxy. It has been in outburst almost continuously since 1992.',
    stats:{ 'Type':'Microquasar', 'Mass':'≈12.4 Suns', 'Distance':'≈36,000 light years',
            'Jets':'Apparently superluminal', 'In outburst since':'1992' } },
  /* more stellar-mass black holes (2026-10-29): masses and distances from the papers in the research notes */
/* Gaia BH2: first flagged as a black-hole candidate by Tanikawa et al. (arXiv:2209.05632, 12 Sep 2022; > 5.68 Suns at 99%); confirmed by El-Badry et al. 2023, MNRAS 521, 4323 (arXiv:2302.07880): 8.9 ± 0.3 Suns (abstract; 8.94 ± 0.34 in the paper's table; Gaia DR4 2026: 8.89 ± 0.15), 1.16 kpc (Gaia DR4 parallax 0.848 mas → 3,846 ly, computed, shown), P = 1277 d, e = 0.52, ~1-Sun low-luminosity red giant; X-ray and radio non-detections near periastron. Position: SIMBAD (Gaia DR3 5870569352746779008), checked. */
  { id:'gaiabh2', name:'Gaia BH2', sub:'stellarbh', dormant:true, ra:13.83799, dec:-59.2390, d:3850,
    mass:8.94, color:'#aab6ff', aliases:['Gaia DR3 5870569352746779008','Gaia DR4 5870569352746779008'],
    desc:'The second black hole found by Gaia: flagged as a candidate in 2022 and confirmed in 2023, from the wobble of the star going round it. That star is a red giant on a wide, oval orbit that takes about three and a half years. Very little gas reaches the black hole: searches for X-rays and radio waves from it found nothing.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈8.9 Suns', 'Distance':'≈3,850 light years (from its Gaia parallax)',
            'Companion':'Red giant, 3.5-year orbit', 'Constellation':'Centaurus', 'Found':'2022–23, by stellar motion' } },
  /* Gaia BH3: Gaia Collaboration, Panuzzo et al. 2024, A&A 686, L2 (arXiv:2404.10486): 32.70 ± 0.82 Suns, 590 pc (→ 1,924 ly, computed), P = 11.6 yr, old very metal-poor halo giant, found in pre-release (DR4 validation) astrometry; "more massive than any other Galactic stellar-origin BH known thus far". Position: SIMBAD, J2000 epoch (Gaia DR3 4318465066420528000 = LS II +14 13), checked.
     Gaia DR4 (Gaia Collaboration, Mazeh et al. 2026, arXiv:2612.04279, Table 1, improved orbit): 31.11 +0.62/−0.60 Suns, P = 4399.6 d = 12.0 yr,
     parallax 1.715 mas → 1,902 ly (computed, shown). Gaia BH15 (37.4 ± 1.7, same paper) is heavier. */
  { id:'gaiabh3', name:'Gaia BH3', sub:'stellarbh', dormant:true, ra:19.65520, dec:14.9317, d:1900,
    mass:32.7, color:'#aab6ff', aliases:['Gaia DR3 4318465066420528000','Gaia DR4 4318465066420528000','LS II +14 13'], sizeMassNote:'published values 31 to 33',
    desc:'About 31 to 33 Suns (33 in the 2024 discovery paper, 31 from Gaia\'s 2026 orbit), spotted in 2024 in early Gaia data before the full release. It was the heaviest stellar-mass black hole known in the Milky Way until December 2026, when the Gaia team announced Gaia BH15, which at about 37 Suns is probably heavier. Its companion is an old giant star, poor in heavy elements, from the galaxy\'s halo. Black holes this heavy had been seen in gravitational waves from distant galaxies, but never in ours.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈31–33 Suns (32.7 in 2024; 31.1 from the orbit in Gaia\'s fourth data release, 2026)', 'Distance':'≈1,900 light years (from its Gaia parallax)',
            'Companion':'Old giant poor in heavy elements, 11.6-year orbit (12.0 in Gaia\'s fourth data release)', 'Constellation':'Aquila', 'Found':'2024, by stellar motion' } },
  /* Gaia BH4 to BH26: Gaia Collaboration, Mazeh et al. 2026, 'Gaia Data Release 4: Dormant black holes discovered in binaries'
     (A&A, arXiv:2612.04279). Period P, eccentricity e and parallax from its Table 1; companion types from the table notes and
     Sect. 4. Masses (black hole M2 with its uncertainty range, companion M1) from the Gaia archive's own table of these black
     holes (gaiadr4.bh_two_body_orbit), which carries them unrounded and agrees with Table 1 except in two places: BH4's M2
     (archive 8.29, which the archive's own orbit reproduces; Table 1 prints 8.89 and the text repeats ≃8.9, but Table 1's
     error bars +0.71/−0.28 reproduce the archive's bounds 8.01–9.00 only around 8.29), and BH23's lower bound (archive 5.95,
     Table 1 5.71). Distances are worked out here as 1/parallax from the paper's bias-corrected parallaxes (rounded to 2
     figures when the parallax error is over 3%), except BH15, for which the paper's text gives 2.76 kpc (1/parallax: 2.71).
     Positions: Gaia archive, gaiadr4.gaia_source (epoch 2017.5); the source ids are the same in DR3. Constellations: IAU
     boundaries (astropy). Ground-based checks (paper's Table 2): FEROS spectra (La Silla, Chile) for BH12, BH15, BH16,
     BH17, BH18 and BH22, one SOPHIE velocity (Haute-Provence, France) for BH26. The paper calls all 26 'solid candidates';
     ESA (2 Dec 2026) announces them as discoveries. */
  { id:'gaiabh4', name:'Gaia BH4', sub:'stellarbh', dormant:true, ra:13.30405, dec:-49.6459, d:2460,
    mass:8.29, color:'#aab6ff', aliases:['Gaia DR4 6081751760764752640','Gaia DR3 6081751760764752640'], sizeMassNote:'the discovery paper gives 8.9',
    desc:"By far the tightest orbit of Gaia's black holes: a Sun-like star whirls round it every 1.88 days, its speed along our line of sight swinging between about 300 km/s towards us and 300 km/s away, which Gaia caught as a shifting spectrum. Gaia also saw the star's brightness rise and fall by about 1%, twice each orbit, which the Gaia team says fits a star slightly stretched by the black hole's pull (an earlier study of data from NASA's TESS satellite did not pick this out). Pairs like this are the kind that can later become X-ray binaries.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈8.3 Suns (8.0–9.0, Gaia archive; the discovery paper gives 8.9)', 'Distance':'≈2,460 light years (from its Gaia parallax)', 'Companion':'Sun-like star, ≈1.1 Suns', 'Orbit':'1.88 days, circular (the measured eccentricity, 0.03, may not be real)', 'Constellation':'Centaurus', 'Found':"2026, in Gaia's fourth data release, from the star's changing speed", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh5', name:'Gaia BH5', sub:'stellarbh', dormant:true, ra:5.55331, dec:57.2057, d:4600,
    mass:12.84, color:'#aab6ff', aliases:['Gaia DR4 269409795101728128','Gaia DR3 269409795101728128'],
    desc:"A faint star of about 0.7 Suns, in Camelopardalis, swings round an unseen partner every 3.2 years on a stretched orbit. Gaia could measure the size of its wobble and its parallax only roughly, so this black hole's mass is the least certain of the batch: probably between about 8 and 20 Suns.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈12.8 Suns (8.0–20.4)', 'Distance':'≈4,600 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.7 Suns', 'Orbit':'3.2 years, stretched (eccentricity 0.79)', 'Constellation':'Camelopardalis', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh6', name:'Gaia BH6', sub:'stellarbh', dormant:true, ra:4.83616, dec:65.9343, d:2610,
    mass:9.8, color:'#aab6ff', aliases:['Gaia DR4 482419939396318208','Gaia DR3 482419939396318208'],
    desc:'Its companion appears, from its colour and true brightness, to be a hot subdwarf: the bare core of a star that has lost its outer layers, now burning helium. Such stars last only about 100 million years, so finding two beside black holes (the other is Gaia BH10) suggests these pairs form often. The orbit takes about eight years, longer than the five and a half years of observations in this Gaia release, so its period is the least precise of all.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈9.8 Suns (8.2–11.5)', 'Distance':'≈2,610 light years (from its Gaia parallax)', 'Companion':'Probably a hot subdwarf (sdB), ≈0.45 Suns (assumed)', 'Orbit':'8.1 years, oval (eccentricity 0.49)', 'Constellation':'Camelopardalis', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh7', name:'Gaia BH7', sub:'stellarbh', dormant:true, ra:6.04189, dec:71.2487, d:6900,
    mass:14.3, color:'#aab6ff', aliases:['Gaia DR4 1107730481491145216','Gaia DR3 1107730481491145216'],
    desc:'A star a little heavier than the Sun circles this black hole every five years on a slightly oval orbit. At about 14 Suns, it is one of the heaviest of the batch.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈14.3 Suns (12.7–16.2)', 'Distance':'≈6,900 light years (from its Gaia parallax)', 'Companion':'Star of ≈1.1 Suns', 'Orbit':'5.0 years, slightly oval (eccentricity 0.19)', 'Constellation':'Camelopardalis', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh8', name:'Gaia BH8', sub:'stellarbh', dormant:true, ra:20.82548, dec:28.3894, d:4970,
    mass:11.01, color:'#aab6ff', aliases:['Gaia DR4 1857856724589659776','Gaia DR3 1857856724589659776'],
    desc:'In Vulpecula, the Fox, a star about a third heavier than the Sun goes round this black hole every five years. At about 11 Suns, its mass is one of the more precisely measured in the batch.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈11.0 Suns (10.4–11.6)', 'Distance':'≈4,970 light years (from its Gaia parallax)', 'Companion':'Star of ≈1.3 Suns', 'Orbit':'5.0 years, oval (eccentricity 0.48)', 'Constellation':'Vulpecula', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh9', name:'Gaia BH9', sub:'stellarbh', dormant:true, ra:21.58537, dec:43.5111, d:8600,
    mass:10.23, color:'#aab6ff', aliases:['Gaia DR4 1967933059893033472','Gaia DR3 1967933059893033472'],
    desc:'Among the farthest of the black holes Gaia has found in binaries, about 8,600 light years away in Cygnus; its distance is uncertain by about a tenth. A star of about 0.9 Suns goes round it every 3.7 years on a stretched orbit.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈10.2 Suns (7.9–13.6)', 'Distance':'≈8,600 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'3.7 years, stretched (eccentricity 0.64)', 'Constellation':'Cygnus', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh10', name:'Gaia BH10', sub:'stellarbh', dormant:true, ra:19.84848, dec:35.6969, d:7400,
    mass:8.88, color:'#aab6ff', aliases:['Gaia DR4 2047645660063606144','Gaia DR3 2047645660063606144'],
    desc:"One of two black holes in the batch whose companion appears to be a hot subdwarf, the bare, helium-burning core of a star that has lost its outer layers (the other is Gaia BH6). It may also be giving off faint X-rays: a weak X-ray source found with NASA's Swift satellite matches the star's position (Swift places it only to within about 4 arcseconds, but a chance match is unlikely). That is more X-ray light than the subdwarf is likely to make on its own, and with the black hole and the star so far apart, where it comes from is not yet clear.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈8.9 Suns (7.4–10.8)', 'Distance':'≈7,400 light years (from its Gaia parallax)', 'Companion':'Probably a hot subdwarf (sdB), ≈0.45 Suns (assumed)', 'Orbit':'5.0 years, slightly oval (eccentricity 0.15)', 'Constellation':'Cygnus', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh11', name:'Gaia BH11', sub:'stellarbh', dormant:true, ra:19.90048, dec:43.1164, d:3720,
    mass:7.87, color:'#aab6ff', aliases:['Gaia DR4 2078568806098099840','Gaia DR3 2078568806098099840'],
    desc:"A star of about the Sun's mass goes round this black hole every 164 days on a stretched orbit. It is one of only six of Gaia's black holes with an orbit shorter than 500 days.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.9 Suns (6.9–8.9)', 'Distance':'≈3,720 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'164 days, stretched (eccentricity 0.66)', 'Constellation':'Cygnus', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh12', name:'Gaia BH12', sub:'stellarbh', dormant:true, ra:6.46674, dec:-28.0512, d:1790,
    mass:9.4, color:'#aab6ff', aliases:['Gaia DR4 2898663433685425024','Gaia DR3 2898663433685425024'],
    desc:"In Canis Major, one of six black holes known within 2,000 light years, all found with Gaia (one of them, Gaia BH27, reported only in a preprint as of December 2026). Its companion, a star a little heavier than the Sun, is the brightest of the companion stars among the 23 new finds, at about magnitude 12, within reach of a modest backyard telescope. The star's orbital wobble made its parallax look so uncertain that earlier searches of Gaia data passed it over. A telescope in Chile has since checked its orbit.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈9.4 Suns (9.0–9.8)', 'Distance':'≈1,790 light years (from its Gaia parallax)', 'Companion':'Star of ≈1.1 Suns', 'Orbit':'4.9 years, oval (eccentricity 0.43)', 'Constellation':'Canis Major', 'Found':"2026, in Gaia's fourth data release, from the star's wobble and speed", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh13', name:'Gaia BH13', sub:'stellarbh', dormant:true, ra:5.80846, dec:34.6051, d:7000,
    mass:6.03, color:'#aab6ff', aliases:['Gaia DR4 3454703849879783936','Gaia DR3 3454703849879783936'],
    desc:'The lightest of the batch on the best estimates: about 6 Suns, probably between 4.9 and 7.6, so one of the others could yet prove lighter. Its companion, about 1.4 Suns, is one of the heavier stars in the sample.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈6.0 Suns (4.9–7.6)', 'Distance':'≈7,000 light years (from its Gaia parallax)', 'Companion':'Star of ≈1.4 Suns', 'Orbit':'3.1 years, slightly oval (eccentricity 0.19)', 'Constellation':'Auriga', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh14', name:'Gaia BH14', sub:'stellarbh', dormant:true, ra:18.59764, dec:-14.0528, d:5900,
    mass:9.74, color:'#aab6ff', aliases:['Gaia DR4 4103755493819511168','Gaia DR3 4103755493819511168'],
    desc:"In Scutum, along the band of the Milky Way. Its companion has about twice the Sun's mass, one of the two heaviest stars among the new finds, and goes round the black hole every 3.4 years.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈9.7 Suns (9.0–10.6)', 'Distance':'≈5,900 light years (from its Gaia parallax)', 'Companion':'Star of ≈2.0 Suns', 'Orbit':'3.4 years, slightly oval (eccentricity 0.21)', 'Constellation':'Scutum', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh15', name:'Gaia BH15', sub:'stellarbh', dormant:true, ra:18.05475, dec:-17.4751, d:9000,
    mass:37.4, color:'#aab6ff', aliases:['Gaia DR4 4144158418573343744','Gaia DR3 4144158418573343744'],
    desc:'Probably the heaviest stellar-mass black hole known in the Milky Way, about 37 Suns, in Sagittarius towards the centre of the galaxy. Its companion is a swollen giant star, poor in heavy elements and late in its red-giant stage, about 49 times wider than the Sun but with less mass; it takes 7.2 years to go round. The pair circles the galaxy backwards, on an orbit that stays in the inner Milky Way and passes close to its centre, so like Gaia BH3 it may once have belonged to a small galaxy that ours swallowed long ago. Measurements with a telescope in Chile have confirmed the orbit.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈37.4 Suns (35.7–39.1)', 'Distance':'≈9,000 light years (from its Gaia parallax)', 'Companion':"Giant star poor in heavy elements, ≈0.8 Suns, ≈49 times the Sun's width", 'Orbit':'7.2 years, oval (eccentricity 0.49)', 'Constellation':'Sagittarius', 'Found':"2026, in Gaia's fourth data release, from the star's wobble and speed", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh16', name:'Gaia BH16', sub:'stellarbh', dormant:true, ra:19.87852, dec:-0.2320, d:2640,
    mass:7.59, color:'#aab6ff', aliases:['Gaia DR4 4235627310590648832','Gaia DR3 4235627310590648832'],
    desc:"On the best estimates, the most stretched orbit of any of Gaia's black holes (eccentricity 0.90, with Gaia BH23 close behind at 0.85): at its farthest the star is about 19 times as far from the black hole as at its closest (worked out here from the eccentricity; between about 16 and 24 times within its uncertainty), over a 2.5-year orbit. Measurements with a telescope in Chile appear to confirm the extreme shape.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.6 Suns (6.7–8.6)', 'Distance':'≈2,640 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'2.5 years, very stretched (eccentricity 0.90)', 'Constellation':'Aquila', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh17', name:'Gaia BH17', sub:'stellarbh', dormant:true, ra:19.03036, dec:6.6767, d:2550,
    mass:7.82, color:'#aab6ff', aliases:['Gaia DR4 4306674419080509312','Gaia DR3 4306674419080509312'],
    desc:'A star of about 2.2 Suns circles this black hole every 21.6 days on an orbit that is round within the measurement errors. At this period, tides are expected to be too weak to have rounded the orbit after the black hole formed, so its roundness suggests the black hole was born with little loss of mass and only a small kick, either of which would have stretched the orbit. Measurements with a telescope in Chile have confirmed the orbit.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.8 Suns (6.5–9.3)', 'Distance':'≈2,550 light years (from its Gaia parallax)', 'Companion':'Star of ≈2.2 Suns', 'Orbit':'21.6 days, almost circular (eccentricity consistent with zero)', 'Constellation':'Aquila', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh18', name:'Gaia BH18', sub:'stellarbh', dormant:true, ra:0.35954, dec:-80.9073, d:3620,
    mass:17.23, color:'#aab6ff', aliases:['Gaia DR4 4631221011454900864','Gaia DR3 4631221011454900864'],
    desc:"At about 17 Suns, one of the heaviest black holes Gaia has found in binaries; only BH15 and BH3 are clearly heavier. It lies in Hydrus, not far from the south celestial pole, and a star of about the Sun's mass goes round it every 5.2 years on an almost circular orbit.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈17.2 Suns (16.5–17.9)', 'Distance':'≈3,620 light years (from its Gaia parallax)', 'Companion':'Star of ≈1.0 Suns', 'Orbit':'5.2 years, almost circular (eccentricity 0.06)', 'Constellation':'Hydrus', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh19', name:'Gaia BH19', sub:'stellarbh', dormant:true, ra:5.16136, dec:-73.4940, d:4000,
    mass:7.05, color:'#aab6ff', aliases:['Gaia DR4 4649839827835173120','Gaia DR3 4649839827835173120'],
    desc:'In Mensa, near the Large Magellanic Cloud on the sky but inside our own galaxy, about 4,000 light years away. A star a little lighter than the Sun follows an almost circular orbit around it every 622 days (1.7 years).',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.0 Suns (6.4–7.8)', 'Distance':'≈4,000 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'1.7 years, almost circular (eccentricity 0.04)', 'Constellation':'Mensa', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh20', name:'Gaia BH20', sub:'stellarbh', dormant:true, ra:5.90693, dec:-48.5324, d:3900,
    mass:7.82, color:'#aab6ff', aliases:['Gaia DR4 4794771545020267136','Gaia DR3 4794771545020267136'],
    desc:"In Pictor, the Painter's Easel. Its companion is a small star of about 0.7 Suns that goes round it every 586 days (1.6 years) on an oval orbit.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.8 Suns (7.1–8.6)', 'Distance':'≈3,900 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.7 Suns', 'Orbit':'1.6 years, oval (eccentricity 0.43)', 'Constellation':'Pictor', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh21', name:'Gaia BH21', sub:'stellarbh', dormant:true, ra:2.14321, dec:-37.3758, d:650,
    mass:10.24, color:'#aab6ff', aliases:['Gaia DR4 4967649197068254080','Gaia DR3 4967649197068254080'],
    desc:"One of the two nearest black holes known, about 650 light years away in Fornax, and, according to ESA, the first unambiguous case of a black hole with a white dwarf for a companion. When Gaia's data came out on 2 December 2026 it was the nearest known; the next day a preprint, not peer-reviewed as of December 2026, reported a closer one, Gaia BH27, also circled by a white dwarf. The white dwarf here, the leftover core of a star, has only 0.37 Suns of mass, a sign that matter once flowed between the two. It circles the black hole every 173 days on a nearly round orbit, and even this close it is far too faint to see without a large telescope: magnitude 18.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈10.2 Suns (9.5–11.0)', 'Distance':'≈650 light years (from its Gaia parallax)', 'Companion':'White dwarf, ≈0.37 Suns', 'Orbit':'173 days, almost circular (eccentricity 0.03)', 'Constellation':'Fornax', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh22', name:'Gaia BH22', sub:'stellarbh', dormant:true, ra:8.20679, dec:-56.8800, d:3120,
    mass:12.14, color:'#aab6ff', aliases:['Gaia DR4 5318768172295153664','Gaia DR3 5318768172295153664'],
    desc:"A star of about the Sun's mass races round this black hole every 104 days on a stretched orbit, the second-shortest of the black-hole orbits Gaia found from the star's wobble alone (after Gaia BH17's 21.6 days). Measurements with a telescope in Chile have confirmed it.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈12.1 Suns (10.4–14.1)', 'Distance':'≈3,120 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'104 days, stretched (eccentricity 0.71)', 'Constellation':'Carina', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh23', name:'Gaia BH23', sub:'stellarbh', dormant:true, ra:11.86012, dec:-49.3667, d:4500,
    mass:7.49, color:'#aab6ff', aliases:['Gaia DR4 5370984769776187008','Gaia DR3 5370984769776187008'],
    desc:'A very stretched orbit, eccentricity 0.85: a star a little lighter than the Sun swings in close to this black hole and back out again about every six years.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.5 Suns (6.0–9.6)', 'Distance':'≈4,500 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.8 Suns', 'Orbit':'5.9 years, very stretched (eccentricity 0.85)', 'Constellation':'Centaurus', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh24', name:'Gaia BH24', sub:'stellarbh', dormant:true, ra:7.62294, dec:-28.9184, d:4900,
    mass:9.16, color:'#aab6ff', aliases:['Gaia DR4 5599968713481553664','Gaia DR3 5599968713481553664'],
    desc:'In Puppis. A star a bit lighter than the Sun takes almost six years to complete its long, stretched orbit around this black hole.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈9.2 Suns (8.0–10.5)', 'Distance':'≈4,900 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'5.8 years, stretched (eccentricity 0.76)', 'Constellation':'Puppis', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh25', name:'Gaia BH25', sub:'stellarbh', dormant:true, ra:12.61547, dec:-71.6930, d:4730,
    mass:7.37, color:'#aab6ff', aliases:['Gaia DR4 5842914917272391424','Gaia DR3 5842914917272391424'],
    desc:'In Musca, the Fly, south of the Southern Cross. A star of about 0.9 Suns orbits it every 3.8 years.',
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈7.4 Suns (6.8–8.0)', 'Distance':'≈4,730 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.9 Suns', 'Orbit':'3.8 years, oval (eccentricity 0.32)', 'Constellation':'Musca', 'Found':"2026, in Gaia's fourth data release, from the star's wobble", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  { id:'gaiabh26', name:'Gaia BH26', sub:'stellarbh', dormant:true, ra:20.44160, dec:-8.8344, d:963,
    mass:8.13, color:'#aab6ff', aliases:['Gaia DR4 6905816175086865792','Gaia DR3 6905816175086865792'],
    desc:"The nearest known black hole with an ordinary star for a companion, under 1,000 light years away in Capricornus; only Gaia BH21 and Gaia BH27 (reported in a preprint), both circled by white dwarfs, are closer. Being so close, its companion, a star of about 0.8 Suns, shows the biggest wobble of the 23 new finds as it goes round every 5.4 years. One measurement of the star's speed, with a telescope in France, appears to agree with Gaia's orbit.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈8.1 Suns (7.3–9.0)', 'Distance':'≈963 light years (from its Gaia parallax)', 'Companion':'Star of ≈0.8 Suns', 'Orbit':'5.4 years, oval (eccentricity 0.34)', 'Constellation':'Capricornus', 'Found':"2026, in Gaia's fourth data release, from the star's wobble and speed", 'Status':'Solid candidate in the peer-reviewed discovery paper; ESA counts it as confirmed' } },
  /* Gaia BH27: El-Badry 2026, 'A magnetic white dwarf merger product orbiting the nearest known black hole', arXiv:2612.05617,
     posted 3 Dec 2026, submitted to the Open Journal of Astrophysics (a preprint, not yet peer-reviewed). Table 2:
     Gaia DR4 4557629495620225792, ra 264.28527987, dec 24.33983412 (J2017.5), parallax 7.73 ± 0.07 mas, 129.4 ± 1.3 pc
     (→ 422 ly), M2 = 8.88 ± 0.26 Suns (abstract: 8.9 ± 0.3), DQH white dwarf of 1.10 ± 0.05 Suns, 16,260 K, rotation
     1301.576 s, P = 5945 ± 28 d = 16.28 yr, e = 0.130, a = 13.83 AU. Found in Gaia DR4 epoch astrometry; the orbit comes
     from Gaia plus ground-based astrometry from 2000 to 2026, and the light-travel delay of the white dwarf's spin signal (ZTF)
     checks it independently. The author notes a puzzle: the white dwarf looks like a merger product (so once a triple), while
     the orbit fits stable mass transfer from the white dwarf's progenitor onto the black hole. */
  { id:'gaiabh27', name:'Gaia BH27', sub:'stellarbh', dormant:true, ra:17.61902, dec:24.3398, d:422,
    mass:8.88, color:'#aab6ff', aliases:['Gaia DR4 4557629495620225792','Gaia DR3 4557629495620225792'], sizeMassNote:'from a preprint',
    desc:"The nearest black hole known, about 420 light years away in Hercules, reported in a preprint (not peer-reviewed as of December 2026) posted on 3 December 2026, the day after Gaia's big data release. A white dwarf goes round it every 16.3 years, and it is an unusual one: heavy for its kind at about 1.1 Suns, magnetic, spinning once every 21.7 minutes, with carbon in its atmosphere. Those are signs that it formed when two white dwarfs merged, which would mean the system was once three stars, though its orbit, only slightly oval, fits a simpler history, so how it formed is still a puzzle. Its orbit is too long for Gaia's data alone; it was pinned down by adding ground-based measurements of its position going back 26 years, to 2000, and checked independently by timing the 21.7-minute flicker, which arrives early or late as the white dwarf swings nearer to us or farther away.",
    stats:{ 'Type':'Dormant stellar-mass black hole', 'Mass':'≈8.9 Suns (8.6–9.1)', 'Distance':'≈422 light years (from its parallax)', 'Companion':'Magnetic white dwarf, ≈1.1 Suns, spinning every 21.7 minutes', 'Orbit':'16.3 years, slightly oval (eccentricity 0.13)', 'Constellation':'Hercules', 'Found':"2026, from the white dwarf's wobble, using Gaia's fourth data release", 'Status':'Preprint, not peer-reviewed as of December 2026' } },
  /* MAXI J1820+070: mass 8.48 +0.79/−0.72 Suns (Torres et al. 2020, ApJL 893, L37, arXiv:2003.02360) ASSUMES the orbit is tilted like the radio jet (63°); with the orbital inclination limits alone the same paper gives 5.73–8.34 (95%). Atri et al. 2020 (MNRAS 493, 81): 9.2 ± 1.3. Poutanen et al. 2022 (Science, arXiv:2109.07511) find the jet misaligned with the orbit by > 40°, so the jet-based value is not secure. Distance: radio parallax 2.96 ± 0.33 kpc (Atri et al. 2020) → 9,650 ly (computed). Orbit 0.68549 d = 16.45 h and K3–5 donor: Torres et al. 2019, ApJL 882, L21 (arXiv:1907.00938). Position: SIMBAD, checked. */
  { id:'maxij1820', name:'MAXI J1820+070', sub:'stellarbh', ra:18.33943, dec:7.1854, d:9650,
    mass:8.48, color:'#ffb45e', aliases:['ASASSN-18ey'],
    desc:'An X-ray nova that erupted in March 2018 and became one of the brightest X-ray sources in the sky. Radio telescopes measured its parallax directly, giving one of the most reliable distances to any black hole in our galaxy. Its mass is less certain, because its jet turns out not to line up with the orbit.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈8.5 Suns (estimates 5.7–9.3)', 'Distance':'≈9,700 light years (radio parallax)',
            'Companion':'Small K-type star, 16.5-hour orbit', 'Outburst':'2018' } },
  /* GRO J1655-40: mass 5.4 ± 0.3 (Beer & Podsiadlowski 2002, MNRAS 331, 351) vs 6.3 ± 0.5 (Greene, Bailyn & Orosz 2001, ApJ 554, 1290). Distance 3.2 kpc (Hjellming & Rupen 1995, Nature 375, 464) → 10,400 ly (computed); Foellmi et al. 2006 (A&A 457, 249, arXiv:astro-ph/0606269): < 1.7 kpc, "at D ≤ 1.7 kpc the jets are not superluminal". Supernova-enriched companion (O, Mg, Si, S): Israelian et al. 1999, Nature 401, 142. Position: SIMBAD (V1033 Sco), checked. */
  { id:'groj1655', name:'GRO J1655−40', sub:'stellarbh', ra:16.90004, dec:-39.8458, d:10400,
    mass:5.4, color:'#ffb45e', aliases:['GRO J1655-40','V1033 Sco','Nova Scorpii 1994'],
    desc:'Found in 1994 when it fired radio jets that, at its usual distance, seemed to move faster than light, an illusion of geometry. The atmosphere of its companion star is enriched in elements made in a supernova, likely the one that formed the black hole. Its distance is disputed: one study puts it at less than half the usual value, which would also make the jets slower than they looked.',
    stats:{ 'Type':'Microquasar', 'Mass':'≈5.4–6.3 Suns (estimates differ)', 'Distance':'≈10,400 light years (disputed; maybe < 5,500)',
            'Found':'1994', 'Jets':'Apparently faster than light' } },
  /* XTE J1118+480: 8.53 ± 0.60 Suns at i = 68 ± 2° and distance 1.72 ± 0.10 kpc (Gelino et al. 2006, ApJ 642, 438, arXiv:astro-ph/0601409) → 5,610 ly (computed). Khargharia et al. 2013 (ApJ 765, 134, arXiv:1211.2786) allow for extra light from the disc and get 6.9–8.2 Suns (no central value given). Orbit 0.16995 d = 4.08 h (Khargharia Table, citing González Hernández et al. 2008). Halo-like Galactic orbit: Mirabel et al. 2001, Nature 413, 139. Outbursts 2000 and January 2005 (arXiv:astro-ph/0607314). Position: SIMBAD (KV UMa), checked. */
  { id:'xtej1118', name:'XTE J1118+480', sub:'stellarbh', ra:11.30300, dec:48.0368, d:5600,
    mass:8.53, color:'#ffb45e', aliases:['KV UMa','KV Ursae Majoris'],
    desc:'A black hole well above the disc of the Milky Way, seen through a window almost free of gas and dust, so its 2000 outburst could be studied over an unusually wide range of light. It travels through the galaxy on an eccentric orbit more like a halo object\'s than a disc star\'s. Its small companion star goes round it in about four hours.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈8.5 Suns (a 2013 study: 6.9–8.2)', 'Distance':'≈5,600 light years',
            'Orbit':'4.1 hours', 'Outbursts':'2000, 2005' } },
  /* V4641 Sgr: MacDonald et al. 2014, ApJ 784, 2 (arXiv:1401.4190): 6.4 ± 0.6 Suns, B9III companion, 6.2 ± 0.7 kpc (→ 20,200 ly, computed); P = 2.8 d. Gamma rays: HAWC (Alfaro et al. 2024, Nature 634, 557, arXiv:2410.16117) "detected up to 200 TeV"; LHAASO (arXiv:2410.08988, Natl Sci Rev 12, nwaf496, 2025) elongated source "with the spectrum continuing up to 800 TeV". H.E.S.S. 2025 (arXiv:2511.10537) calls it "the most extreme Galactic particle accelerator". Position: SIMBAD, checked. */
  { id:'v4641sgr', name:'V4641 Sagittarii', sub:'stellarbh', ra:18.32268, dec:-25.4072, d:20200,
    mass:6.4, color:'#ffb45e', aliases:['V4641 Sgr','SAX J1819.3-2525'],
    desc:'In 1999 this system flared for a few hours into one of the brightest X-ray sources in the sky. In 2024 the HAWC and LHAASO observatories found gamma rays coming from a long region around it, with energies up to about 200 TeV (HAWC) and 800 TeV (LHAASO), so particles near it are being pushed to some of the highest energies seen from anything in the Milky Way.',
    stats:{ 'Type':'Microquasar', 'Mass':'≈6.4 Suns', 'Distance':'≈20,000 light years',
            'Companion':'Hot B-type star, 2.8-day orbit', 'Gamma rays':'Up to ≈800 TeV (LHAASO, 2024)' } },
  /* 4U 1543-47: 9.4 Suns (8.4–10.4), 7.5 kpc → 24,500 ly (computed): Orosz 2003, IAU Symposium 212 (conference proceeding; no newer refereed dynamical mass found). Outbursts 1971/1983/1992/2002/2021. 2021 outburst: peak ≈8.2 Crab (2–10 keV) and super-Eddington (A&A 685, A42, 2024, arXiv:2312.09632; also arXiv:2403.02874, which uses the same mass and distance). Position: SIMBAD (IL Lup), checked. */
  { id:'4u1543', name:'4U 1543−47', sub:'stellarbh', ra:15.78563, dec:-47.6695, d:24500,
    mass:9.4, color:'#ffb45e', aliases:['4U 1543-47','IL Lupi','IL Lup'],
    desc:'A black hole in Lupus that has erupted every ten to twenty years since it was found in 1971. In its 2021 outburst it reached about eight times the X-ray brightness of the Crab Nebula, and seems to have gone past the Eddington limit, the point where the push of its own radiation balances gravity. Its mass comes from an older conference report.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈9.4 Suns (8.4–10.4)', 'Distance':'≈24,500 light years',
            'Outbursts':'1971, 1983, 1992, 2002, 2021' } },
  /* LMC X-1: Orosz et al. 2009, ApJ 697, 573 (arXiv:0810.3447): 10.91 ± 1.41 Suns, companion 31.79 ± 3.48 Suns, P = 3.909 d. Distance set to the app's LMC value (163,000 ly) so it sits in the LMC. Position: SIMBAD, checked. */
  { id:'lmcx1', name:'LMC X-1', sub:'stellarbh', ra:5.66079, dec:-69.7432, d:163000,
    mass:10.91, color:'#ffb45e', aliases:['LMC X-1'],
    desc:'A black hole in our neighbour galaxy, the Large Magellanic Cloud, orbiting a giant star of about 32 Suns every 3.9 days. Unlike most black hole binaries in the Milky Way, which flare and then go quiet, it has shone steadily in X-rays since it was discovered.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈10.9 Suns', 'Distance':'≈163,000 light years (in the LMC)',
            'Companion':'Giant O star, ≈32 Suns', 'Orbit':'3.9 days' } },
  /* LMC X-3: Orosz et al. 2014, ApJ 794, 154 (arXiv:1402.0085): 6.98 ± 0.56 Suns, companion 3.63 ± 0.57 Suns, P = 1.70 d. Uhuru discovery 1971. Distance = app LMC value. Position: SIMBAD, checked. */
  { id:'lmcx3', name:'LMC X-3', sub:'stellarbh', ra:5.64906, dec:-64.0843, d:163000,
    mass:6.98, color:'#ffb45e', aliases:['LMC X-3'],
    desc:'A black hole of about 7 Suns in the Large Magellanic Cloud, circling a hot B-type star every 1.7 days. It has been bright in X-rays almost continuously since it was found in 1971, although its brightness rises and falls over months.',
    stats:{ 'Type':'X-ray binary black hole', 'Mass':'≈7.0 Suns', 'Distance':'≈163,000 light years (in the LMC)',
            'Companion':'B star, ≈3.6 Suns', 'Orbit':'1.7 days' } },
  /* M33 X-7: Ramachandran et al. 2022, A&A 667, A77 (arXiv:2208.07773), table: M_BH 11.4 +3.3/−1.7, donor 38 +22/−10 Suns, P = 3.45301 d, "the only known eclipsing black hole high mass X-ray binary"; old value 15.65 ± 1.45 (Orosz et al. 2007, Nature 449, 872). Distance = app M33 value (2.73 million ly ≈ 840 kpc, as used by both papers). Position: SIMBAD, checked. */
  { id:'m33x7', name:'M33 X-7', sub:'stellarbh', ra:1.55948, dec:30.5365, d:2730000,
    mass:11.4, color:'#ffb45e', aliases:['M33 X-7'],
    desc:'The only known black hole with a massive companion star that eclipses it: every 3.45 days the huge O star passes in front of the black hole and blocks its X-rays. Announced in 2007 at nearly 16 Suns, its mass was revised in 2022 to about 11 Suns after a better model of the companion star.',
    stats:{ 'Type':'Eclipsing X-ray binary', 'Mass':'≈11.4 Suns (9.7–14.7; was 15.7)', 'Distance':'≈2.7 million light years (in M33)',
            'Companion':'O star, ≈38 Suns', 'Orbit':'3.45 days' } }
];

/* ---------------- Deep fields ----------------
   Long stares at apparently empty sky. arcmin is the real width
   of the field — these are tiny patches, which is the whole point. */
const DEEP_FIELDS = [
  /* ---- Hubble ---- */
  { id:'hdf', scopes:['Hubble'], name:'Hubble Deep Field', ra:12.6137, dec:62.216, arcmin:2.6, year:1995, con:'Ursa Major',
    color:'#8fd0ff', count:3000,
    desc:'For ten days over Christmas 1995, Hubble stared at one patch of apparently empty sky near the Plough — an area about the width of a grain of sand held at arm\'s length. It came back with roughly 3,000 galaxies, almost all of them never seen before. Because their light had travelled for billions of years, the image was a core sample through cosmic time, showing galaxies as they were when the universe was young.',
    stats:{ 'Observed':'18-28 December 1995', 'Exposure':'10 days, 342 frames', 'Galaxies found':'≈3,000',
            'Sky covered':'≈1/24,000,000 of the sky', 'Why here':'Empty, dust-free, always visible to Hubble' },
    highlights:[
      { name:'JADES-GN 55757', z:9.746, ra:12.614512, dec:62.19949,
        note:'The most distant galaxy with a measured redshift inside the original field, near its edge. Webb found it; it is invisible in Hubble\'s own picture.' },
      { name:'GN-z11', z:10.603, ra:12.60707, dec:62.24206, outside:true,
        note:'Found by Hubble in 2016 in the GOODS-North survey that grew around the original field. It lies 3.2 arcmin from the centre, just outside the Deep Field itself. Webb measured its redshift precisely in 2023.' } ] },
  { id:'hdfs', highlights:[ { name:'MUSE HDFS 430', z:6.28, note:'The most distant galaxy with a measured redshift in this field, found by the glow of its hydrogen with the MUSE spectrograph in Chile. The redshift rests on a single line.' } ], scopes:['Hubble'], name:'Hubble Deep Field South', ra:22.5489, dec:-60.551, arcmin:2.7, year:1998, con:'Tucana',
    color:'#8fd0ff', count:2500,
    desc:'A southern repeat of the original experiment in 1998, made to check that the first result was not a fluke of one direction. It was not — the deep sky looks much the same whichever way you point.',
    stats:{ 'Observed':'October 1998', 'Purpose':'Confirm the Deep Field result' } },
  { id:'hudf', highlights:[ { name:'JADES-GS-z13-0', z:13.20, ra:3.543325, dec:-27.7765, note:'The most distant galaxy with a measured redshift inside this field: found and confirmed by Webb in 2022, in the patch Hubble had stared at.' } ], scopes:['Hubble'], name:'Hubble Ultra Deep Field', ra:3.5442, dec:-27.791, arcmin:3.3, year:2004, con:'Fornax',
    color:'#a8c0ff', count:10000,
    desc:'A deeper stare still: 800 exposures over 400 orbits between September 2003 and January 2004, the equivalent of eleven days of light. It revealed about 10,000 galaxies, some seen as they were within a billion years of the Big Bang. Webb, Chandra and Spitzer have all returned to this same patch.',
    stats:{ 'Observed':'2003-2004', 'Exposure':'≈11.3 days over 400 orbits', 'Galaxies found':'≈10,000' } },
  { id:'xdf', highlights:[ { name:'JADES-GS-z13-0', z:13.20, ra:3.543325, dec:-27.7765, note:'The most distant galaxy with a measured redshift inside this field: found and confirmed by Webb in 2022, in the patch Hubble had stared at.' } ], scopes:['Hubble'], name:'Hubble eXtreme Deep Field', ra:3.5442, dec:-27.791, arcmin:2.3, year:2012, con:'Fornax',
    color:'#b8b0ff', count:5500,
    desc:'Ten years of exposures of the Ultra Deep Field region combined into one image — about 23 days of total light, and the faintest view of the universe Hubble ever produced.',
    stats:{ 'Released':'2012', 'Exposure':'≈23 days, combined over 10 years', 'Galaxies found':'≈5,500', 'Oldest light':'≈13.2 billion years' } },
  { id:'hlf', highlights:[ { name:'JADES-GS-z14-0', z:14.18, ra:3.53886, dec:-27.85564, note:'The most distant galaxy with a measured redshift inside this field. Webb found it; it does not show in the earlier pictures.' } ], scopes:['Hubble'], name:'Hubble Legacy Field', ra:3.5442, dec:-27.791, arcmin:25, year:2019, con:'Fornax',
    color:'#c8c0ff', count:265000,
    desc:'Sixteen years of Hubble exposures on and around the Ultra Deep Field — 7,500 frames from 31 programmes — assembled in 2019 into one mosaic about the width of the full Moon. It holds some 265,000 galaxies, from a few hundred million years after the Big Bang to the present day, and is the deepest wide view of the universe Hubble will ever make.',
    stats:{ 'Released':'2019', 'Exposures':'7,500 over 16 years', 'Galaxies':'≈265,000', 'Width':'About the full Moon' } },
  { id:'frontier', scopes:['Hubble','JWST'], name:"Pandora's Cluster (Abell 2744)", ra:0.23875, dec:-30.3886, arcmin:3.4, year:2014, con:'Sculptor',
    color:'#9fc8ff', count:6000,
    desc:'The first of Hubble\'s six Frontier Fields (2013-2016, 840 orbits): massive galaxy clusters used as natural telescopes. Abell 2744\'s gravity bends and magnifies the light of galaxies far behind it, so the deep image reaches fainter than any unlensed field. Webb\'s UNCOVER programme came back to the same cluster in 2022 and pulled out galaxies from the first 300 million years.',
    stats:{ 'Hubble':'2013-2014, Frontier Fields', 'Webb':'2022-2023, UNCOVER', 'Trick':'Gravitational lensing', 'Cluster mass':'≈4 × 10¹⁴ Suns' },
    highlights:[
      { name:'Abell 2744 itself', z:0.308, ra:0.23875, dec:-30.3886, note:'The lensing cluster — four smaller clusters in the middle of merging.' },
      { name:'UNCOVER-z13', z:13.08, note:'Confirmed by Webb spectroscopy in 2023, its light magnified by the cluster.' },
      { name:'UNCOVER-z12', z:12.39, note:'A second early galaxy from the same Webb programme.' } ] },
  { id:'macsj1149', scopes:['Hubble'], name:'MACS J1149 (Icarus & SN Refsdal)', ra:11.82658, dec:22.3986, arcmin:3.4, year:2015, con:'Leo',
    color:'#9fc8ff', count:5000,
    desc:'Another Frontier Fields cluster, and the stage for two firsts. In 2014 Hubble caught supernova Refsdal split into four images by the cluster\'s gravity — and astronomers predicted a fifth image would arrive a year later. It did, in December 2015. In 2018 the same cluster magnified a single blue star, nicknamed Icarus, more than 2,000 times: the most distant individual star seen until Earendel.',
    stats:{ 'Observed':'2014-2016', 'Trick':'Gravitational lensing', 'Firsts':'Predicted supernova reappearance; lensed single star' },
    highlights:[
      { name:'Icarus (MACS J1149 LS1)', z:1.49, ra:11.8266, dec:22.3965, note:'A blue supergiant magnified over 2,000 times by a passing star in the cluster, seen in 2016-2018.' },
      { name:'Supernova Refsdal', z:1.49, note:'First multiply-imaged supernova; its fifth image appeared on schedule in December 2015.' },
      { name:'MACS1149-JD1', z:9.11, note:'A galaxy seen about 550 million years after the Big Bang; its oxygen, found with ALMA in 2018, shows its stars began forming only about 250 million years after the Big Bang.' } ] },
  { id:'sunrisearc', scopes:['Hubble','JWST'], name:'The Sunrise Arc (Earendel)', ra:1.62311, dec:-8.4645, arcmin:3.4, year:2022, con:'Cetus',
    color:'#9fc8ff', count:4000,
    desc:'A galaxy from the first billion years, stretched into a thin arc by the cluster WHL0137-08 in front of it. Along the arc sits a point of light that Hubble showed in 2022 to be a single star — Earendel — magnified thousands of times. Webb followed up and found it is probably a hot, massive star, possibly with a cooler companion.',
    stats:{ 'Hubble':'2016-2022, RELICS survey', 'Webb':'2022-2023', 'Lens':'Cluster WHL0137-08' },
    highlights:[
      { name:'Earendel', z:5.926, ra:1.62311, dec:-8.4645, note:'The most distant single star known, seen as it was when the universe was under a billion years old.' } ] },
  { id:'pillars', scopes:['Hubble','JWST'], kind:'target', name:'Pillars of Creation', ra:18.31425, dec:-13.8167, arcmin:5, year:1995, con:'Serpens',
    color:'#e0b890', link:'m16',
    desc:'Hubble\'s most famous photograph, taken on 1 April 1995 and remade in 2014: three columns of cold gas in the Eagle Nebula, several light years tall, being eroded by the ultraviolet light of hot young stars nearby. Webb\'s 2022 infrared view sees through the dust to newborn stars glowing inside the tips of the pillars.',
    stats:{ 'Hubble':'1995, again in 2014', 'Webb':'October 2022', 'Height of the tallest pillar':'≈4 light years' } },
  /* ---- Webb ---- */
  { id:'jwstdeep', scopes:['JWST'], name:"Webb's First Deep Field", ra:7.38875, dec:-73.4543, arcmin:2.4, year:2022, con:'Volans',
    color:'#ffcf8f', count:5000,
    desc:'The first full-colour image released from the James Webb Space Telescope, centred on the galaxy cluster SMACS 0723. The cluster\'s gravity bends and magnifies the light of galaxies far behind it, so a half-day exposure reached further than Hubble managed in weeks. Within hours of the pictures, Webb\'s spectrograph had measured distances to galaxies seen 600 million years after the Big Bang.',
    stats:{ 'Released':'11 July 2022', 'Exposure':'≈12.5 hours', 'Target':'Cluster SMACS 0723', 'Trick':'Gravitational lensing' },
    highlights:[
      { name:'SMACS J0723.3−7327', z:0.39, ra:7.38875, dec:-73.4543, note:'The lensing cluster at the centre of the image.' },
      { name:'Galaxies at z ≈ 8.5', z:8.5, note:'Redshifts measured by NIRSpec within hours — among the first spectra of such early galaxies.' } ] },
  { id:'jades', scopes:['JWST'], name:'JADES', ra:3.5413, dec:-27.82, arcmin:12, year:2022, con:'Fornax',
    color:'#ffc98f', count:15000,
    desc:'The JWST Advanced Deep Extragalactic Survey — about 770 hours pointed at the same southern patch Hubble had gone deepest on, so the two could be compared directly. It produced JADES-GS-z14-0, a galaxy seen as it was roughly 290 million years after the Big Bang, far brighter and more developed than anyone expected so early.',
    stats:{ 'Started':'2022', 'Time':'≈770 hours', 'Overlaps':'Hubble Ultra Deep Field' },
    highlights:[
      { name:'JADES-GS-z14-0', z:14.18, ra:3.53886, dec:-27.85564, note:'Confirmed in May 2024. Already a few hundred million Suns of stars — models did not expect anything this bright this early.' },
      { name:'JADES-GS-z14-1', z:13.90, note:'A fainter companion in distance, confirmed at the same time.' },
      { name:'JADES-GS-z13-0', z:13.20, note:'The record holder in December 2022 — the first galaxy confirmed beyond z = 13.' } ] },
  { id:'ceers', scopes:['JWST'], name:'CEERS', ra:14.3242, dec:52.83, arcmin:10, arcminH:34, pa:40, year:2022, con:'Bootes',
    color:'#ffc98f', count:9000,
    desc:'An early-release survey of the Extended Groth Strip, among the first Webb data made public. It turned up surprisingly massive galaxies in the early universe, one of the most distant black holes known — and a cautionary tale, when one candidate first placed at enormous distance turned out to be far closer.',
    stats:{ 'Observed':'2022', 'Field':'Extended Groth Strip' },
    highlights:[
      { name:"Maisie's Galaxy", z:11.41, ra:14.329543, dec:52.942442, note:'Named for the discoverer\'s daughter; spectroscopically confirmed in 2023.' },
      { name:'CEERS 1019', z:8.68, note:'A galaxy feeding a black hole of about 9 million Suns — one of the most distant active black holes found.' } ] },
  { id:'cosmosweb', highlights:[ { name:'MoM-z14', z:14.44, ra:10.006222, dec:2.27316, note:'The most distant galaxy confirmed so far (the record as of October 2026) lies inside this field.' } ], scopes:['JWST'], name:'COSMOS-Web', ra:10.0078, dec:2.2, arcmin:44, year:2023, con:'Sextans',
    color:'#ffd8a0', count:12000,
    desc:'The largest Webb programme by area — a wide, shallower sweep rather than a narrow deep stare, covering about half a square degree to catch rare objects a small field would simply miss. It is the Webb layer of the COSMOS survey that dozens of telescopes have built up since 2003.',
    stats:{ 'Observed':'2023-2024', 'Time':'≈250 hours', 'Area':'≈0.54 square degrees', 'Approach':'Wide and shallow' } },
  { id:'ngdeep', tripNote:'NGDEEP is a patch of sky, not a place. Its most distant galaxies have only estimated distances so far, with no confirmed record to travel to.', scopes:['JWST'], name:'NGDEEP', ra:3.55, dec:-27.85, arcmin:5, year:2023, con:'Fornax',
    color:'#ffc98f', count:6000,
    desc:'A very deep pointing beside the Hubble Ultra Deep Field, combining imaging with spectroscopy to weigh the faintest small galaxies — the ones thought to have cleared the fog of neutral hydrogen in the early universe.',
    stats:{ 'Observed':'2023', 'Goal':'Faint dwarf galaxies and reionisation' } },
  { id:'cosmiccliffs', dLy:7600, scopes:['JWST'], kind:'target', name:'Cosmic Cliffs (NGC 3324)', ra:10.62222, dec:-58.64167, arcmin:7, year:2022, con:'Carina',
    color:'#e8b07a', links:['carinanebula'],
    desc:'Webb\'s first-release view of the edge of NGC 3324, a bubble of gas at the corner of the Carina Nebula, 7,600 light years away, blown open by hot young stars above it. The "cliffs" are the wall of the bubble; in infrared Webb saw jets and newborn stars inside it that Hubble could not see through the dust.',
    stats:{ 'Released':'12 July 2022', 'Distance':'≈7,600 light years', 'Instruments':'NIRCam and MIRI' } },
  { id:'southernring', dLy:2500, scopes:['JWST'], kind:'target', name:'Southern Ring Nebula (NGC 3132)', ra:10.11717, dec:-40.43639, arcmin:2.5, year:2022, con:'Vela',
    color:'#a9c8e8',
    desc:'The shed outer layers of a dying star, about 2,500 light years away. Webb showed that the bright star at the centre is only a companion — the faint, dust-shrouded one beside it made the nebula — and traced concentric shells of gas thrown off over thousands of years.',
    stats:{ 'Released':'12 July 2022', 'Distance':'≈2,500 light years', 'Type':'Planetary nebula' } },
  { id:'stephansquintet', dLy:290e6, dWhat:'its four interacting galaxies; the fifth, NGC 7320, is a foreground galaxy only 40 million light years away', scopes:['JWST','Hubble'], kind:'target', name:"Stephan's Quintet", ra:22.59931, dec:33.96, arcmin:6, year:2022, con:'Pegasus',
    color:'#c8b8f0',
    desc:'Five galaxies in Pegasus — four locked in a slow collision 290 million light years away, the fifth a foreground galaxy only 40 million light years out. Webb\'s mosaic, its largest image at the time at over 150 million pixels, shows shock waves and strings of new stars where the galaxies tear at one another.',
    stats:{ 'Released':'12 July 2022', 'Distance':'≈290 million light years', 'Members':'4 interacting + 1 foreground' },
    highlights:[
      { name:'NGC 7320 (foreground)', note:'Only 40 million light years away — a chance alignment, not a member of the group.' } ] },
  { id:'cartwheel', dLy:500e6, dWhat:'NASA\'s figure; its redshift implies nearer 430 million', scopes:['JWST','Hubble'], kind:'target', name:'Cartwheel Galaxy', ra:0.62808, dec:-33.71639, arcmin:2.5, year:2022, con:'Sculptor',
    color:'#e0a0b0',
    desc:'A ring galaxy 500 million light years away in Sculptor. Its spokes and bright outer ring are the aftermath of a smaller galaxy punching straight through its disc a few hundred million years ago, sending a wave of star formation outward like a ripple in a pond. Webb saw through the dust to the young stars in the ring.',
    stats:{ 'Released':'August 2022', 'Distance':'≈500 million light years', 'Diameter':'≈145,000 light years' } },
  { id:'rhooph', dLy:450, scopes:['JWST'], kind:'target', name:'Rho Ophiuchi cloud', ra:16.45, dec:-24.45, arcmin:9, year:2023, con:'Ophiuchus',
    color:'#e0c0a0',
    desc:'One of the nearest star-forming regions to the Sun, about 450 light years away. Webb\'s first-anniversary image shows about fifty young stars, most no heavier than the Sun, with jets punching out of the dark cloud and discs — future planetary systems — around several of them.',
    stats:{ 'Released':'12 July 2023', 'Distance':'≈450 light years (measured by parallax; NASA\'s release says 390)', 'Young stars':'≈50' } },
  { id:'casa', scopes:['JWST','Chandra','Hubble'], kind:'target', name:'Cassiopeia A', ra:23.39, dec:58.815, arcmin:5, year:2023, con:'Cassiopeia',
    color:'#c0d8ff', link:'casA',
    desc:'The wreckage of a star whose explosion reached Earth around 1670. Chandra\'s very first image in 1999 was of this remnant; Webb\'s 2023 infrared view added the "Green Monster", a curtain of debris in front of the blast, and light echoes moving through the surrounding dust.',
    stats:{ 'Chandra':'First light, August 1999', 'Webb':'2023', 'Distance':'≈11,000 light years' } },
  { id:'crabview', scopes:['Hubble','Chandra','JWST'], kind:'target', name:'Crab Nebula', ra:5.5756, dec:22.0145, arcmin:6, year:2005, con:'Taurus',
    color:'#c0c8e0', link:'m1',
    desc:'The remains of a supernova seen in 1054, 6,200 light years away, with a pulsar spinning 30 times a second at its heart. Hubble mapped its filaments, Chandra caught the rings and jets of the pulsar wind in X-rays, and Webb in 2023 traced the dust and the synchrotron glow together.',
    stats:{ 'Hubble':'2005 mosaic', 'Chandra':'Pulsar wind rings', 'Webb':'2023', 'Distance':'≈6,200 light years' } },
  /* ---- Chandra, Spitzer, Kepler, Roman ---- */
  { id:'cdfs', highlights:[ { name:'JADES-GS-z14-0', z:14.18, ra:3.53886, dec:-27.85564, note:'The most distant galaxy with a measured redshift inside this field. Webb found it; it does not show in the earlier pictures.' } ], scopes:['Chandra'], name:'Chandra Deep Field South', ra:3.54111, dec:-27.80833, arcmin:16, year:2016, con:'Fornax',
    color:'#c79aff',
    desc:'The deepest X-ray image ever made: 7 million seconds — 81 days — of Chandra exposure on the same southern patch as the Ultra Deep Field, built up between 1999 and 2016. X-rays come from gas falling into black holes, so this is a census of the supermassive black holes growing inside the galaxies Hubble and Webb see.',
    stats:{ 'Exposure':'7 Ms (≈81 days), 1999-2016', 'Sources':'≈1,000', 'Sees':'X-rays' } },
  { id:'cdfn', highlights:[ { name:'GN-z11', z:10.603, ra:12.60707, dec:62.24206, note:'The most distant galaxy with a measured redshift inside this field.' } ], scopes:['Chandra'], name:'Chandra Deep Field North', ra:12.6137, dec:62.216, arcmin:17, year:2002, con:'Ursa Major',
    color:'#c79aff',
    desc:'Two million seconds — 23 days — of Chandra time on the original Hubble Deep Field, finding the X-ray glow of black holes in galaxies that Hubble had photographed a few years earlier.',
    stats:{ 'Exposure':'2 Ms (≈23 days)', 'Completed':'2002', 'Sees':'X-rays' } },
  { id:'goodss', highlights:[ { name:'JADES-GS-z14-0', z:14.18, ra:3.53886, dec:-27.85564, note:'The most distant galaxy with a measured redshift inside this field. Webb found it; it does not show in the earlier pictures.' } ], scopes:['Spitzer','Hubble','Chandra'], name:'GOODS-South', ra:3.5442, dec:-27.8, arcmin:16, year:2004, con:'Fornax',
    color:'#e0a0c0',
    desc:'The Great Observatories Origins Deep Survey: Hubble, Spitzer and Chandra pooled their time on two patches — this one in Fornax and one around the original Deep Field — so the same galaxies could be studied in visible, infrared and X-ray light at once. Spitzer\'s infrared view weighed the stars in galaxies Hubble saw only as faint smudges.',
    stats:{ 'Observed':'2002-2004', 'Observatories':'Hubble, Spitzer, Chandra', 'Fields':'GOODS-South and GOODS-North' } },
  { id:'keplerfield', tripNote:'The Kepler field is a patch of sky, not a place. Most of the stars Kepler watched in it are 600 to 3,000 light years away, so there is no single trip to time.', scopes:['Kepler'], name:'The Kepler field', ra:19.37778, dec:44.5, arcmin:640, year:2009, con:'Cygnus',
    color:'#d8c88f', links:['kepler186f','kepler452b','kepler16b'],
    desc:'For four years Kepler kept its 95-megapixel camera on this single patch between Cygnus and Lyra, measuring the brightness of 150,000 stars every 30 minutes. Dips of one part in ten thousand betrayed planets crossing in front of their stars: more than 2,600 confirmed, and the discovery that planets outnumber stars in our galaxy.',
    stats:{ 'Observed':'2009-2013', 'Area':'115 square degrees', 'Stars watched':'≈150,000', 'Planets confirmed':'over 2,600' } },
  { id:'romanbulge', dLy:27000, dWhat:'the centre of the galaxy; the stars it will watch lie a few thousand light years either side', scopes:['Roman'], name:'Roman Galactic Bulge survey', ra:17.9, dec:-29.5, arcmin:85, year:2027, con:'Sagittarius', planned:true,
    color:'#9ad4a0',
    desc:'Roman\'s first big survey after it reaches L2 and finishes commissioning: about two square degrees of the crowded Galactic bulge, watched for months at a time to catch microlensing — the brief brightening of a background star when another star and its planets pass in front of it. It is expected to find over a thousand planets, many far from their stars where transits cannot reach.',
    stats:{ 'Status':'Planned — Roman launched 31 August 2026', 'Area':'≈2 square degrees', 'Method':'Gravitational microlensing', 'Position':'Approximate' } }
];

/* ---------------- Constellations ----------------
   Names only — no stick figures. ra/dec is the centre of the
   figure, area in square degrees. Rendered as sky labels that
   sit at infinity and give way to object labels.            */
const CONSTELLATIONS = [
  { id:'andromeda', name:'Andromeda', ra:0.8, dec:37.4, area:722, key:true, desc:'Holds the Andromeda Galaxy, the furthest thing most eyes can see unaided.', },
  { id:'antlia', name:'Antlia', ra:10.267, dec:-32.5, area:239, },
  { id:'apus', name:'Apus', ra:16.15, dec:-75.3, area:206, },
  { id:'aquarius', name:'Aquarius', ra:22.283, dec:-10.8, area:980, desc:'The Water Bearer, one of the oldest recorded constellations.', },
  { id:'aquila', name:'Aquila', ra:19.667, dec:3.4, area:652, key:true, desc:'The Eagle, led by brilliant Altair.', },
  { id:'ara', name:'Ara', ra:17.383, dec:-56.6, area:237, },
  { id:'aries', name:'Aries', ra:2.633, dec:20.8, area:441, desc:'The Ram, once marking the Sun\'s position at the spring equinox.', },
  { id:'auriga', name:'Auriga', ra:6.067, dec:42.0, area:657, key:true, desc:'The Charioteer, anchored by golden Capella.', },
  { id:'bootes', name:'Bootes', ra:14.717, dec:31.2, area:907, key:true, desc:'The Herdsman, marked by orange Arcturus.', },
  { id:'caelum', name:'Caelum', ra:4.7, dec:-37.9, area:125, },
  { id:'camelopardalis', name:'Camelopardalis', ra:8.85, dec:69.4, area:757, },
  { id:'cancer', name:'Cancer', ra:8.65, dec:19.8, area:506, desc:'The faintest zodiac constellation, but home to the Beehive Cluster.', },
  { id:'canesvenatici', name:'Canes Venatici', ra:13.117, dec:40.1, area:465, desc:'The Hunting Dogs, containing the Whirlpool Galaxy.', },
  { id:'canismajor', name:'Canis Major', ra:6.833, dec:-22.1, area:380, key:true, desc:'The Great Dog, led by Sirius, the brightest star in the sky.', },
  { id:'canisminor', name:'Canis Minor', ra:7.65, dec:6.4, area:183, },
  { id:'capricornus', name:'Capricornus', ra:21.05, dec:-18.0, area:414, },
  { id:'carina', name:'Carina', ra:8.683, dec:-63.2, area:494, desc:'The Keel, holding Canopus and the vast Carina Nebula.', },
  { id:'cassiopeia', name:'Cassiopeia', ra:1.317, dec:62.2, area:598, key:true, desc:'The unmistakable W, circling the north pole.', },
  { id:'centaurus', name:'Centaurus', ra:13.067, dec:-47.3, area:1060, key:true, desc:'Points to Alpha Centauri, the nearest star system to the Sun.', },
  { id:'cepheus', name:'Cepheus', ra:2.55, dec:71.0, area:588, },
  { id:'cetus', name:'Cetus', ra:1.667, dec:-7.2, area:1231, key:true, desc:'The Whale, and home to Mira, the first variable star recognised.', },
  { id:'chamaeleon', name:'Chamaeleon', ra:10.683, dec:-79.2, area:132, },
  { id:'circinus', name:'Circinus', ra:14.567, dec:-63.0, area:93, },
  { id:'columba', name:'Columba', ra:5.85, dec:-35.1, area:270, },
  { id:'comaberenices', name:'Coma Berenices', ra:12.783, dec:23.3, area:386, desc:'A faint constellation crowded with galaxies.', },
  { id:'coronaaustralis', name:'Corona Australis', ra:18.65, dec:-41.1, area:128, },
  { id:'coronaborealis', name:'Corona Borealis', ra:15.833, dec:32.6, area:179, desc:'A near-perfect arc of stars, the Northern Crown.', },
  { id:'corvus', name:'Corvus', ra:12.433, dec:-18.4, area:184, },
  { id:'crater', name:'Crater', ra:11.4, dec:-15.9, area:282, },
  { id:'crux', name:'Crux', ra:12.45, dec:-60.2, area:68, key:true, desc:'The Southern Cross — the smallest constellation of all, and a southern signpost.', },
  { id:'cygnus', name:'Cygnus', ra:20.583, dec:44.5, area:804, key:true, desc:'The Swan, flying down the Milky Way, with Deneb at its tail.', },
  { id:'delphinus', name:'Delphinus', ra:20.7, dec:11.7, area:189, },
  { id:'dorado', name:'Dorado', ra:5.233, dec:-59.4, area:179, desc:'Contains most of the Large Magellanic Cloud.', },
  { id:'draco', name:'Draco', ra:15.133, dec:67.0, area:1083, key:true, desc:'The Dragon, coiling around the north celestial pole.', },
  { id:'equuleus', name:'Equuleus', ra:21.183, dec:7.8, area:72, },
  { id:'eridanus', name:'Eridanus', ra:3.3, dec:-28.8, area:1138, desc:'A long river of stars winding far into the southern sky.', },
  { id:'fornax', name:'Fornax', ra:2.8, dec:-31.6, area:398, },
  { id:'gemini', name:'Gemini', ra:7.067, dec:22.6, area:514, key:true, desc:'The Twins, Castor and Pollux.', },
  { id:'grus', name:'Grus', ra:22.45, dec:-46.4, area:366, },
  { id:'hercules', name:'Hercules', ra:17.383, dec:27.5, area:1225, key:true, desc:'Holds M 13, the finest globular cluster in northern skies.', },
  { id:'horologium', name:'Horologium', ra:3.283, dec:-53.3, area:249, },
  { id:'hydra', name:'Hydra', ra:11.617, dec:-14.5, area:1303, desc:'The largest constellation, sprawling across a quarter of the sky.', },
  { id:'hydrus', name:'Hydrus', ra:2.35, dec:-70.0, area:243, },
  { id:'indus', name:'Indus', ra:21.967, dec:-59.7, area:294, },
  { id:'lacerta', name:'Lacerta', ra:22.467, dec:46.0, area:201, },
  { id:'leo', name:'Leo', ra:10.667, dec:13.1, area:947, key:true, desc:'The Lion, with Regulus at the base of its sickle-shaped mane.', },
  { id:'leominor', name:'Leo Minor', ra:10.25, dec:32.1, area:232, },
  { id:'lepus', name:'Lepus', ra:5.567, dec:-19.0, area:290, },
  { id:'libra', name:'Libra', ra:15.2, dec:-15.2, area:538, desc:'The Scales — its brightest stars still carry names meaning the claws of the Scorpion.', },
  { id:'lupus', name:'Lupus', ra:15.217, dec:-42.7, area:334, },
  { id:'lynx', name:'Lynx', ra:7.983, dec:47.5, area:545, desc:'Named because you supposedly need the eyes of a lynx to see it.', },
  { id:'lyra', name:'Lyra', ra:18.85, dec:36.7, area:286, key:true, desc:'Small but brilliant, containing Vega and the Ring Nebula.', },
  { id:'mensa', name:'Mensa', ra:5.417, dec:-77.5, area:153, },
  { id:'microscopium', name:'Microscopium', ra:20.967, dec:-36.3, area:210, },
  { id:'monoceros', name:'Monoceros', ra:7.05, dec:0.3, area:482, desc:'Faint, but it lies across the Milky Way and is rich in nebulae.', },
  { id:'musca', name:'Musca', ra:12.583, dec:-70.2, area:138, },
  { id:'norma', name:'Norma', ra:15.9, dec:-51.4, area:165, },
  { id:'octans', name:'Octans', ra:23.0, dec:-82.2, area:291, desc:'Contains the south celestial pole, but no bright pole star.', },
  { id:'ophiuchus', name:'Ophiuchus', ra:17.4, dec:-7.9, area:948, key:true, desc:'The Serpent Bearer — the zodiac\'s unofficial thirteenth sign.', },
  { id:'orion', name:'Orion', ra:5.583, dec:5.9, area:594, key:true, desc:'The most recognisable constellation in the sky, with the Great Nebula hanging from its belt.', },
  { id:'pavo', name:'Pavo', ra:19.617, dec:-65.8, area:378, },
  { id:'pegasus', name:'Pegasus', ra:22.7, dec:19.5, area:1121, key:true, desc:'The Winged Horse, marked by a great square of four stars.', },
  { id:'perseus', name:'Perseus', ra:3.167, dec:45.0, area:615, key:true, desc:'Contains Algol, the Demon Star, which visibly dims every few days.', },
  { id:'phoenix', name:'Phoenix', ra:0.933, dec:-48.6, area:469, },
  { id:'pictor', name:'Pictor', ra:5.7, dec:-53.5, area:247, desc:'Home to Beta Pictoris and its planet-forming disc.', },
  { id:'pisces', name:'Pisces', ra:0.483, dec:13.7, area:889, desc:'The Fishes, now holding the Sun at the spring equinox.', },
  { id:'piscisaustrinus', name:'Piscis Austrinus', ra:22.283, dec:-30.6, area:245, desc:'Led by Fomalhaut and its sharp-edged ring of debris.', },
  { id:'puppis', name:'Puppis', ra:7.25, dec:-31.2, area:673, },
  { id:'pyxis', name:'Pyxis', ra:8.95, dec:-27.4, area:221, },
  { id:'reticulum', name:'Reticulum', ra:3.917, dec:-60.0, area:114, },
  { id:'sagitta', name:'Sagitta', ra:19.65, dec:18.9, area:80, desc:'The Arrow — third smallest, but an ancient figure.', },
  { id:'sagittarius', name:'Sagittarius', ra:19.1, dec:-28.5, area:867, key:true, desc:'Looking this way you look toward the centre of the galaxy.', },
  { id:'scorpius', name:'Scorpius', ra:16.883, dec:-27.0, area:497, key:true, desc:'The Scorpion, with red Antares beating at its heart.', },
  { id:'sculptor', name:'Sculptor', ra:0.433, dec:-32.1, area:475, desc:'Contains the south galactic pole, a clear window out of our galaxy.', },
  { id:'scutum', name:'Scutum', ra:18.667, dec:-9.9, area:109, desc:'Small, but it holds the densest star cloud of the Milky Way.', },
  { id:'serpens', name:'Serpens', ra:16.95, dec:6.1, area:637, desc:'The only constellation split into two separate pieces.', },
  { id:'sextans', name:'Sextans', ra:10.267, dec:-2.6, area:314, },
  { id:'taurus', name:'Taurus', ra:4.7, dec:14.9, area:797, key:true, desc:'The Bull, carrying both the Pleiades and the Hyades.', },
  { id:'telescopium', name:'Telescopium', ra:19.317, dec:-51.0, area:252, },
  { id:'triangulum', name:'Triangulum', ra:2.183, dec:31.5, area:132, desc:'Small, but home to the Triangulum Galaxy.', },
  { id:'triangulumaustrale', name:'Triangulum Australe', ra:16.083, dec:-65.4, area:110, },
  { id:'tucana', name:'Tucana', ra:23.767, dec:-65.8, area:295, desc:'Holds the Small Magellanic Cloud and the cluster 47 Tucanae.', },
  { id:'ursamajor', name:'Ursa Major', ra:11.317, dec:50.7, area:1280, key:true, desc:'Contains the Plough, whose pointer stars lead to Polaris.', },
  { id:'ursaminor', name:'Ursa Minor', ra:15.0, dec:77.7, area:256, key:true, desc:'The Little Bear, with Polaris at the tip of its tail.', },
  { id:'vela', name:'Vela', ra:9.567, dec:-47.2, area:500, },
  { id:'virgo', name:'Virgo', ra:13.4, dec:-4.2, area:1294, key:true, desc:'The second-largest constellation, and a doorway onto the Virgo Cluster of galaxies.', },
  { id:'volans', name:'Volans', ra:7.783, dec:-69.8, area:141, },
  { id:'vulpecula', name:'Vulpecula', ra:20.233, dec:24.4, area:268, desc:'Faint, but it contains the Dumbbell Nebula.', }
];

/* ---------------- Famous small bodies ----------------
   The JPL catalogue (catalog-sbdb.js) has ~60,000 rows; these are the ones
   promoted into the browse panel at startup, with a line of context each.
   Keyed by the SBDB name field. */
const FEATURED_ASTEROIDS = ['Vesta','Pallas','Juno','Hygiea','Psyche','Eros','Bennu','Ryugu','Apophis',
  'Itokawa','Ida','Gaspra','Mathilde','Lutetia','Didymos','Chiron','Sedna','Quaoar','Gonggong','Orcus',
  'Hektor','Patroclus','Interamnia','Davida'];
/* Ambiguous names use the full designation: '9P/Tempel 1' rather than 'Tempel', because
   several comets share a discoverer. Hyakutake, C/2020 F3 NEOWISE and C/2011 W3 Lovejoy
   are absent on purpose — their orbits are so nearly parabolic (e > 0.995) that a two-body
   propagation from decades-old elements would put them nowhere real. */
const FEATURED_COMETS = ['Halley','Encke','Hale-Bopp','Churyumov-Gerasimenko','Swift-Tuttle','9P/Tempel 1',
  '81P/Wild 2','Borrelly','103P/Hartley 2','Tempel-Tuttle','Holmes','Machholz'];
const FAMOUS_SMALL_BODIES = {
  'Vesta':      'The brightest asteroid, and the only one sometimes visible to the naked eye. Dawn orbited it in 2011-12 and found a differentiated body — a crust, mantle and iron core — a planet that never finished forming.',
  'Pallas':     'The second asteroid found, in 1802. Its orbit is tilted 35 degrees, and its surface is so battered that Dawn-era imaging shows it looks like a golf ball.',
  'Juno':       'The third asteroid discovered, in 1804 — one of the four originally counted as planets before the word "asteroid" was coined.',
  'Hygiea':     'The fourth-largest asteroid and possibly round enough to count as a dwarf planet.',
  'Psyche':     'Thought to be the exposed metal core of a shattered protoplanet. NASA\'s Psyche spacecraft, launched 2023, arrives in 2029.',
  'Eros':       'The first asteroid ever orbited and landed on — NEAR Shoemaker touched down in 2001. A 34 km peanut that crosses Mars\' orbit.',
  'Bennu':      'OSIRIS-REx scooped a sample from it in 2020 and delivered it to Earth in 2023. A rubble pile with a small chance of hitting Earth in the 2100s.',
  'Ryugu':      'Hayabusa2 collected samples from this spinning-top-shaped rubble pile in 2019 and returned them in 2020.',
  'Apophis':    'Briefly rated the most dangerous known asteroid after its 2004 discovery. On 13 April 2029 it will pass closer than geostationary satellites — visible to the naked eye.',
  'Itokawa':    'The first asteroid ever sampled, by Hayabusa in 2005. A loose pile of rubble rather than a solid rock.',
  'Ida':        'Galileo flew past it in 1993 and found the first known asteroid moon, Dactyl.',
  'Gaspra':     'The first asteroid ever imaged up close, by Galileo in 1991.',
  'Mathilde':   'So dark and so porous that it is more than half empty space. Visited by NEAR Shoemaker in 1997.',
  'Lutetia':    'Rosetta flew past this 100 km body in 2010 — the largest asteroid visited at the time.',
  'Didymos':    'Its small moon Dimorphos was struck by NASA\'s DART spacecraft in 2022, the first deliberate deflection test. The orbit changed by 32 minutes.',
  'Chiron':     'Half comet, half asteroid, orbiting between Saturn and Uranus — the first Centaur, and it has rings.',
  'Sedna':      'One of the most distant objects known, on an orbit that takes over 11,000 years and never comes closer than 76 AU. Nothing in the known solar system explains that orbit.',
  'Quaoar':     'A large trans-Neptunian world with a ring far outside where rings should be able to exist.',
  'Gonggong':   'One of the largest known trans-Neptunian objects, red and slow-spinning, with a moon.',
  'Orcus':      'The "anti-Pluto" — same orbital resonance with Neptune, but always on the opposite side of the Sun from Pluto.',
  'Hektor':     'The largest Jupiter Trojan, an elongated body with its own small moon.',
  'Patroclus':  'A binary Trojan — two bodies of similar size orbiting each other. A Lucy mission target in 2033.',
  'Interamnia': 'One of the largest main-belt asteroids, and among the most massive not yet visited.',
  'Davida':     'A large, dark main-belt asteroid over 270 km across.',
  'Halley':     'The comet that made comets predictable. Edmond Halley showed the sightings of 1531, 1607 and 1682 were one object and correctly forecast its 1758 return. Last seen 1986; next in 2061.',
  'Encke':      'The shortest-period comet known, returning every 3.3 years. Its debris causes the Taurid meteor showers.',
  'Hale-Bopp':  'The great comet of 1997, visible to the naked eye for a record 18 months. Its nucleus is an unusually large 60 km.',
  'Churyumov-Gerasimenko': 'Rosetta orbited this rubber-duck-shaped comet for two years and put the Philae lander on it in 2014 — the first landing on a comet.',
  'Swift-Tuttle': 'The parent of the Perseid meteor shower every August. At 26 km it is the largest object known to make repeated close passes of Earth.',
  '9P/Tempel 1': 'Deep Impact fired a copper projectile into it in 2005 to see what lay beneath the surface.',
  '81P/Wild 2': 'Stardust flew through its coma in 2004 and brought comet dust back to Earth in 2006.',
  'Borrelly':   'Visited by Deep Space 1 in 2001, which found a bowling-pin-shaped nucleus.',
  '103P/Hartley 2': 'Deep Impact\'s second target, in 2010 — a small, hyperactive comet venting carbon dioxide.',
  'Tempel-Tuttle': 'The parent of the Leonid meteor shower, which produces spectacular storms every 33 years.',
  'Holmes':     'In October 2007 it brightened half a million times in under two days, briefly becoming the largest object in the solar system by volume.',
  'Machholz':   'A short-period comet with an unusual chemistry, possibly an interloper from another star system.'
};

/* ---------------- Featured artificial satellites ----------------
   Prefixes, matched against Celestrak OBJECT_NAME: early Starlinks deorbit, GPS
   flies as NAVSTAR and Galileo as GSAT, so exact names go stale. */
/* Real sizes for satellites, in metres, keyed by the exact catalogue name (a trailing * matches every name that starts that way).
   [largest published dimension, what it measures, true if it is only a part or a rough figure].
   Only spacecraft with a published figure are listed; everything else honestly has no size. Sources: NASA, ESA, NOAA, ISRO,
   CMSA and builders' fact sheets, read October 2026. Starlink is left out on purpose: its generations differ several-fold
   in size and the catalogue name does not say which is which. */
const SAT_SIZES = {
  'ISS (ZARYA)': [109, 'the whole station, end to end across its truss and solar arrays'],
  'CSS (TIANHE)': [55, 'the whole three-module station, across a lab module\'s solar wings'],
  'NAVSTAR 43 (USA 132)': [11.4, 'across its two solar wings'],
  'LANDSAT 9': [9.8, 'its solar panel, the largest part; the body is 4.6 m tall', true],
  'NOAA 20 (JPSS-1)': [10.4, '10.4 m long with its solar array and booms deployed'],
  'TERRA': [9, 'its solar wing, the largest part; the body is 6.8 m long', true],
  'SENTINEL-2A': [4.1, 'a solar wing, the largest part; the body is 3.4 m long', true],
  'GOES 16': [6.1, 'spacecraft 6.1 × 5.6 × 3.9 m'], 'GOES 17': [6.1, 'spacecraft 6.1 × 5.6 × 3.9 m'],
  'GOES 18': [6.1, 'spacecraft 6.1 × 5.6 × 3.9 m'], 'GOES 19': [6.1, 'spacecraft 6.1 × 5.6 × 3.9 m'],
  'IRIDIUM *': [9.4, 'across its two solar arrays'],
  'ONEWEB-0012': [1.3, 'the body only, about 1 × 1 × 1.3 m; its solar panels reach further', true],
  'TDRS 11': [21, 'across its solar arrays, tip to tip'], 'TDRS 12': [21, 'across its solar arrays, tip to tip'], 'TDRS 13': [21, 'across its solar arrays, tip to tip'],
  'GSAT-8': [3.1, 'the body only, 2.0 × 1.77 × 3.1 m; its solar wings reach further', true],
  'GSAT0101 (GALILEO-PFM)': [14.5, 'across its two solar wings (EU figure; an ESA page says 13 m)', true],
  'GSAT0102 (GALILEO-FM2)': [14.5, 'across its two solar wings (EU figure; an ESA page says 13 m)', true],
  'GSAT0103 (GALILEO-FM3)': [14.5, 'across its two solar wings (EU figure; an ESA page says 13 m)', true],
  'GSAT02*': [14.67, 'across its two solar wings']
};
/* Measured diameters (km) the JPL table does not carry. Quaoar: stellar occultations, about 1,100 (Braga-Ribas et al. 2013).
   Orcus: 910 (Fornasier et al. 2013). Gonggong: 1,230 (Kiss et al. 2019). Sedna: thermal models, 906 to 995 with wide error bars (Pal et al. 2012, Rommel et al. 2020). */
const SBDB_DIAM_KM = { '50000 Quaoar': 1100, '90482 Orcus': 910, '225088 Gonggong': 1230, '90377 Sedna': 1000 };
const SBDB_DIAM_NOTE = { '90377 Sedna': 'from its heat glow; estimates run from about 900 to 1,000 km' };
const FEATURED_SATELLITES = ['ISS (ZARYA)','CSS (TIANHE)','STARLINK-','NAVSTAR','LANDSAT 9','NOAA 20',
  'TERRA','SENTINEL-2A','GOES 18','IRIDIUM 1','ONEWEB-0012','TDRS 13','GSAT0'];
const FAMOUS_SATELLITES = {
  'ISS (ZARYA)':  'The International Space Station — a football-field-sized laboratory that has been continuously inhabited since November 2000, circling Earth every 93 minutes at 28,000 km/h.',
  'CSS (TIANHE)': 'Tianhe, the core module of China\'s Tiangong space station, launched in 2021 and permanently crewed since 2022.',
  'STARLINK-':    'A Starlink internet satellite. The constellation numbers in the thousands and is the largest ever flown — the dense shells around Earth are Starlink.',
  'NAVSTAR':      'A GPS navigation satellite in a 12-hour orbit 20,000 km up. Your phone finds itself by timing signals from satellites like this one.',
  'LANDSAT 9':    'The latest in the longest-running Earth-imaging programme, photographing every part of the planet every 16 days since 1972.',
  'NOAA 20':      'A polar-orbiting weather satellite crossing the equator fourteen times a day, feeding the forecasts.',
  'TERRA':        'NASA\'s flagship Earth-observing satellite, launched 1999, measuring the atmosphere, oceans and land together.',
  'SENTINEL-2A':  'Part of Europe\'s Copernicus programme, imaging the whole land surface of Earth every five days in 13 colours.',
  'GOES 18':      'A geostationary weather satellite parked 36,000 km above the Pacific, hanging over the same spot as Earth turns beneath it.',
  'IRIDIUM 1':    'A satellite-phone relay in the Iridium NEXT constellation, which replaced the original satellites famous for their sky-brightening "flares".',
  'ONEWEB-0012':  'Part of the OneWeb broadband constellation, in a polar orbit about 1,200 km up — twice as high as Starlink.',
  'TDRS 13':      'A Tracking and Data Relay Satellite: the geostationary link that carries the ISS and Hubble\'s data to the ground.',
  'GSAT0':        'A Galileo navigation satellite, Europe\'s counterpart to GPS. Most of the constellation flies in a 14-hour orbit 23,000 km up.',
  'GSAT0201 (GALILEO 5)': 'One of the two Galileo satellites left in a lopsided orbit by a launch fault in 2014: about 17,000 to 26,000 km up, circling every 13 hours.',
  'GSAT0202 (GALILEO 6)': 'One of the two Galileo satellites left in a lopsided orbit by a launch fault in 2014: about 17,000 to 26,000 km up, circling every 13 hours.',
  'GSAT-':        'A communications satellite built by India\'s space agency, ISRO, for a geostationary orbit about 36,000 km above the equator.'
};

/* ---------------- Trip planner vehicles ----------------
   Cruise speeds, km/s. Constant-speed travel times are the honest "how far
   is it" figure; a real mission coasts on a transfer orbit instead. */
const VEHICLES = [
  { name:'Light',                                  kmps:299792.458, note:'the universal speed limit' },
  { name:'Parker Solar Probe at perihelion',       kmps:191,        note:'fastest human-made object, 2024' },
  { name:'Voyager 1',                              kmps:17.0,       note:'cruising since 1977' },
  { name:'International Space Station',            kmps:7.66,       note:'orbital speed' },
  { name:'Concorde',                               kmps:0.606,      note:'Mach 2' },
  { name:'Airliner',                               kmps:0.25,       note:'900 km/h' },
  { name:'Car on a motorway',                      kmps:0.0278,     note:'100 km/h' }
];

/* ---------------- Our galaxy, as a whole ----------------
   Seen from inside as the band across the night sky; from outside as a
   barred spiral. The outside view is a model built from survey measurements
   — nobody has photographed the Milky Way from outside. */
const MILKY_WAY = {
  id:'milkyway', name:'Milky Way', type:'Barred spiral galaxy', color:'#d9d2f0',
  aliases:['our galaxy', 'home galaxy', 'the galaxy'],
  desc:'Our home galaxy: a barred spiral about 100,000 light years across holding a few hundred billion stars. The Sun sits in the Local Arm, 27,000 light years from the centre, and takes about 215 million years to go round once. From inside it is the band of light across the night sky; zoom out and the whole disc comes into view. That outside view is an impression built from what surveys have measured — no photograph of the Milky Way from outside can exist.',
  stats:{ 'Type':'Barred spiral, SBbc', 'Diameter':'≈100,000 light years', 'Stars':'100–400 billion', 'Mass':'≈1–1.5 trillion Suns',
          'Sun\'s distance from centre':'27,000 light years', 'Sun\'s orbit':'≈215 million years (estimates: 200–230)', 'Thickness of the disc':'≈1,000 light years',
          'Age':'≈13.6 billion years', 'Central black hole':'Sagittarius A*, 4.3 million Suns', 'Companions':'LMC, SMC and ~60 dwarf galaxies',
          'Future':'Close pass by Andromeda in ≈5 billion years; a merger is likely (studies give 50–90%)' },
  links:['sgrA', 'sun', 'lmc', 'smc', 'omegacen', 'm31']
};

/* ---------------- Cosmic address ----------------
   The nested structures we belong to. Arms follow Reid et al. 2019; the
   Local Group, Virgo (Local) Supercluster and Laniakea (Tully et al. 2014)
   are drawn as simple outlines at their accepted sizes. */
const STRUCTURE = {
  arms: [
    { id:'arm-scutum', name:'Scutum–Centaurus Arm', arm:0, color:'#9fb4ff',
      desc:'One of the two major arms, rising from the near end of the central bar. Its inner stretch is packed with star-forming regions, and its far, outer continuation wraps around beyond the Perseus Arm.',
      stats:{ 'Kind':'Major arm', 'Pitch angle':'≈13°', 'Nearest point to us':'≈12,000 light years, toward Scutum' } },
    { id:'arm-sagittarius', name:'Sagittarius–Carina Arm', arm:2, color:'#9fb4ff',
      desc:'The arm just inside ours. Looking toward the galactic centre on a summer night, the bright Milky Way in Sagittarius and the Carina Nebula in the south are this arm. The Lagoon, Trifid, Eagle and Omega nebulae all live in it.',
      stats:{ 'Kind':'Minor arm', 'Pitch angle':'≈12°', 'Distance from us':'≈5,000 light years inward' } },
    { id:'arm-orion', lengthLy:20000, lengthWhat:'at least: the part traced so far by radio parallaxes', name:'Orion Spur', arm:4, color:'#c3caff', aliases:['Orion Arm', 'Local Arm', 'Orion-Cygnus Arm'],
      desc:'Where we live. An arm segment at least 20,000 light years long between the Sagittarius and Perseus arms, containing the Sun, Orion\'s nebulae and most of the bright stars of our night sky. Once thought to be a minor bridge, radio surveys now show it to be a substantial arm segment.',
      stats:{ 'Kind':'Spur (arm segment)', 'Length':'at least ≈20,000 light years (traced so far)', 'Pitch angle':'≈11°', 'The Sun':'Near its inner edge, 27,000 light years from the galactic centre' } },
    { id:'arm-perseus', name:'Perseus Arm', arm:1, color:'#9fb4ff',
      desc:'The major arm just outside ours, about 6,000 light years further from the centre. The Double Cluster in Perseus, the Heart and Soul nebulae and Cassiopeia\'s rich star fields are in it.',
      stats:{ 'Kind':'Major arm', 'Pitch angle':'≈10°', 'Distance from us':'≈6,000 light years outward' } },
    { id:'arm-norma', name:'Norma–Outer Arm', arm:3, color:'#9fb4ff',
      desc:'Rises from the far end of the bar as the Norma Arm, winds around the far side of the galaxy, and reaches our side again as the faint Outer Arm beyond Perseus, some 15,000 light years further out than the Sun.',
      stats:{ 'Kind':'Minor arm', 'Pitch angle':'≈12°', 'Outer crossing':'≈41,000 light years from the centre' } },
    { id:'bar', lengthLy:29000, lengthWhat:'estimates run from 23,000 to 33,000 light years', name:'Galactic bar and bulge', arm:null, color:'#ffd9a0',
      desc:'The old, yellow heart of the galaxy: a bar of stars roughly 30,000 light years long, tilted about 30° to our line of sight, surrounded by a boxy bulge. Sagittarius A* sits at its centre.',
      stats:{ 'Bar length':'≈23,000–33,000 light years', 'Angle to our line of sight':'≈30°', 'Stars':'≈20 billion' } }
  ],
  localgroup: { id:'localgroup', name:'Local Group', color:'#96c8ff', radiusMly:5,
    desc:'The small cluster of galaxies bound to us: the Milky Way and Andromeda, the Triangulum Galaxy, and about eighty dwarfs, all within roughly ten million light years. Its centre of mass lies between the two big spirals, which are falling toward each other, will pass closely in about five billion years, and will probably merge within ten billion.',
    stats:{ 'Diameter':'≈10 million light years', 'Members':'≈80 galaxies, 3 large', 'Mass':'≈2–3 trillion Suns', 'Centre':'Between the Milky Way and Andromeda' } },
  virgosc: { id:'virgosc', name:'Virgo Supercluster', color:'#c8aaff', radiusMly:55, aliases:['Local Supercluster'],
    desc:'The flattened cloud of about a hundred galaxy groups, ours included, arranged around the Virgo Cluster 54 million light years away. Also called the Local Supercluster. We sit near its edge, and its pull slows our drift away from Virgo by about 200 km/s.',
    stats:{ 'Diameter':'≈110 million light years', 'Shape':'Flattened disc, the supergalactic plane', 'Centre':'Virgo Cluster, 54 million light years away', 'Groups':'≈100' } },
  laniakea: { id:'laniakea', name:'Laniakea Supercluster', color:'#ffbe96', radiusMly:260, aliases:['Laniakea', 'Great Attractor'],
    desc:'Our home supercluster as defined in 2014 by the flow of galaxies: everything streaming toward the Great Attractor, a dense region 250 million light years away in Centaurus and Norma. It holds about 100,000 galaxies and the Virgo Supercluster is one lobe of it. The name is Hawaiian for "immense heaven".',
    stats:{ 'Diameter':'≈520 million light years', 'Galaxies':'≈100,000', 'Mass':'≈10¹⁷ Suns', 'Centre':'The Great Attractor, ≈250 million light years away', 'Defined':'Tully et al., 2014' } },
  observable: { id:'observable', name:'Observable universe', color:'#ffe6c8', radiusMly:46100, aliases:['universe', 'cosmic microwave background', 'CMB', 'edge of the universe'],
    desc:'Everything whose light has had time to reach us since the Big Bang. The farthest light we can see is the cosmic microwave background, released about 370,000 years after the Big Bang; the matter that sent it has since been carried to about 45 billion light years away by the expansion of space. The true horizon lies a little further, at 46.1 billion light years. Beyond it there is more universe, but no signal from it can have arrived yet.',
    stats:{ 'Radius':'≈46.1 billion light years', 'Age':'13.8 billion years', 'Galaxies':'≈200 billion to 2 trillion', 'Farthest light':'Cosmic microwave background, redshift ≈1,090, from matter now ≈45 billion light years away', 'Beyond it':'Unobservable, not empty' } }
};

/* ---------------- The deep universe ----------------
   Quasars, galaxy clusters, cosmic explosions and the first galaxies.
   Objects with a redshift (z) are placed at their comoving distance from
   the app's ΛCDM calculator; nearby ones use a measured distance (dMly). */
const DEEP_UNIVERSE = [
  /* quasars */
  { id:'3c273', massSuns:2.6e+08, massNote:'the direct measurement; other estimates run up to 1.2 billion', name:'3C 273', sub:'quasar', ra:12.4852, dec:2.0525, z:0.158, jet:'side', prio:60, aliases:['3C273','PKS 1226+023'],
    desc:'The first quasar ever understood. In 1963 Maarten Schmidt realised its strange spectrum was ordinary hydrogen, redshifted so far that this "star" had to be billions of light years away — and so bright that it outshone whole galaxies. It is still the brightest quasar in our sky, visible in a good backyard telescope, with a jet 200,000 light years long.',
    stats:{ 'Black hole':'≈0.3–1.2 billion Suns', 'Discovered as a quasar':'1963', 'Jet':'≈200,000 light years' } },
  { id:'3c48', massSuns:6.3e+08, massNote:'one estimate, uncertain by a factor of about three', name:'3C 48', sub:'quasar', ra:1.6281, dec:33.1597, z:0.367, aliases:['3C48'],
    desc:'The first quasar found: a "radio star" in Triangulum identified in 1960, whose baffling spectrum was only decoded in 1963, just after 3C 273 showed the way.',
    stats:{ 'Identified':'1960', 'Redshift measured':'1963' } },
  { id:'ton618', massSuns:6.6e+10, massNote:'estimates run from 40 to 66 billion', name:'TON 618', sub:'quasar', ra:12.4736, dec:31.4772, z:2.219, prio:60, aliases:['TON618'],
    desc:'A hyperluminous quasar in Canes Venatici powered by one of the most massive black holes known — an estimated 40 to 66 billion Suns, a shadow wider than our whole solar system many times over. It shines as brightly as about 140 trillion Suns.',
    stats:{ 'Black hole':'≈40–66 billion Suns', 'Luminosity':'≈140 trillion Suns' } },
  { id:'j0313', massSuns:1.6e+09, name:'J0313−1806', sub:'quasar', ra:3.2288, dec:-18.1101, z:7.64, prio:55, aliases:['J0313-1806','J0313'],
    desc:'The most distant quasar known when it was found in 2021. Its black hole already weighed 1.6 billion Suns only 670 million years after the Big Bang — too big, too early for simple growth, which is why quasars like this matter.',
    stats:{ 'Black hole':'≈1.6 billion Suns', 'Found':'2021' } },
  { id:'j1342', massSuns:9.1e+08, massNote:'estimates run from 800 to 910 million', name:'ULAS J1342+0928', sub:'quasar', ra:13.7023, dec:9.4772, z:7.54, aliases:['J1342+0928'],
    desc:'A quasar from the era when the universe was still full of neutral hydrogen fog; its light shows that fog being burned away. Its black hole of about 800 million Suns was in place 690 million years after the Big Bang.',
    stats:{ 'Black hole':'≈0.8–0.9 billion Suns', 'Found':'2017' } },
  { id:'j0100', massSuns:1.2e+10, massNote:'estimates run from 10 to 13 billion', name:'SDSS J0100+2802', sub:'quasar', ra:1.0036, dec:28.0405, z:6.30, aliases:['J0100+2802'],
    desc:'The most luminous quasar known in the first billion years, powered by a black hole of about 12 billion Suns. It shines with the light of hundreds of trillions of Suns.',
    stats:{ 'Black hole':'≈12 billion Suns', 'Found':'2015' } },
  { id:'apm08279', massSuns:1e+10, name:'APM 08279+5255', sub:'lensed', ra:8.5282, dec:52.7547, z:3.91, aliases:['APM 08279'],
    desc:'A quasar magnified by a galaxy in front of it. In 2011 astronomers found a reservoir of water vapour around its black hole holding 140 trillion times all the water in Earth\'s oceans — the largest store of water known.',
    stats:{ 'Water':'≈140 trillion Earth oceans', 'Seen through':'A gravitational lens' } },
  { id:'twinquasar', massSuns:1e+09, massNote:'estimates run from 0.5 to 1.5 billion', name:'Twin Quasar', sub:'lensed', ra:10.0224, dec:55.8983, z:1.41, aliases:['Q0957+561','QSO 0957+561'],
    desc:'The first gravitational lens ever found, in 1979: one quasar seen twice, six arcseconds apart, because a galaxy in between bends its light along two paths. One path is 417 days longer, so the two images flicker the same way more than a year apart.',
    stats:{ 'Discovered':'1979', 'Images':'2, six arcseconds apart', 'Time delay':'≈417 days' } },
  { id:'einsteincross', massSuns:9e+08, massNote:'estimates run from 0.2 to 2.4 billion', name:'Einstein Cross', sub:'lensed', ra:22.6751, dec:3.3586, z:1.695, aliases:['Q2237+030','Q2237+0305','Huchra\'s Lens'],
    desc:'A quasar split into four images around the core of a nearby galaxy that happens to lie almost exactly in front of it — the lensing galaxy is 20 times closer. Found by John Huchra in 1985.',
    stats:{ 'Images':'4', 'Lensing galaxy':'≈400 million light years away', 'Discovered':'1985' } },
  { id:'3c279', massSuns:8e+08, massNote:'uncertain by a factor of about three', name:'3C 279', sub:'blazar', ra:12.9364, dec:-5.7894, z:0.536, jet:'us', aliases:['3C279'],
    desc:'A blazar: a quasar whose jet points almost straight at us. It was one of the first sources seen with "faster than light" motion — an illusion from a jet racing toward us near light speed — and in 2020 the Event Horizon Telescope imaged the base of its jet.',
    stats:{ 'Type':'Blazar — jet aimed at Earth', 'Superluminal motion':'Seen since 1971' } },
  { id:'oj287', massSuns:1.835e+10, massNote:'if it is a pair of black holes, as the timing of its outbursts suggests; another analysis gives only about 100 million', name:'OJ 287', sub:'blazar', ra:8.9136, dec:20.1086, z:0.306, jet:'us', aliases:['OJ287'],
    desc:'A blazar that flares roughly every twelve years, a rhythm traced on photographic plates back to 1888. The favoured explanation is a pair of supermassive black holes, the smaller one punching through the larger one\'s disc on each orbit.',
    stats:{ 'Outbursts':'≈ every 12 years', 'Records since':'1888', 'Likely':'A binary black hole' } },
  /* blazars that amateurs monitor: positions SIMBAD; redshifts and masses as cited in each note */
  { id:'bllac', massSuns:1.7e+08, massNote:'an indirect estimate from its host galaxy; another method gives about 30 million, and there is no direct measurement', name:'BL Lacertae', sub:'blazar', ra:22.0454, dec:42.2778, z:0.069, jet:'us', prio:52, aliases:['BL Lac','VRO 42.22.01','QSO B2200+420'],
    desc:'Logged as a variable star by Cuno Hoffmeister in 1929 and matched to a radio source only in 1968, it turned out to be the nucleus of a giant elliptical galaxy with a jet aimed almost straight at us, and it gave its name to the whole class of BL Lac objects. It flickers by several magnitudes, reached its brightest ever (magnitude 11.1) in August 2021, and during its 2020 outburst showed oscillations as short as 13 hours, traced to a kink in its jet.',
    stats:{ 'Type':'BL Lac object, the prototype', 'Found':'1929 as a variable star; radio identification 1968', 'Brightest':'R 11.1 (August 2021)', 'Usual brightness':'R ≈ 13–15 (as faint as R ≈ 15.2 in early 2013)', 'Black hole':'≈ 30–170 million Suns (indirect; a variability argument gives only a few million; no direct measurement)' } },
  { id:'3c66a', sizeNote:'No size can be given for 3C 66A: its spectrum shows no lines, so its distance is only bracketed and its black hole has no trustworthy mass estimate.', name:'3C 66A', sub:'blazar', ra:2.3777, dec:43.0355, z:0.34, jet:'us', aliases:['3C66A','B3 0219+428A'],
    desc:'The compact component of the double radio source 3C 66, identified in 1974 and lying only 6 arcminutes from the unrelated radio galaxy 3C 66B, so close that the first TeV detections, by MAGIC in 2007 and VERITAS in 2008, disagreed about which of the two was shining. Its spectrum shows no lines, so its distance is only bracketed (redshift firmly above 0.33 and very probably below 0.41) and its black hole has no trustworthy mass estimate.',
    stats:{ 'Type':'BL Lac object', 'Identified':'1974 (optical counterpart of the radio source 3C 66, known since 1959)', 'Redshift':'z ≈ 0.34, uncertain: firmly above 0.335, below 0.41 at 99% confidence; the often-quoted 0.444 is unreliable', 'Brightest':'R ≈ 13.4 (2004, 2007, 2010)', 'TeV gamma rays':'VERITAS, 2008' } },
  { id:'3c454', massSuns:1.5e+09, massNote:'a middle value; estimates run from 0.3 to 4 billion depending on the method', name:'3C 454.3', sub:'blazar', ra:22.8994, dec:16.1482, z:0.859, jet:'us', prio:52, aliases:['3C454.3','PKS 2251+158','Crazy Diamond'],
    desc:'A quasar in Pegasus seen almost straight down its jet, seen as it was when the universe was about half its present age. In May 2005 it reached magnitude 12, the most luminous optical state recorded for a quasar up to then, and in November 2010 its gamma-ray flare briefly outshone every other source in the gamma-ray sky, five times brighter than the Vela pulsar.',
    stats:{ 'Type':'Flat-spectrum radio quasar', 'Redshift measured':'1967 (Lynds)', 'Brightest':'R 12.0 (May 2005)', 'Gamma-ray records':'December 2009 and November 2010 (Fermi, AGILE)', 'Nickname':'the Crazy Diamond, from the AGILE team' } },
  { id:'cta102', massSuns:8.5e+08, massNote:'from a compilation, not a direct measurement; its bright jet makes line-based estimates unreliable', name:'CTA 102', sub:'blazar', ra:22.5434, dec:11.7308, z:1.037, jet:'us', prio:52, aliases:['CTA102','PKS 2230+114','4C 11.69'],
    desc:'A quasar in Pegasus catalogued at Caltech in 1960 and briefly famous in April 1965, when Soviet astronomers announced that its flickering radio signal might come from an alien civilisation, a claim that did not survive its identification as a quasar billions of light years away, though it earned the object a song by The Byrds. Normally a faint 17th-magnitude speck, in December 2016 it brightened by six magnitudes to R 10.8, the most luminous optical state ever seen in a blazar.',
    stats:{ 'Type':'Flat-spectrum radio quasar', 'Found':'1960 (Caltech list A)', 'Redshift measured':'1965 (Schmidt)', 'Brightest':'R 10.8 (28 December 2016)', 'Usual brightness':'≈ magnitude 17', 'Song':'"C.T.A.-102", The Byrds, 1967' } },
  /* more quasars and blazars (2026-10-22): positions SIMBAD/NED; redshifts, masses and facts from the papers named in the research notes */
  { id:'j0529', massSuns:8e+8, massNote:'motions of the surrounding gas resolved with VLTI GRAVITY+, published 2026; 2024 estimates from line widths and the disc spectrum gave ≈17 billion', name:'J0529−4351', sub:'quasar', ra:5.4877, dec:-43.8645, z:3.962, prio:56, aliases:['SMSS J052915.80-435152.0','J0529-4351','J0529','WISEA J052915.80-435152.0','Gaia DR3 4805630493655815040'],
    desc:'Seen on ESO sky-survey plates as early as 1980 but overlooked for decades, it was identified as a quasar by Australian astronomers and reported in 2024 as the most luminous quasar known. It gives out an estimated 140–500 trillion times the Sun\'s power, and its black hole swallows roughly one Sun\'s worth of gas a day. The black hole\'s mass is disputed: 2024 estimates from line widths and the disc\'s light gave ≈17 billion Suns, but VLTI GRAVITY+ observations of the gas around it (published 2026) gave ≈0.8 billion.',
    stats:{ 'Record':'Reported in 2024 as the most luminous quasar known (Wolf et al.)', 'Luminosity':'≈140–500 trillion Suns (2024 and 2026 estimates)', 'Swallowing':'≈370 Suns of gas a year (2024; 280–490), about one a day', 'Black hole':'≈0.8 billion Suns (2026, resolved gas motions) or ≈17 billion (2024, line widths and disc fit), disputed', 'UV disc scale':'≈4.4 light-days (delay between UV bands, 2026)' } },
  { id:'j1120', massSuns:1.5e+9, massNote:'JWST hydrogen-alpha line width, 2024; Mg II and H-beta give ≈2 billion', name:'ULAS J1120+0641', sub:'quasar', ra:11.3337, dec:6.6899, z:7.0848, prio:54, aliases:['ULAS J112001.48+064124.3','ULAS J1120+0641','J1120+0641','J1120','QSO J1120+0641'],
    desc:'The first quasar found beyond redshift 7, picked out of the UKIRT Infrared Deep Sky Survey and announced in 2011 by Mortlock et al.; it remained the most distant quasar known until 2017. Its black hole holds about 1.5–2 billion Suns, and JWST spectra show its hot dust and fast-moving gas closely resembling those of luminous quasars far closer to us. JWST also caught its host galaxy merging with a companion.',
    stats:{ 'Found':'2011, UKIDSS survey (Mortlock et al.)', 'Record':'First quasar beyond redshift 7; most distant known until 2017', 'Black hole':'≈1.5 billion Suns (JWST, 2024); ≈2 billion from earlier Mg II', 'Luminosity':'≈63 trillion Suns', 'Host':'Merging with a companion galaxy (JWST, 2025)' } },
  { id:'3c9', massSuns:7.4e+9, massNote:'Mg II line width, uncertain by a factor of ≈2.5; calibrations range 4–11 billion', name:'3C 9', sub:'quasar', ra:0.3403, dec:15.6819, z:2.0198, aliases:['3C 9','3C9','3CR 9','4C 15.02','PKS 0017+15','QSO B0017+154','SDSS J002025.22+154054.7'],
    desc:'A radio-loud quasar from the Third Cambridge (3C) catalogue of radio sources. In 1965 Maarten Schmidt measured its redshift as 2.012, making it the first object known beyond redshift 2, with the first detection of hydrogen\'s Lyman-alpha line in a quasar spectrum. Chandra later found X-rays running along its radio jets on both sides, and its host is a ring-shaped galaxy caught merging with a neighbour.',
    stats:{ 'Record':'First object found beyond redshift 2 (Schmidt 1965)', 'Black hole':'≈7 billion Suns (Mg II line width; uncertain ×2.5)', 'Jets':'X-rays along both radio jets (Chandra, 2003)', 'Host':'Ring-shaped galaxy merging; nuclei ≈29,000 light years apart (projected)', 'Gas halo':'Glowing hydrogen ≈330,000 light years across' } },
  { id:'pds456', massSuns:1.7e+8, massNote:'broad-line-region motions resolved with VLTI GRAVITY, 2024; published estimates span ≈60 million–1.7 billion', name:'PDS 456', sub:'quasar', ra:17.4722, dec:-14.2655, z:0.185, prio:52, aliases:['PDS 456','PDS456','QSO B1725-142','IRAS 17254-1413','RX J1728.3-1416','QSO J1728-1415'],
    desc:'Found in 1997 by a Brazilian survey for young stars, it is described as the most luminous quasar within redshift 0.3, perhaps missed before because it lies near our Galaxy\'s bulge on the sky. Its black hole drives a wind of highly ionised gas at 20–30% of light speed that covers most of the sky as seen from the centre. In 2025 XRISM split this wind into five streams, probably made of up to a million clumps.',
    stats:{ 'Found':'1997, Pico dos Dias Survey, Brazil (Torres et al.)', 'Record':'Described as the most luminous quasar within redshift 0.3 (Torres et al. 1997)', 'Wind speed':'20–30% of light speed, in five streams (XRISM, 2025)', 'Wind mass':'≈60–300 Suns of gas a year', 'Black hole':'≈60 million–1.7 billion Suns (methods disagree)' } },
  { id:'mrk231', massSuns:2.3e+8, massNote:'Paschen-alpha line width, Leighly et al. 2014; published estimates differ more than tenfold', name:'Markarian 231', sub:'quasar', ra:12.9373, dec:56.8737, z:0.0422, prio:53, aliases:['Mrk 231','Markarian 231','Mrk231','UGC 8058','IRAS 12540+5708','VII Zw 490','PGC 44117','QSO B1254+571'],
    desc:'Often described as the nearest known quasar, this galaxy in Ursa Major lies about 1° from Alioth in the handle of the Big Dipper and is the late stage of a merger of two galaxies. Its black hole drives outflows from the nucleus to galaxy scales: a tentatively detected X-ray wind at ≈20,000 km/s near the centre and a flow of molecular gas carrying ≈500–1,000 Suns\' worth a year. A 2015 claim that it hides two black holes orbiting every 1.2 years remains unconfirmed and is disputed.',
    stats:{ 'Black hole':'≈17–230 million Suns (methods disagree)', 'X-ray wind':'≈20,000 km/s (≈7% of light speed; tentative, 3.5σ)', 'Gas outflow':'≈500–1,000 Suns a year, at up to ≈1,000 km/s (CO maps, 2015)', 'Binary claim':'Two black holes 590 AU apart, 1.2-year orbit (Yan et al. 2015), disputed' } },
  { id:'uhz1', webb:true, sizeNote:'No size can be given for UHZ1\'s black hole: its proposed mass of 10–100 million Suns was inferred only from a faint X-ray signal by assuming it grows at the Eddington limit, and a 2026 reanalysis with more Chandra data found that signal is not significant.', name:'UHZ1', sub:'early', ra:0.2378, dec:-30.3779, z:10.054, prio:52, aliases:['UHZ1','UHZ-1','UNCOVER-26185','UNCOVER DR3 38201'],
    desc:'A small, faint galaxy magnified about four times by the foreground galaxy cluster Abell 2744. In 2023 Chandra and JWST teams reported a heavily hidden black hole inside it, the most distant then seen in X-rays, and argued it grew from a \'heavy seed\' of 10,000–100,000 Suns. JWST spectra show starlight with no sign of a quasar, and a 2026 reanalysis with more Chandra data and JWST mid-infrared images found no convincing evidence for the black hole, so whether it exists is disputed.',
    stats:{ 'Class':'Galaxy with a claimed hidden black hole, not a classic quasar', 'Claimed black hole':'≈10–100 million Suns (2023, assuming Eddington-limited growth)', 'Status':'Disputed: a 2026 reanalysis finds only a 2–3σ X-ray hint (originally ≈4σ)', 'Lensing':'≈4× (lens models: 3.7–4.1), by Abell 2744', 'Stars':'≈140–170 million Suns' } },
  { id:'h1821', massSuns:3.9e+9, massNote:'Hβ line estimate adopted in 2024; other methods give 1–6 billion, and a 30-billion figure is a model-based suggestion, not a measurement', name:'H1821+643', sub:'quasar', ra:18.3659, dec:64.3434, z:0.297, aliases:['H 1821+643','H1821+643','E1821+643','PG 1821+643','QSO B1821+643','7C 1821+6419','1ES 1821+64.3','IRAS 18216+6418'],
    desc:'A very luminous quasar in the central galaxy of a massive galaxy cluster, the nearest known quasar hosted by a cluster. Chandra shows the hot cluster gas around it cooling at up to about 3,000 Suns a year, and X-ray spectra suggest its black hole spins at a moderate rate. Though classed as radio-quiet, it powers a radio structure nearly a million light years across.',
    stats:{ 'Home':'central galaxy of a cool-core cluster', 'Black hole spin':'≈0.62 (90% range 0.25–0.84), moderate', 'Gas cooling around it':'up to ≈3,000 Suns a year', 'Radio structure':'≈980,000 light years (300 kpc) across', 'X-ray rank':'most X-ray-luminous non-beamed AGN in the Swift/BAT survey' } },
  { id:'3c186', massSuns:3e+9, massNote:'host-galaxy light and broad-line widths give 2.4–6 billion', name:'3C 186', sub:'quasar', prio:53, ra:7.7382, dec:37.8881, z:1.068, aliases:['3C 186','3C186','3CR 186','4C 38.21','QSO B0740+380','FBQS J0744+3753','SDSS J074417.47+375317.2'],
    desc:'A powerful radio-loud quasar that Hubble images show about 35,000 light years (11 kpc, in projection) from the centre of its host galaxy, with its broad emission lines shifted in velocity relative to the galaxy. The leading explanation is a gravitational-wave kick after two supermassive black holes merged: a 2025 preprint, revised in 2026 but not yet published in a journal, reports conclusive evidence, while relativistic modelling of the kick finds the required configuration rare. Its host galaxy sits at the centre of a cool-core galaxy cluster.',
    stats:{ 'Offset from galaxy centre':'≈11 kpc projected (≈35,000 light years; the true distance is larger)', 'Speed along our sightline':'≈1,300 km/s (2025 preprint; 2017 estimate ≈2,100)', 'Proposed cause':'gravitational-wave recoil after a black-hole merger', 'Status':'strong recoil candidate; 2025 confirmation claim revised after referee review but not yet published in a journal' } },
  { id:'pg1302', massSuns:3e+8, massNote:'broad-line estimates span 0.2–2.5 billion; if a binary, this is the total', name:'PG 1302−102', sub:'quasar', ra:13.0925, dec:-10.5554, z:0.2784, aliases:['PG 1302-102','PG1302-102','PKS 1302-102','QSO B1302-102','QSO J1305-1033','HE 1302-1017'],
    desc:'A bright quasar whose brightness rose and fell smoothly about every 5.2 years in records going back to 1993, which led Graham et al. (2015) to propose two supermassive black holes orbiting about 0.01 parsec apart. Longer light curves have weakened the case for a strict period, and spectroscopic and reverberation studies have found no clear sign of a second black hole, so it remains an unconfirmed candidate.',
    stats:{ 'Period':'≈1,884 ± 88 days (≈5.2 yr) as seen from Earth in the 2015 fit; adding later data gives ≈2,000 days', 'Brightness variation':'±0.14 mag about the mean (≈0.28 mag peak to trough)', 'Separation if binary':'≈0.01 parsec', 'Periodicity found':'2015, in a search of 247,000 quasars', 'Status':'unconfirmed binary candidate' } },
  { id:'cloverleaf', massSuns:2e+9, massNote:'Hα line width with lensing-corrected luminosity; Hβ gives 1.3–2.5 billion; C IV values are lower limits because absorption cuts the line', name:'Cloverleaf Quasar', sub:'lensed', prio:54, ra:14.2628, dec:11.4954, z:2.558, aliases:['Cloverleaf','Cloverleaf Quasar','H1413+117','H 1413+117','QSO B1413+117','QSO J1415+1129','SDSS J141546.24+112943.4'],
    desc:'A quasar with broad absorption lines that a foreground galaxy splits into four images about 1 arcsecond apart, a pattern that earned it its name when the lens was recognised in 1988. The magnification has let astronomers detect dense molecular gas in its host galaxy, including one of the first two detections of HCO+ emission at high redshift (2006). The redshift of the lensing galaxy itself has never been measured directly.',
    stats:{ 'Images':'4, 0.76–1.35″ apart', 'Lensed by':'a galaxy of unmeasured redshift (estimates ≈0.9–2.0)', 'Time delays':'B and C lead A by ≈17 and ≈19–20 days; D trails A by ≈23–29 days (2010 and 2017 measurements differ)', 'Found':'quasar 1984; lens recognised 1988' } },
  { id:'rxj1131', massSuns:8e+7, massNote:'Hβ line width; Mg II gives about 200 million', name:'RX J1131−1231', sub:'lensed', ra:11.5310, dec:-12.5330, z:0.658, aliases:['RX J1131-1231','RXJ1131-1231','RXJ1131','RXS J1131-1231','1RXS J113151.6-123158','1RXS J113155.4-123155','QSO J1131-1231'],
    desc:'A quasar lensed by a foreground elliptical galaxy into four images and a bright Einstein ring formed by its host galaxy. In 2014, X-ray spectra from Chandra and XMM-Newton were used to measure the spin of its black hole, and the roughly 91-day delay between its images has been used to measure the expansion rate of the universe.',
    stats:{ 'Images':'4 plus an Einstein ring, ≈3.2″ across', 'Lensed by':'elliptical galaxy (z = 0.295)', 'Black hole spin':'≈0.87 (+0.08/−0.15, 3σ)', 'Time delay':'image D trails the others by ≈91 days', 'Found':'2002, ESO La Silla' } },
  { id:'j1004', massSuns:3e+8, massNote:'Mg II line widths give 270–420 million; a microlensing-based C IV estimate gives as little as 17 million', name:'SDSS J1004+4112', sub:'lensed', prio:52, ra:10.0764, dec:41.2119, z:1.734, aliases:['SDSS J1004+4112','SDSS 1004+4112','SDSS J100434.91+411242.8','QSO J1004+4112','J1004+4112'],
    desc:'The first quasar found to be multiply imaged by an entire galaxy cluster: four bright images up to 14.6 arcseconds apart, plus a faint fifth image beside the core of the brightest cluster galaxy. Image D trails image C by about 6.7 years, which a 2022 study reported as the longest time delay ever measured for a gravitational lens.',
    stats:{ 'Images':'5 (4 bright + 1 faint central), up to 14.62″ apart', 'Lensed by':'galaxy cluster (z = 0.68)', 'Longest delay':'D trails C by ≈2,458 days (≈6.7 yr)', 'Found':'2003 in SDSS data; fifth image 2005 with Hubble' } },
  { id:'parachute', massSuns:2.2e+09, massNote:'from its Hβ and Hα line widths with the lensing magnification removed; good to about a factor of 2 to 4', name:'Andromeda\'s Parachute', sub:'lensed', ra:1.7862, dec:46.5113, z:2.357, prio:52, aliases:['PS J0147+4630','PSJ0147+4630','J0147+4630','J014710+463040','PSOJ0147','J014709+463037','Andromeda Parachute'],
    desc:'One distant quasar seen four times: a galaxy in front of it bends its light into an arc of three bright images and a fainter fourth about 3 arcseconds away, which the astronomers who named it likened to a space capsule hanging under its parachute. Found by chance in Pan-STARRS survey images and reported in 2017, it flickers, and each change shows up in the faint image about 170–177 days after the bright three. Its monitoring team says that, as far as they know, it is the brightest source in visible light beyond redshift 1.4, apart from brief flashes such as gamma-ray bursts.',
    stats:{ 'Images':'4: an arc of 3 bright + 1 faint', 'Lensed by':'early-type galaxy at z = 0.678', 'Image separation':'1.24″ to 3.26″ (from positions in Gaia\'s third data release)', 'Time delay':'image D trails A, B and C by 170.5 ± 7.0, 170.4 ± 6.0 and 177.0 ± 6.5 days', 'Found':'reported 2017, in Pan-STARRS1 images' } },
  { id:'mrk421', massSuns:1.9e+08, massNote:'from the speeds of stars in its host galaxy; a second such measurement gives 0.33 billion', name:'Markarian 421', sub:'blazar', ra:11.0743, dec:38.2088, z:0.030, jet:'us', prio:56, aliases:['Mrk 421','Mrk421','Markarian 421','Markarian421','Mkn 421','UGC 6132','B2 1101+38','QSO B1101+384'],
    desc:'A giant elliptical galaxy in Ursa Major whose jet points almost straight at us. In 1992 the Whipple telescope in Arizona detected TeV gamma rays from it, the first source beyond our own galaxy seen at those energies. In February 2010 it flared to about 27 times the Crab Nebula above 1 TeV, its brightest TeV state on record.',
    stats:{ 'Type':'BL Lac object', 'TeV gamma rays':'First from beyond our galaxy (Whipple, 1992)', 'Biggest flare':'≈27× the Crab Nebula above 1 TeV (Feb 2010)', 'Optical':'V 12.0–13.9; record B ≈ 11.6 (Jan 1934, old photographic plates, ±0.5 mag)' } },
  { id:'mrk501', massSuns:1.6e+09, massNote:'from the speeds of stars in its host galaxy; a second such measurement gives 0.9 billion, the host\'s brightness suggests 0.6 billion, and older estimates from its flickering were far lower', name:'Markarian 501', sub:'blazar', ra:16.8978, dec:39.7602, z:0.034, jet:'us', prio:54, aliases:['Mrk 501','Mrk501','Markarian 501','Markarian501','Mkn 501','UGC 10599','4C 39.49','B2 1652+39A','QSO B1652+398'],
    desc:'An elliptical galaxy in Hercules with a jet aimed at us. The Whipple telescope found TeV gamma rays from it in 1995, making it the first gamma-ray source discovered from the ground rather than by a satellite. In 1997 it became the brightest TeV source in the sky, outshining the Crab Nebula by up to ten times.',
    stats:{ 'Type':'BL Lac object', 'TeV gamma rays':'Found by Whipple in 1995, the second galaxy after Mrk 421', '1997 outburst':'Up to ≈10× the Crab Nebula', 'Fastest change':'Doubled in ≈2 minutes (MAGIC, 2005)', 'Optical':'V 13.2–14.0' } },
  { id:'pks2155', massSuns:1e+09, massNote:'inferred from how bright its host galaxy is (1–2 billion), a brightness that is itself disputed; a possible X-ray flicker period gives only 0.03–0.2 billion', name:'PKS 2155−304', sub:'blazar', ra:21.9811, dec:-30.2256, z:0.116, jet:'us', prio:53, aliases:['PKS 2155-304','PKS2155-304','PKS 2155-30','H 2155-304','QSO B2155-304','PKS J2158-3013','HESS J2158-302'],
    desc:'One of the prototype X-ray-bright BL Lac objects, in Piscis Austrinus. On 28 July 2006 the H.E.S.S. telescopes in Namibia saw its very-high-energy gamma rays average about 7 times the Crab Nebula, with bursts that doubled in about four minutes.',
    stats:{ 'Type':'BL Lac object', 'TeV gamma rays':'First seen 1996–97 (Durham Mark 6 telescope)', 'July 2006 flare':'≈7× the Crab on average, 1-minute peaks ≈15×', 'Fastest change':'Doubled in ≈3.7 ± 1 minutes (224 ± 60 s)', 'Optical':'V 12.1–14.3' } },
  { id:'txs0506', sizeNote:'No size can be given for TXS 0506+056: its host galaxy has not been measured, and the usual quoted mass (about 300 million Suns) simply assumes a typical host.', name:'TXS 0506+056', sub:'blazar', ra:5.1572, dec:5.6931, z:0.3365, jet:'us', prio:57, aliases:['TXS 0506+056','TXS0506+056','PMN J0509+0541','QSO B0506+056','4FGL J0509.4+0542','IceCube-170922A'],
    desc:'A blazar in Orion. On 22 September 2017 the IceCube detector at the South Pole caught a neutrino of most likely about 290 TeV from its direction while it was flaring in gamma rays, and the IceCube archive then showed an earlier neutrino excess in 2014–15. Together these gave the first evidence that a known blazar produces high-energy neutrinos.',
    stats:{ 'Type':'BL Lac object, possibly a disguised quasar', 'Neutrino':'IceCube-170922A, 22 Sep 2017: most likely ≈290 TeV (90% range 183 TeV–4.3 PeV)', 'Earlier neutrinos':'13 ± 5 extra events, Sep 2014–Mar 2015', 'TeV gamma rays':'First seen by MAGIC, Sep–Oct 2017', 'Optical':'V 14.1–16.1' } },
  { id:'s50716', sizeNote:'No size can be given for S5 0716+714: its spectrum has no lines to weigh the black hole by, and published estimates span from about 1.5 million to 44 billion Suns.', name:'S5 0716+714', sub:'blazar', ra:7.3648, dec:71.3434, z:0.23, jet:'us', aliases:['S5 0716+714','S50716+714','S5 0716+71','8C 0716+714','QSO B0716+714','PKS 0716+714','0716+714'],
    desc:'A BL Lac object in the far-northern constellation Camelopardalis, studied for its rapid flickering: on most nights its brightness changes within hours. In January 2015 it reached R = 11.6, the brightest ever recorded for it, and the MAGIC telescopes caught very-high-energy gamma rays during that outburst.',
    stats:{ 'Type':'BL Lac object', 'Redshift':'z ≈ 0.23, uncertain: no lines in its spectrum; UV absorbers bracket 0.23–0.32; it very likely sits in a galaxy group at 0.230, though host-galaxy and gamma-ray methods give ≈0.31', 'Variability':'Changes within hours on most nights', 'Brightest':'R = 11.6 on 18 Jan 2015', 'TeV gamma rays':'Found by MAGIC in 2008' } },
  { id:'3c345', massSuns:6.2e+08, massNote:'from the speed of gas orbiting it (its magnesium line); other published estimates range from about a million to over a billion Suns', name:'3C 345', sub:'blazar', ra:16.7163, dec:39.8103, z:0.593, jet:'us', aliases:['3C 345','3C345','3CR 345','4C 39.48','QSO B1641+399','B2 1641+39','NRAO 513','PKS 1641+399'],
    desc:'A quasar in Hercules with a jet pointed close to our line of sight. Radio telescopes linked across continents have tracked blobs in its jet since the 1970s; they appear to move at up to roughly 20–24 times the speed of light, depending on the survey, an illusion caused by motion at nearly light speed toward us.',
    stats:{ 'Type':'Flat-spectrum radio quasar', 'Jet speed':'Up to ≈19× light speed (MOJAVE, 15 GHz) and ≈24× (43 GHz, Jorstad et al. 2005)', 'Superluminal motion':'Reported from radio VLBI in 1976', 'Gamma rays':'Two flares in 2009, matched in visible light and X-rays', 'Optical':'V 14.7–18.6' } },
  { id:'pks1510', massSuns:2.1e+08, massNote:'from the speed of gas orbiting it (its hydrogen-beta line); other estimates run from 0.06 to 0.54 billion', name:'PKS 1510−089', sub:'blazar', ra:15.2140, dec:-9.1000, z:0.360, jet:'us', aliases:['PKS 1510-089','PKS1510-089','PKS 1510-08','QSO B1510-089','PKS J1512-0905','4FGL J1512.8-0906'],
    desc:'A quasar in Libra whose jet points close to our line of sight. The H.E.S.S. telescopes detected very-high-energy gamma rays from it in 2009. In July 2021 its GeV gamma rays fell about tenfold and its visible light fivefold, staying low through 2022 while its TeV gamma rays and X-rays held steady, as if the main glowing region of the jet had vanished.',
    stats:{ 'Type':'Flat-spectrum radio quasar', 'TeV gamma rays':'Detected by H.E.S.S. (Mar–Apr 2009)', 'Jet speed':'≈28× light speed in MOJAVE 15 GHz images, up to ≈46× in sharper 43 GHz images (Jorstad et al. 2005)', 'Fastest change':'GeV gamma rays estimated to double in under an hour (late 2011)', '2021 fade':'GeV gamma rays fell ≈10×, visible light ≈5×; TeV gamma rays and X-rays did not drop' } },
  { id:'j0410', massSuns:6.9e+08, massNote:'from the speed of gas orbiting it (its magnesium line); uncertain by a factor of 2–3', name:'J0410−0139', sub:'blazar', ra:4.1692, dec:-1.6555, z:6.9964, jet:'us', prio:55, aliases:['J0410-0139','VLASS J041009.05-013919.88','VLASS J0410-0139','J041009.05-013919.88','VLASS1QLCIR J041009.06-013919.6'],
    desc:'A quasar in Eridanus whose jet points at us: the most distant blazar known, announced in December 2024. Its black hole appears to be feeding at about the Eddington limit (an estimated 1.2 times it), and finding one aligned jet this early implies many similar jetted quasars at that time pointing elsewhere, perhaps hundreds.',
    stats:{ 'Type':'Quasar-type blazar (broad lines, not a BL Lac)', 'Found':'Survey search; confirmed by a VLT spectrum, 7 Nov 2020', 'Previous record':'z = 6.1 (PSO J0309+27, 2020)', 'Feeding rate':'≈1.2× the Eddington limit (rough; rests on an uncertain mass)', 'Host galaxy':'Forms ≈58 ± 9 Suns of new stars a year (from its [C II] line)' } },
  /* clusters */
  { id:'virgocluster', name:'Virgo Cluster', sub:'cluster', ra:12.45, dec:12.72, dMly:54, rMly:3.2, rWhat:'out to the radius where it is 200 times denser than the universe at large, from its X-ray gas', members:120, within:'virgosc', aliases:['Virgo'],
    desc:'The nearest big cluster of galaxies and the heart of our Virgo Supercluster: 1,300 to 2,000 galaxies, with the giant elliptical M87 near its centre. Its gravity slows the whole Local Group\'s drift away from it.',
    stats:{ 'Galaxies':'1,300–2,000', 'Centre':'Near M87' } },
  { id:'fornaxcluster', name:'Fornax Cluster', sub:'cluster', ra:3.6414, dec:-35.45, dMly:62, rMly:2.3, rWhat:'out to its virial radius, from the motions of its galaxies', members:55, aliases:['Fornax'],
    desc:'A compact cluster of about sixty large galaxies in the southern sky, the second-richest within a hundred million light years.',
    stats:{ 'Galaxies':'≈60 large' } },
  { id:'comacluster', name:'Coma Cluster', sub:'cluster', ra:12.9969, dec:27.9806, dMly:321, rMly:6.5, rWhat:'out to the radius where it is 200 times denser than the universe at large; a lensing study gives half as much again', members:140, within:'cfa2wall', aliases:['Abell 1656','Coma'],
    desc:'More than a thousand galaxies in Coma Berenices. In 1933 Fritz Zwicky found they moved far too fast to be held together by the matter he could see, and named the missing ingredient dunkle Materie — dark matter.',
    stats:{ 'Galaxies':'> 1,000', 'Famous for':'The first evidence of dark matter, 1933' } },
  { id:'perseuscluster', name:'Perseus Cluster', sub:'cluster', ra:3.3, dec:41.5, dMly:240, rMly:5.8, rWhat:'out to the radius where it is 200 times denser than the universe at large, from its X-ray gas', members:110, within:'perseuspisces', aliases:['Abell 426'],
    desc:'The brightest cluster in X-rays, filled with gas at tens of millions of degrees. In 2003 Chandra found pressure waves rippling out from the black hole at its centre — a sound, a B-flat 57 octaves below middle C.',
    stats:{ 'Seen in':'X-rays, brightest of all clusters', 'Its sound':'B-flat, 57 octaves below middle C' } },
  { id:'normacluster', name:'Norma Cluster', sub:'cluster', ra:16.2591, dec:-60.9083, dMly:220, rMly:6.5, rWhat:'its Abell radius, a standard survey circle rather than a measured edge', members:90, within:'laniakea', aliases:['Abell 3627','Great Attractor'],
    desc:'A massive cluster near the centre of the Great Attractor, the point our whole region of the universe is falling toward. It sits behind the plane of the Milky Way, so dust hid it until X-ray and radio surveys looked through.',
    stats:{ 'Role':'Near the heart of Laniakea', 'Hidden by':'The Milky Way\'s dust' } },
  { id:'bulletcluster', name:'Bullet Cluster', sub:'cluster', ra:6.9772, dec:-55.95, z:0.296, rMly:7.3, rWhat:'the main cluster, out to the radius where it is 200 times denser than the universe at large, from gravitational lensing', members:80, bullet:true, aliases:['1E 0657-558','1E 0657-56'],
    desc:'Two clusters that smashed through each other. Their hot gas (seen in X-rays) collided and slowed, but most of their mass (mapped by gravitational lensing) sailed straight through — the clearest direct evidence that dark matter is real stuff, separate from ordinary matter.',
    stats:{ 'Evidence published':'2006', 'Pink':'Hot gas, seen in X-rays', 'Blue':'Mass, mapped by lensing' } },
  { id:'elgordo', name:'El Gordo', sub:'cluster', ra:1.0479, dec:-49.2494, z:0.870, rMly:6.4, rWhat:'out to the radius where it is 200 times denser than the universe at large, from gravitational lensing', members:100, aliases:['ACT-CL J0102-4915'],
    desc:'"The Fat One": the most massive galaxy cluster known in the distant universe, about two to three thousand trillion Suns, itself the product of two clusters colliding. Found in 2012 by the shadow it casts on the cosmic microwave background.',
    stats:{ 'Mass':'≈2–3 × 10¹⁵ Suns', 'Found':'2012' } },
  { id:'xlssc122', name:'XLSSC 122', sub:'cluster', ra:2.2956, dec:-3.7587, z:1.98, members:37, rMly:1.44, rWhat:'out to the radius where it is 200 times denser than the universe at large, scaled up from its X-ray gas; the higher Webb lensing mass would make it somewhat wider', aliases:['XLSSC 122','XLSSC122','XLSSU J021744.1-034536','3XLSS J021744.0-034531','ACT-CL J0217.7-0345'],
    desc:'A massive cluster of galaxies first picked up as a faint X-ray glow by XMM-Newton; its X-ray spectrum confirmed its distance in 2018, and in 2020 Hubble spectra placed 37 of its galaxies at that distance. Webb images taken in 2024 revealed giant arcs, background galaxies stretched by its gravity, making it the most distant cluster known to act as a strong gravitational lens. The lensing shows an unusually concentrated core, which the team suggests may mean big structures formed faster than most standard models predict; it is a single cluster, though, and alignment along our line of sight has not been ruled out.',
    stats:{ 'Found':'2013 (XMM-Newton X-ray survey)', 'Confirmed':'2018 (XMM-Newton X-ray spectrum); 2020 (Hubble spectra of 37 member galaxies)', 'Mass':'≈ 1.6 × 10¹⁴ Suns, about 160 trillion, give or take a quarter (Webb weak lensing)', 'Core':'Concentration 6.3 ± 0.5 from strong lensing; most standard models predict 2.2–4.7, one about 6', 'State':'Probably still merging' } },
  /* explosions and signals */
  { id:'gw170817', sizeNote:'GW170817 was an event, not an object, so it has no size. The two neutron stars that collided were each about 24 km across, measured from the gravitational waves.', name:'GW170817', sub:'gw', ra:13.1634, dec:-23.3815, dMly:130, aliases:['NGC 4993','kilonova'],
    desc:'Two neutron stars merging in the galaxy NGC 4993, caught on 17 August 2017 in gravitational waves and then light: a gamma-ray burst 1.7 seconds later, then a glowing kilonova that forged gold and platinum. The first event seen by both kinds of astronomy.',
    stats:{ 'Date':'17 August 2017', 'Host galaxy':'NGC 4993', 'Made':'Gold, platinum and other heavy elements' } },
/* GW150914: current GWOSC catalogue values are the GWTC-2.1 reanalysis (GWOSC GWTC-2.1-confident GW150914-v4, data release doi:10.7935/qf3a-3z67): m1 34.6 +4.4/−2.6, m2 30.0 +2.9/−4.6, Mf 61.5 +3.4/−2.9, dL 470 +140/−160 Mpc, z 0.10 ± 0.03. (GWTC-1, PRX 9, 031040: 35.6 + 30.6 → 63.1, z 0.09, 182 deg²; discovery PRL 116, 061102: 36 + 29 → 62, 3.0 Suns radiated.) Radiated ≈ 64.5 − 61.5 = 3.0 Suns (computed). 90% sky area 251.8 deg² (GWTC-2.1 skymap_stats, Zenodo 6513631). RA/Dec = highest-probability pixel of the GWTC-2.1 Mixed sky map (computed here; 90% region RA 3.3–10.3 h, Dec −75° to −52°). */
  { id:'gw150914', name:'GW150914', sub:'gw', ra:8.83, dec:-69.24, z:0.10, aliases:['first gravitational waves','first black hole merger'], massSuns:61.5,
    desc:'The first gravitational waves ever detected, picked up by both LIGO detectors on 14 September 2015: two black holes of about 35 and 30 Suns spiralling together and merging into one of about 61. In a fraction of a second about three Suns\' worth of mass was turned into gravitational-wave energy. With only two detectors, its position is known only to a patch of sky of about 250 square degrees, far in the southern sky towards the Magellanic Clouds; the point shown is just the most likely spot in that patch.',
    stats:{ 'Date':'14 September 2015', 'Merged':'≈35 + 30 Suns', 'Final black hole':'≈61.5 Suns (58.6–64.9)',
            'Redshift range':'0.07–0.13', 'Sky position':'Only to a patch ≈250 sq. degrees' } },
  /* GW190521 (03:02:29 UTC; not GW190521_074359): GWTC-2.1 (Abbott et al. 2024, PRD 109, 022001, Table; GWOSC GWTC-2.1-confident v4): m1 98.4 +33.6/−21.7, m2 57.2 +27.1/−30.1, Mf 147.4 +40.0/−16.0, dL 3.31 +2.79/−1.80 Gpc, z 0.56 +0.36/−0.27, ΔΩ 1000 deg². Discovery (PRL 125, 101102): 85 + 66 → 142, z 0.82. RA/Dec = highest-probability pixel of the GWTC-2.1 IMRPhenomXPHM sky map (computed here; 1,020 deg² at 90%, matching the release stats). The ZTF flare AGN (Graham et al. 2020) is NOT used, to avoid implying a host. */
  { id:'gw190521', name:'GW190521', sub:'gw', ra:12.53, dec:28.38, z:0.56, aliases:['S190521g','GW190521_030229'], massSuns:147.4,
    desc:'A merger of two unusually heavy black holes, caught on 21 May 2019, that left a single black hole of roughly 150 Suns: the first clear birth of an intermediate-mass black hole. At least one of the pair is heavier than collapsing stars are thought able to make directly, so it may itself be the product of an earlier merger. Its position is known only to a patch of sky of about 1,000 square degrees; the point shown is just the most likely spot in it.',
    stats:{ 'Date':'21 May 2019', 'Merged':'≈98 + 57 Suns (first reported as 85 + 66)', 'Final black hole':'≈147 Suns (131–187)',
            'Redshift range':'0.29–0.92', 'Sky position':'Only to a patch ≈1,000 sq. degrees' } },
  /* GW231123: discovery LVK 2025, ApJL 993, L25 (arXiv:2507.08219): m1 137 +23/−18, m2 101 +22/−50, χ1 0.90 +0.10/−0.19, χ2 0.80 +0.20/−0.52, z 0.40 +0.27/−0.25, SNR ~20.7, ~5 cycles, "short duration (~0.1 s)", LIGO only; GWOSC GWTC-4.1 (current) keeps Mf 222 +28/−42, z 0.40. GWTC-4.0 (ApJL 1004, L22, 2026; arXiv:2508.18082) Table 3: total 236 +29/−48, Mf 222 +27/−42, ΔΩ 1700 deg²; "the most massive source observed in O4a"; GWTC-5.0 (arXiv:2605.27225) confirms nothing heavier in O4b. RA/Dec = highest-probability pixel of the GWTC-4.0 Mixed+XO4a sky map (computed here; its 90% area 1,663 deg² matches the 1,700 in Table 3). The AGN J131824.85+253342.0 used in the draft is only a flare candidate (arXiv:2511.05144) and is NOT used. */
  { id:'gw231123', name:'GW231123', sub:'gw', ra:12.77, dec:21.86, z:0.40, aliases:['S231123cg','GW231123_135430'], massSuns:222,
    desc:'The most massive black hole merger reported so far, seen on 23 November 2023: two black holes of roughly 137 and 101 Suns, both apparently spinning very fast, merged into one of about 222 Suns. Such heavy, fast-spinning black holes are hard to make from single stars, which points to earlier mergers. The signal lasted only about a tenth of a second, so the numbers depend on the waveform model, and its position is known only to a patch of sky of about 1,700 square degrees; the point shown is just the most likely spot in it.',
    stats:{ 'Date':'23 November 2023', 'Merged':'≈137 + 101 Suns', 'Final black hole':'≈222 Suns (180–250)',
            'Redshift range':'0.15–0.67', 'Sky position':'Only to a patch ≈1,700 sq. degrees' } },
  /* GW250114 (08:22:03 UTC): discovery LVK 2025, PRL 135, 111403 (arXiv:2509.08054): m1 33.6 +1.2/−0.8, m2 32.2 +0.8/−1.3, network SNR 80; GWOSC O4 discovery release: Mf 62.7, dL 403 +74/−70 Mpc, z 0.09. Current catalogue GWTC-5.0 (arXiv:2605.27225, Table; GWOSC GWTC-5.0 v2): m1 33.76 +1.28/−0.90, m2 32.26 +0.95/−1.47, Mf 62.9 +1.0/−1.1, χf 0.68, dL 0.40 +0.08/−0.07 Gpc, z 0.09 +0.02/−0.01, ΔΩ 42 deg², SNR 76.9 ("the highest network SNR ever observed"). Horizon area ≈240,000 → ≈400,000 km², 99.999% (Cornell news 10 Sep 2025, citing the PRL). RA/Dec = highest-probability pixel of the GWTC-5.0 IMRPhenomXPHM_SpinTaylor sky map (computed here; 41.8 deg² at 90%). The 90% region is a long arc from RA ≈8.5 h, Dec ≈0° to RA ≈12.4 h, Dec ≈+46°; other waveform maps peak near its other end (≈9.0 h, +13°). */
  { id:'gw250114', name:'GW250114', sub:'gw', ra:11.22, dec:42.24, z:0.09, aliases:['S250114ax','GW250114_082203'], massSuns:62.9,
    desc:'The clearest gravitational-wave signal yet, recorded on 14 January 2025: two black holes of about 34 and 32 Suns, near twins of the first ever detected, merged into one of about 63. It was so loud that LIGO could check Hawking\'s 1971 rule that the total horizon area of black holes can never shrink, and found the area grew from about 240,000 to about 400,000 square kilometres. Its position is known only to a thin arc of sky of about 42 square degrees; the point shown is just the most likely spot on it.',
    stats:{ 'Date':'14 January 2025', 'Merged':'≈34 + 32 Suns', 'Final black hole':'≈63 Suns (61.8–63.9)',
            'Redshift range':'0.08–0.11', 'Sky position':'Only to a patch ≈42 sq. degrees' } },
  { id:'grb221009a', sizeNote:'This burst was a brief flash from a narrow jet launched by a collapsing star, not an object with a width that can be measured.', name:'GRB 221009A', sub:'grb', ra:19.2176, dec:19.7733, z:0.151, aliases:['BOAT','Brightest Of All Time'],
    desc:'"The BOAT" — the brightest gamma-ray burst ever recorded, on 9 October 2022. A massive star collapsed into a black hole and fired jets aimed near Earth; bursts this bright are thought to reach us once in about ten thousand years.',
    stats:{ 'Date':'9 October 2022', 'Nickname':'Brightest Of All Time' } },
  { id:'grb090423', sizeNote:'This was a ten-second flash from a dying star 13 billion years ago. Neither the star nor its host galaxy has ever been detected, so there is no size to show.', name:'GRB 090423', sub:'grb', ra:9.9259, dec:18.1494, z:8.2, aliases:['GRB090423'],
    desc:'The death of one of the first massive stars, seen as a ten-second flash of gamma rays in April 2009. It happened about 630 million years after the Big Bang.',
    stats:{ 'Date':'23 April 2009', 'Duration':'≈10 seconds' } },
  { id:'frb121102', sizeNote:'The source of the bursts is too small to measure. The steady radio source beside it is under 2.3 light years across, and the dwarf galaxy it sits in is roughly 13,000 to 23,000 light years across.', name:'FRB 20121102A', sub:'frb', ra:5.533, dec:33.1479, z:0.193, aliases:['FRB 121102'],
    desc:'The first fast radio burst found to repeat — thousandth-of-a-second flashes of radio waves from a small galaxy three billion light years away. Repetition ruled out one-off catastrophes; the source is probably a young, highly magnetised neutron star.',
    stats:{ 'First burst':'2012', 'Repeats':'Yes, the first found to' } },
  /* galaxies revealed by Webb (2026-10-22): positions, redshifts and sizes from the discovery and follow-up papers in the research notes */
  { id:'momz14', name:'MoM-z14', sub:'early', webb:true, ra:10.0062, dec:2.2732, z:14.44, sizeLy:480, sizeWhat:'twice its half-light radius averaged over its elongated shape (about 400–580 light years); along its long axis about twice as much', prio:55, aliases:['MoM-z14','MoM z14','Mirage or Miracle','Mother of Miracles'],
    desc:'The most distant galaxy confirmed so far (as of October 2026): picked out in Webb images of the COSMOS field and confirmed by Webb\'s NIRSpec spectrograph in April 2025. It is small, almost free of dust and unusually bright for so early a time. Faint hints of extra nitrogen in its spectrum point to a chemistry like that of globular clusters and some of the Milky Way\'s oldest stars, which the team suggests could come from supermassive stars forming in dense star clusters.',
    stats:{ 'Found':'2025 (Webb)', 'Stars':'≈ 130 million Suns (80–250 million; could be less if very massive stars dominate its light)', 'Shape':'Elongated, roughly three to five times longer than wide', 'Chemistry':'Hints of high nitrogen, like globular-cluster stars', 'Name':'MoM = Mirage or Miracle, the Webb survey that confirmed it' } },
  { id:'maisie', name:'Maisie\'s Galaxy', sub:'early', webb:true, ra:14.3295, dec:52.9424, z:11.41, sizeLy:2200, sizeWhat:'twice its half-light radius of 340 pc (Finkelstein et al. 2022, measured before the redshift was confirmed)', prio:52, aliases:['Maisie\'s Galaxy','Maisies Galaxy','CEERS J141946.36+525632.8','CEERS2_5429'],
    desc:'Spotted in the first CEERS survey images in 2022 and confirmed by a Webb spectrum in March 2023, which showed a sharp break where hydrogen in intergalactic space absorbs its light, plus a faint oxygen emission line. It is a small galaxy with very little dust. Much deeper Webb spectra reported in 2026, not yet peer reviewed, suggest it is forming stars at a fairly typical rate for a galaxy of its mass at that time.',
    stats:{ 'Named':'after CEERS leader Steven Finkelstein\'s daughter Maisie; it was found on her birthday', 'Confirmed':'Webb NIRSpec spectrum, 24–25 March 2023 (Nature, 2023)', 'Stars':'≈ 3–5 × 10⁸ solar masses (estimates differ)', 'Dust':'very little (A_V ≈ 0.1 mag or less)' } },
  { id:'ghz2', name:'GHZ2', sub:'early', webb:true, ra:0.2333, dec:-30.3248, z:12.34, sizeLy:680, sizeWhat:'twice its half-light radius of 105 pc (Yang et al. 2022); Ono et al. (2023) find it about 3× smaller', prio:52, aliases:['GHZ2','GLASS-z12','GLASS-z13','GHZ2/GLASS-z12'],
    desc:'One of two unusually bright early-galaxy candidates reported in July 2022 from Webb\'s first images beside the galaxy cluster Abell 2744, and confirmed by Webb spectra published in 2024. Webb\'s MIRI instrument later detected its hydrogen-alpha and oxygen lines and ALMA detected its oxygen as well; its gas holds only about 4–10% as much oxygen, relative to hydrogen, as the Sun. It is very compact, and most of its light seems to come from a young burst of star formation, but studies in 2025–2026 found signs that a feeding black hole also contributes, and this is still debated.',
    stats:{ 'Found':'GLASS-JWST images, July 2022', 'Record':'first galaxy beyond redshift 10 with hydrogen-alpha and [O III] lines detected (MIRI; Zavala et al. 2025)', 'Stars':'≈ 0.2–1.1 billion solar masses (estimates differ)', 'Lensing':'magnified ≈ 1.3× by Abell 2744' } },
  { id:'jadesz13la', name:'JADES-GS-z13-1-LA', sub:'early', webb:true, ra:3.5376, dec:-27.8902, z:13.01, sizeNote:'No size can be given for JADES-GS-z13-1-LA: Webb does not resolve it, so only an upper limit is known, a half-light radius under ≈ 35 pc, i.e. less than ≈ 230 light years across (Witstok et al. 2025).', prio:52, aliases:['JADES-GS-z13-1-LA','JADES-GS-z13-1','GS-z13-1-LA','JADES-GS+53.06475-27.89024'],
    desc:'A tiny galaxy in the JADES Origins Field whose Webb spectrum shows strong Lyman-alpha emission from hydrogen. Lyman-alpha this strong compared with a galaxy\'s starlight had previously been seen only below redshift 9; GN-z11, at redshift 10.6, shows a weaker line. Neutral gas between galaxies should have blocked most of this light so early on, so the galaxy seems to have cleared a bubble of ionised gas around itself. Whether very hot massive stars or a feeding black hole did this is not known.',
    stats:{ 'Redshift':'z ≈ 13.0: Lyman-alpha line at 13.05; the galaxy\'s own redshift is estimated at 13.01 (2025) or 13.07 (2026 preprint)', 'Survey':'JADES Origins Field (GOODS-South)', 'Spectrum':'Webb NIRSpec, 10–12 January 2024 (Nature, March 2025); line confirmed by deeper spectra (2026 preprint)', 'Stars':'young (≈ 10–20 Myr) and metal-poor (< 2% of solar), from standard model fits', 'Cause':'unknown: very hot massive stars or an active black hole' } },
  { id:'cosmicgems', name:'Cosmic Gems arc', sub:'galaxy', webb:true, ra:6.2653, dec:-57.7723, z:9.625, sizeLy:670, sizeWhat:'twice its ≈ 103 pc half-light radius, measured on its less-magnified counter-image (Vanzella et al. 2026)', prio:52, aliases:['Cosmic Gems arc','Cosmic Gems','SPT0615-JD1','SPT0615-JD'],
    desc:'A galaxy behind the cluster SPT-CL J0615−5746, stretched by gravitational lensing into an arc about 5 arcseconds long. In 2024 Webb resolved five young, dense star clusters in it, each only about a parsec in radius, which give around 60% of its ultraviolet light and may be young globular clusters. A Webb spectrum taken in February 2025 placed it slightly nearer than first estimated and suggests its star formation had recently paused.',
    stats:{ 'Clusters':'5, each with a half-light radius of ≈ 1 pc and ≈ 10⁶ solar masses', 'Stars':'≈ 2–6 × 10⁷ solar masses in all (estimates differ)', 'Lensing':'≈ 60× median; ≈ 50–400× on single clusters (model-dependent)', 'State':'post-starburst: the most distant galaxy seen in a “mini-quenched” state when reported (Messa et al. 2026)' } },
  { id:'firefly', name:'Firefly Sparkle', sub:'galaxy', webb:true, ra:14.3962, dec:24.0697, z:8.296, sizeLy:2000, sizeWhat:'twice its 0.3 kpc half-light radius, measured after undoing the lensing (Mowla et al. 2024)', prio:52, aliases:['Firefly Sparkle','Firefly Sparkle galaxy','MACS1423-z7p64'],
    desc:'A small galaxy behind the cluster MACS J1423.8+2404, smeared by lensing into a long arc in which Webb picked out 10 star clusters. Its stellar mass is about what models suggest the young Milky Way had at the same stage, and two small companion galaxies lie nearby. It is named for its star clusters, which look like a swarm of fireflies.',
    stats:{ 'Clusters':'10, holding ≈ 49–57% of its stellar mass', 'Stars':'≈ 10⁷ solar masses', 'Companions':'two, at projected distances of ≈ 6,500 and ≈ 42,000 light years', 'Lensing':'magnified ≈ 16–26× by MACS J1423.8+2404' } },
  { id:'jadesz7qu', name:'JADES-GS-z7-01-QU', sub:'galaxy', webb:true, ra:3.5437, dec:-27.8018, z:7.29, sizeLy:1300, sizeWhat:'twice its ≈ 0.2 kpc half-light radius (Looser et al. 2024)', prio:52, aliases:['JADES-GS-z7-01-QU','JADES-GS+53.15508-27.80178'],
    desc:'A small galaxy in the JADES survey of GOODS-South that formed its stars in one short burst and then stopped. Its Webb spectrum shows a Balmer break but none of the emission lines that newborn stars produce. It has about the stellar mass of the Small Magellanic Cloud, and whether the shutdown is permanent is not known.',
    stats:{ 'Stars':'≈ 4–6 × 10⁸ solar masses, like the Small Magellanic Cloud', 'Burst':'formed its stars in ≈ 20–100 million years', 'Stopped':'≈ 16–50 million years before the observed epoch (four model fits)', 'Record':'earliest quenched (“dead”) galaxy known when published (Nature, March 2024); more distant ones have since been found' } },
  { id:'zhulong', name:'Zhúlóng', sub:'galaxy', webb:true, ra:10.0083, dec:2.0929, z:5.2, sizeLy:62000, sizeWhat:'the ≈ 19 kpc diameter spanned by its spiral arms (Xiao et al. 2025)', prio:52, aliases:['Zhúlóng','Zhulong','Torch Dragon'],
    desc:'A massive spiral with a red central bulge that has largely stopped forming stars and a star-forming disc, found in Webb\'s PANORAMIC survey images of the COSMOS field. Its discoverers called it the most distant spiral galaxy then known, but its distance comes only from its colours and still needs a spectrum to confirm it.',
    stats:{ 'Redshift':'z ≈ 5.2, photometric: 5.2 (+0.3/−0.2); not yet confirmed by a spectrum', 'Stars':'≈ 1.1 × 10¹¹ solar masses, comparable to the Milky Way', 'Bulge':'classical (Sérsic n ≈ 3.7), about half the stellar mass', 'Named':'Zhúlóng (烛龙), the Torch Dragon of Chinese mythology' } },
  { id:'alaknanda', name:'Alaknanda', sub:'galaxy', webb:true, ra:0.2349, dec:-30.3724, z:4.05, sizeLy:33000, sizeWhat:'its ≈ 10 kpc diameter as it appears on the sky (Jain & Wadadekar 2025); this is not corrected for the ≈ 2.3× lensing magnification, so its true size is probably somewhat smaller', prio:52, aliases:['Alaknanda','Alaknanda galaxy','A2744-GDSp-z4'],
    desc:'A candidate two-armed grand-design spiral found in Webb images of the Abell 2744 field by Rashi Jain and Yogesh Wadadekar of NCRA-TIFR, Pune. Their main model fit suggests it is forming about 63 Suns\' worth of stars a year and that its stars have a mass-weighted age of only about 200 million years. Its distance comes from photometry only and has not yet been confirmed by a spectrum.',
    stats:{ 'Redshift':'z ≈ 4.05, photometric: 4.045 ± 0.034 (other fits ≈ 3.9); not yet confirmed by a spectrum', 'Named':'after the Alaknanda, a Himalayan headstream of the Ganga and sister river of the Mandakini, a name also used for the Milky Way', 'Found':'Rashi Jain & Yogesh Wadadekar, NCRA-TIFR Pune (A&A, 2025)', 'Stars':'≈ 1.5 × 10¹⁰ solar masses', 'Lensing':'magnified ≈ 2.3× by Abell 2744' } },
  { id:'bigwheel', name:'Big Wheel', sub:'galaxy', webb:true, ra:0.6931, dec:-49.6201, z:3.2452, sizeLy:98000, sizeWhat:'its disc diameter, at least 30 kpc (Wang et al. 2025)', prio:52, aliases:['Big Wheel','Big Wheel galaxy'],
    desc:'A giant rotating disc galaxy found by chance in Webb images of a bright-quasar field, in a region where galaxies are more than ten times as crowded as average. When it was reported in 2025, its disc was larger than any other disc at that epoch whose rotation had been measured, and similar in size and mass to the biggest discs today.',
    stats:{ 'Stars':'≈ 1–4 × 10¹¹ solar masses (estimates differ)', 'Rotation':'≈ 280 km/s', 'Setting':'MQN01 cosmic-web node, ≥ 10× the average density of galaxies', 'Found':'by chance in JWST program GO 1835 (Nature Astronomy, March 2025)' } },
  { id:'infinity', name:'Infinity Galaxy', sub:'galaxy', webb:true, ra:10.0039, dec:2.2199, z:1.14, sizeLy:58000, sizeWhat:'its whole ∞ shape end to end, roughly 18 kpc: two rings each ≈ 8 kpc across (Li et al. 2026) around nuclei ≈ 10 kpc apart (van Dokkum et al. 2025)', prio:52, aliases:['Infinity Galaxy','∞ galaxy','Cosmic Owl'],
    desc:'Two disc galaxies that collided nearly head-on, leaving two ringed nuclei that form an ∞ shape in Webb\'s COSMOS-Web images. Both nuclei hold feeding black holes, and the discoverers report a third, very roughly a million solar masses, in the gas cloud between them, which they propose formed there by the direct collapse of that gas. That is a candidate explanation, not a confirmed one: a second team that found the same system (the Cosmic Owl) explains the central glow as a burst of star formation set off by the collision and by a jet from one of the nuclei, with no third black hole.',
    stats:{ 'Black hole':'very roughly 10⁶ solar masses (from the width of one line; could be lower), between the two nuclei', 'Nuclei':'≈ 8 × 10¹⁰ and ≈ 1.8 × 10¹¹ solar masses of stars, ≈ 10 kpc apart', 'Status':'direct-collapse origin proposed in 2025; unconfirmed and disputed', 'Named':'for its ∞ (figure-eight) shape' } },
  /* the first galaxies and the farthest star */
  { id:'gnz11', sizeLy:420, sizeWhat:'twice its half-light radius; a fainter outer part reaches about 1,300 light years', name:'GN-z11', sub:'early', ra:12.6071, dec:62.2421, z:10.603, aliases:['GN z11'],
    desc:'Found by Hubble in 2016 and confirmed by Webb, which also saw signs of a growing black hole at its heart. For years it was the most distant galaxy known.',
    stats:{ 'Found':'2016 (Hubble)', 'Confirmed':'2023 (Webb)' } },
  { id:'jadesz14', webb:true, sizeLy:1700, sizeWhat:'twice its half-light radius', name:'JADES-GS-z14-0', sub:'early', ra:3.5389, dec:-27.8556, z:14.18, prio:55, aliases:['JADES z14'],
    desc:'One of the most distant galaxies confirmed, seen about 290 million years after the Big Bang — and surprisingly large and bright, with oxygen already in it, so stars had lived and died there even earlier.',
    stats:{ 'Found':'2024 (Webb)', 'Size':'≈1,700 light years' } },
  { id:'earendel', sizeNote:'No size has been measured for Earendel: it is an unresolved point of light. Lensing models first put its radius below about 4,000 times the Earth-Sun distance, but a 2025 study finds the limit could be as loose as about 10 light years, so it may be one giant star, several stars, or a small star cluster.', name:'Earendel', sub:'star', ra:1.62311, dec:-8.4645, z:5.926, aliases:['WHL0137-LS'],
    desc:'The most distant single star ever seen, magnified thousands of times by a galaxy cluster in front of it. We see it as it was when the universe was under a billion years old. Its name is Old English for "morning star".',
    stats:{ 'Found':'2022 (Hubble)', 'Magnified':'Thousands of times' } }
];

/* Walls, voids and superclusters of the cosmic web */
const LARGE_STRUCTURES = [
  { id:'cfa2wall', name:'CfA2 Great Wall', kind:'wall', dMly:300, lengthMly:500, color:'#b8a4ff', aliases:['Great Wall','Coma Wall'],
    path:[[9.0,30],[10.5,28],[12.0,28],[13.0,28],[14.5,30],[16.0,30]],
    desc:'The first "wall" of galaxies ever mapped, found in 1989 by Margaret Geller and John Huchra when they plotted galaxy distances slice by slice. A sheet about 500 million light years long passing through the Coma Cluster.',
    stats:{ 'Length':'≈500 million light years', 'Found':'1989', 'Contains':'The Coma Cluster' } },
  { id:'perseuspisces', name:'Perseus–Pisces Supercluster', kind:'wall', dMly:240, color:'#a8c4ff', aliases:['Perseus-Pisces'],
    path:[[3.3,41.5],[2.3,37],[1.3,33],[0.3,30],[23.3,27]],
    desc:'A long chain of clusters across Perseus and Pisces, one of the most prominent filaments near us, on the far side of the Local Void from the Virgo Supercluster.',
    stats:{ 'Contains':'The Perseus Cluster', 'Shape':'A filament' } },
  { id:'sloanwall', name:'Sloan Great Wall', kind:'wall', dMly:1000, lengthMly:1400, color:'#ffb4d0', aliases:['SGW'],
    path:[[8.8,2],[10.0,3],[11.2,2],[12.4,1],[13.6,0]],
    desc:'A wall of galaxies 1.4 billion light years long, a billion light years away, found in 2003 in the Sloan Digital Sky Survey. For a time the largest known structure; it may not be gravitationally bound as one object.',
    stats:{ 'Length':'≈1.4 billion light years', 'Found':'2003' } },
  { id:'shapley', name:'Shapley Supercluster', kind:'supercluster', ra:13.47, dec:-31.5, dMly:650, rMly:100, color:'#ffc890', aliases:['Shapley Concentration'],
    desc:'The largest concentration of galaxies within a billion light years — dozens of rich clusters and some ten thousand trillion Suns of mass. Beyond the Great Attractor, it adds to the pull on our part of the universe.',
    stats:{ 'Mass':'≈10¹⁶ Suns', 'Clusters':'≈25 rich clusters' } },
  { id:'bootesvoid', name:'Boötes Void', kind:'void', ra:14.83, dec:46, dMly:700, rMly:165, color:'#8f9bb8', aliases:['Bootes Void','Great Nothing'],
    desc:'"The Great Nothing": a nearly empty sphere about 330 million light years across, found in 1981. A region that size would normally hold around ten thousand galaxies; only about sixty have been found in it.',
    stats:{ 'Diameter':'≈330 million light years', 'Galaxies inside':'≈60, instead of thousands', 'Found':'1981' } },
  { id:'localvoid', name:'Local Void', kind:'void', ra:18.6, dec:18, dMly:75, rMly:78, approx:true, color:'#8f9bb8',
    desc:'The empty region right next door, beginning at the edge of the Local Group. As it expands it pushes us away from it, adding to our motion toward Virgo.',
    stats:{ 'Size':'≥150 million light years across', 'Outline':'Approximate' } }
];

/* ---------------- More of the Local Group ----------------
   Confirmed member galaxies with measured distances (mostly from
   McConnachie 2012). "within" names the big galaxy a satellite orbits. */
DEEP_SKY.push(
  { id:'ngc185', name:'NGC 185', dwarf:true, within:'m31', sub:'galaxy', cat:'galaxies', ra:0.6494, dec:48.3375, d:2010000, size:8000, color:'#ddd4c6', tilt:0.6, flat:0.8,
    desc:'A dwarf elliptical satellite of Andromeda, unusual for its kind because it still holds gas and has formed stars recently.', stats:{ 'Orbits':'Andromeda' } },
  { id:'ngc147', name:'NGC 147', dwarf:true, within:'m31', sub:'galaxy', cat:'galaxies', ra:0.5534, dec:48.5089, d:2200000, size:10000, color:'#ddd4c6', tilt:-0.4, flat:0.6,
    desc:'A faint dwarf spheroidal next to NGC 185 in the sky, orbiting Andromeda and being slowly stretched by it.', stats:{ 'Orbits':'Andromeda' } },
  { id:'andi', name:'Andromeda I', dwarf:true, within:'m31', sub:'galaxy', cat:'galaxies', ra:0.7611, dec:38.0411, d:2430000, size:3000, color:'#d9d0c4', tilt:0.3, flat:0.8,
    desc:'A dwarf spheroidal satellite of Andromeda, found on photographic plates by Sidney van den Bergh around 1970.', stats:{ 'Orbits':'Andromeda', 'Found':'≈1970' } },
  { id:'andii', name:'Andromeda II', dwarf:true, within:'m31', sub:'galaxy', cat:'galaxies', ra:1.275, dec:33.4192, d:2130000, size:4000, color:'#d9d0c4', tilt:1.1, flat:0.75,
    desc:'Another of Andromeda\'s dwarf spheroidal companions; its stars rotate around the long axis, a hint that it formed from a merger of two dwarfs.', stats:{ 'Orbits':'Andromeda' } },
  { id:'ic10', name:'IC 10', dwarf:true, sub:'galaxy', cat:'galaxies', ra:0.3381, dec:59.3039, d:2590000, size:5000, color:'#cbd6f2', tilt:0.2, flat:0.85,
    desc:'The only starburst galaxy in the Local Group, forming stars at a furious rate. It lies behind the dust of the Milky Way\'s disc, which kept it hidden until 1887.', stats:{ 'Kind':'Dwarf irregular, starburst' } },
  { id:'ngc6822', name:"Barnard's Galaxy", aliases:['NGC 6822'], dwarf:true, sub:'galaxy', cat:'galaxies', ra:19.7491, dec:-14.7892, d:1500000, size:7000, color:'#cbd6f2', tilt:-0.9, flat:0.55,
    desc:'Found by E. E. Barnard in 1884. In 1925 Edwin Hubble used its variable stars to show it lies far beyond the Milky Way — one of the first proofs that other galaxies exist.', stats:{ 'Kind':'Dwarf irregular', 'Found':'1884' } },
  { id:'ic1613', name:'IC 1613', dwarf:true, sub:'galaxy', cat:'galaxies', ra:1.0799, dec:2.1178, d:2460000, size:10000, color:'#cbd6f2', tilt:0.4, flat:0.8,
    desc:'A faint dwarf irregular almost free of dust, which makes its variable stars an unusually clean yardstick for measuring cosmic distances.', stats:{ 'Kind':'Dwarf irregular' } },
  { id:'wlm', name:'Wolf–Lundmark–Melotte', aliases:['WLM'], dwarf:true, sub:'galaxy', cat:'galaxies', ra:0.0328, dec:-15.4608, d:3040000, size:8000, color:'#cbd6f2', tilt:1.4, flat:0.4,
    desc:'A lonely dwarf galaxy at the outer edge of the Local Group, discovered by Max Wolf in 1909 and recognised as a galaxy by Knut Lundmark and Philibert Melotte in 1926.', stats:{ 'Kind':'Dwarf irregular', 'Found':'1909' } },
  { id:'leoa', name:'Leo A', dwarf:true, sub:'galaxy', cat:'galaxies', ra:9.9907, dec:30.7464, d:2600000, size:5000, color:'#cbd6f2', tilt:0.1, flat:0.7,
    desc:'An isolated dwarf whose stars are unusually young for a Local Group galaxy — most formed in the last eight billion years.', stats:{ 'Kind':'Dwarf irregular' } },
  { id:'pegdig', name:'Pegasus Dwarf Irregular', aliases:['DDO 216'], dwarf:true, sub:'galaxy', cat:'galaxies', ra:23.4767, dec:14.7431, d:3000000, size:5000, color:'#cbd6f2', tilt:-0.3, flat:0.55,
    desc:'A small, gas-rich dwarf galaxy in Pegasus, on the Andromeda side of the Local Group.', stats:{ 'Kind':'Dwarf irregular' } },
  { id:'phoenixdw', name:'Phoenix Dwarf', dwarf:true, sub:'galaxy', cat:'galaxies', ra:1.8518, dec:-44.4447, d:1350000, size:2000, color:'#d4d2cc', tilt:0.7, flat:0.8,
    desc:'A small galaxy caught between types: mostly old stars like a spheroidal dwarf, but with a little gas and recent star formation like an irregular.', stats:{ 'Kind':'Transition dwarf' } },
  { id:'tucanadw', name:'Tucana Dwarf', dwarf:true, sub:'galaxy', cat:'galaxies', ra:22.6971, dec:-64.4194, d:2900000, size:2000, color:'#d9d0c4', tilt:-0.6, flat:0.75,
    desc:'An isolated dwarf spheroidal at the far edge of the Local Group, too far from either big spiral to have been stripped by them.', stats:{ 'Kind':'Dwarf spheroidal' } },
  { id:'cetusdw', name:'Cetus Dwarf', dwarf:true, sub:'galaxy', cat:'galaxies', ra:0.4364, dec:-11.0444, d:2460000, size:3000, color:'#d9d0c4', tilt:0.9, flat:0.7,
    desc:'An isolated dwarf spheroidal found in 1999, made almost entirely of very old stars.', stats:{ 'Kind':'Dwarf spheroidal', 'Found':'1999' } },
  { id:'aquariusdw', name:'Aquarius Dwarf', aliases:['DDO 210'], dwarf:true, sub:'galaxy', cat:'galaxies', ra:20.7811, dec:-12.8481, d:3500000, size:2000, color:'#cbd6f2', tilt:0.2, flat:0.6,
    desc:'One of the faintest and most isolated dwarf irregulars in the Local Group, at its outskirts.', stats:{ 'Kind':'Dwarf irregular' } },
  { id:'sagdig', name:'Sagittarius Dwarf Irregular', aliases:['SagDIG'], dwarf:true, sub:'galaxy', cat:'galaxies', ra:19.4997, dec:-17.6781, d:3500000, size:3000, color:'#cbd6f2', tilt:-1.2, flat:0.7,
    desc:'A remote dwarf irregular near the edge of the Local Group. Not to be confused with the Sagittarius Dwarf Spheroidal, which is merging with the Milky Way.', stats:{ 'Kind':'Dwarf irregular' } },
  /* satellites of the Milky Way */
  { id:'leoi', name:'Leo I', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:10.1411, dec:12.3064, d:830000, size:2000, color:'#d9d0c4', tilt:0.4, flat:0.8,
    desc:'One of the most distant satellites of the Milky Way. It sits just 12 arcminutes from the bright star Regulus, whose glare hid it until 1950.', stats:{ 'Orbits':'The Milky Way', 'Found':'1950' } },
  { id:'leoii', name:'Leo II', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:11.2248, dec:22.1547, d:760000, size:1400, color:'#d9d0c4', tilt:-0.2, flat:0.9,
    desc:'A small, distant dwarf spheroidal satellite of the Milky Way, found in 1950 alongside Leo I.', stats:{ 'Orbits':'The Milky Way', 'Found':'1950' } },
  { id:'dracodw', name:'Draco Dwarf', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:17.3368, dec:57.9153, d:250000, size:2600, color:'#d9d0c4', tilt:1.4, flat:0.65,
    desc:'One of the most dark-matter-dominated objects known: its stars move so fast that it must hold far more unseen mass than visible stars.', stats:{ 'Orbits':'The Milky Way', 'Found':'1954' } },
  { id:'umi', name:'Ursa Minor Dwarf', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:15.1524, dec:67.2225, d:250000, size:2000, color:'#d9d0c4', tilt:0.9, flat:0.55,
    desc:'A satellite made of ancient stars — almost all of them older than ten billion years. Star formation there stopped long ago.', stats:{ 'Orbits':'The Milky Way', 'Found':'1954' } },
  { id:'sculptordw', name:'Sculptor Dwarf', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:1.0026, dec:-33.7092, d:280000, size:3000, color:'#d9d0c4', tilt:-0.5, flat:0.75,
    desc:'The first dwarf spheroidal galaxy ever found, by Harlow Shapley in 1937 — a new kind of galaxy, faint and diffuse.', stats:{ 'Orbits':'The Milky Way', 'Found':'1937' } },
  { id:'fornaxdw', name:'Fornax Dwarf', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:2.6665, dec:-34.4492, d:480000, size:5000, color:'#d9d0c4', tilt:0.3, flat:0.7,
    desc:'The brightest dwarf spheroidal around the Milky Way, found in 1938. It has six globular clusters of its own.', stats:{ 'Orbits':'The Milky Way', 'Found':'1938', 'Globular clusters':'6' } },
  { id:'carinadw', name:'Carina Dwarf', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:6.6935, dec:-50.9661, d:340000, size:2000, color:'#d9d0c4', tilt:1.0, flat:0.7,
    desc:'A dwarf satellite that formed its stars in distinct bursts separated by billions of years of quiet.', stats:{ 'Orbits':'The Milky Way', 'Found':'1977' } },
  { id:'sextansdw', name:'Sextans Dwarf', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:10.2175, dec:-1.6147, d:280000, size:3000, color:'#d9d0c4', tilt:-0.8, flat:0.7,
    desc:'A very faint, spread-out satellite found in 1990, so diffuse it covers more sky than ten full Moons.', stats:{ 'Orbits':'The Milky Way', 'Found':'1990' } },
  { id:'bootesi', name:'Boötes I', aliases:['Bootes I'], dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:14.0017, dec:14.5, d:215000, size:1000, color:'#d9d0c4', tilt:0.2, flat:0.6,
    desc:'An "ultra-faint" dwarf found in 2006 in Sloan survey data: a few tens of thousands of old stars held together by dark matter.', stats:{ 'Orbits':'The Milky Way', 'Found':'2006' } },
  { id:'crater2', name:'Crater II', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:11.8207, dec:-18.413, d:380000, size:7000, color:'#d9d0c4', tilt:0.5, flat:0.85,
    desc:'A "feeble giant" found in 2016: one of the largest satellites of the Milky Way, yet so diffuse that it went unnoticed for decades.', stats:{ 'Orbits':'The Milky Way', 'Found':'2016' } },
  { id:'antlia2', name:'Antlia 2', dwarf:true, within:'milkyway', sub:'galaxy', cat:'galaxies', ra:9.5924, dec:-36.7672, d:430000, size:18000, color:'#d9d0c4', tilt:-0.3, flat:0.8,
    desc:'A ghost galaxy found in 2018 with the Gaia satellite: about as large as the Large Magellanic Cloud but thousands of times fainter, hidden behind the Milky Way\'s disc.', stats:{ 'Orbits':'The Milky Way', 'Found':'2018' } }
);
DEEP_SKY.forEach(function (d) {
  if (d.id === 'm32' || d.id === 'm110') d.within = 'm31';
  if (d.id === 'lmc' || d.id === 'smc' || d.id === 'sgrdsph') d.within = 'milkyway';
});

/* ---------------- Surfaces ----------------
   What the bodies look like up close. Everything here is drawn procedurally
   from real geography: band latitudes and colours for the giants, coastlines
   and ice for Earth, the dark maria of the Moon, the albedo markings of Mars.
   Longitudes are east, latitudes planetocentric. Rotation follows the IAU
   prime-meridian angle W = W0 + rate·d, so each body turns at its true rate
   and Earth shows the hemisphere that really faces the Sun at the simulated time. */
const SURFACES = {
  jupiter: {
    bands: [ /* [south lat, north lat, colour] */
      [-90, -48, '#b8a894'], [-48, -34, '#d4be9e'], [-34, -27, '#9a7860'], [-27, -21, '#e8d7b8'],
      [-21, -7, '#b27a54'], [-7, 7, '#f2e4c6'], [7, 18, '#b57d56'], [18, 24, '#ead9bb'],
      [24, 31, '#a37c5e'], [31, 42, '#d8c4a4'], [42, 90, '#b3a390'] ],
    spots: [ { lat: -22, sys2Lon: 68, epochJd: 2460858, driftDegDay: 0.02, w: 12, h: 9, color: '#c9603f', name: 'Great Red Spot' } ],
    atmosphere: '#e8d0a8'
  },
  saturn: {
    bands: [ [-90, -60, '#c9b285'], [-60, -40, '#dcc58f'], [-40, -25, '#cdb27a'], [-25, -8, '#e6d29e'],
             [-8, 8, '#f0dea9'], [8, 25, '#d9c184'], [25, 45, '#e2cd93'], [45, 65, '#cbb27b'], [65, 90, '#b9ad8c'] ],
    atmosphere: '#e9d9a8'
  },
  uranus: { bands: [ [-90, -45, '#b6e0e4'], [-45, 45, '#a8dbe0'], [45, 90, '#bfe5e8'] ], atmosphere: '#bfe8ec' },
  neptune: { bands: [ [-90, -55, '#4066c8'], [-55, -40, '#2e4da6'], [-40, -25, '#4a6ed0'], [-25, 25, '#4f74d6'], [25, 45, '#3c5fbf'], [45, 90, '#4569c9'] ],
             spots: [ { lat: -32, lon: 200, w: 7, h: 3, color: '#e8f0ff', name: 'bright methane clouds' } ], atmosphere: '#7fa0ff' },
  earth: {
    ocean: '#2f6fbf', landColor: '#5f8f43', desert: '#c8b06a', ice: '#f2f5f7', atmosphere: '#7fb6ff',
    iceCaps: [ [-90, -66], [80, 90] ],
    /* coastlines, [lat, lon] pairs, simplified by hand from a world map */
    land: [
      /* North America */
      [[71,-156],[69,-141],[70,-128],[68,-115],[72,-120],[74,-95],[70,-85],[63,-92],[58,-94],[55,-82],[62,-78],[58,-68],[60,-64],[52,-56],[47,-53],[45,-65],[42,-70],[40,-74],[35,-76],[31,-81],[25,-80],[28,-83],[30,-89],[29,-95],[26,-97],[21,-97],[18,-94],[21,-90],[16,-88],[15,-83],[11,-84],[8,-78],[8,-80],[10,-86],[14,-92],[16,-96],[20,-105],[23,-110],[28,-114],[32,-117],[34,-120],[38,-123],[43,-124],[48,-125],[54,-131],[58,-137],[60,-146],[59,-152],[57,-158],[55,-163],[58,-162],[62,-166],[65,-168],[67,-163]],
      /* South America */
      [[12,-72],[10,-62],[8,-60],[5,-52],[0,-50],[-2,-44],[-5,-35],[-8,-35],[-13,-39],[-23,-42],[-25,-48],[-33,-52],[-35,-57],[-39,-62],[-43,-65],[-47,-66],[-51,-69],[-54,-66],[-53,-72],[-47,-75],[-40,-74],[-33,-72],[-25,-70],[-18,-71],[-14,-76],[-6,-81],[-3,-80],[1,-79],[7,-77],[8,-77],[11,-75]],
      /* Africa */
      [[37,-6],[36,3],[37,10],[33,11],[31,20],[32,25],[31,32],[30,33],[27,34],[22,37],[15,40],[12,43],[11,51],[2,46],[-2,41],[-8,39],[-15,40],[-25,35],[-27,33],[-34,26],[-34,19],[-29,17],[-22,14],[-17,12],[-12,14],[-6,12],[-1,9],[4,7],[5,1],[6,-3],[5,-8],[8,-13],[12,-17],[15,-17],[21,-17],[27,-13],[33,-9]],
      /* Eurasia */
      [[37,-9],[43,-9],[44,-2],[48,-5],[49,-1],[51,2],[53,5],[54,9],[57,8],[58,11],[58,6],[62,5],[66,13],[70,20],[71,28],[69,33],[67,41],[66,44],[69,60],[73,70],[73,80],[76,100],[72,130],[71,150],[69,170],[66,-170],[64,-173],[62,178],[60,163],[52,158],[57,156],[60,152],[59,143],[54,137],[48,140],[43,132],[39,127],[35,129],[38,125],[40,122],[39,118],[34,120],[30,122],[25,119],[22,114],[20,108],[17,107],[10,107],[8,104],[13,100],[7,100],[1,103],[5,101],[8,98],[13,98],[16,94],[20,92],[22,89],[18,84],[13,80],[8,77],[13,74],[20,73],[23,69],[25,66],[25,58],[22,60],[17,55],[13,45],[16,42],[21,39],[25,37],[28,34],[31,32],[34,35],[36,36],[37,31],[41,29],[40,26],[38,22],[40,20],[44,13],[41,17],[38,16],[44,9],[43,5],[42,3],[40,0],[37,-2],[36,-6]],
      /* Australia */
      [[-12,131],[-11,136],[-15,137],[-17,141],[-11,142],[-16,146],[-20,149],[-25,153],[-30,153],[-34,151],[-38,148],[-39,146],[-36,137],[-32,134],[-34,124],[-34,116],[-32,115],[-26,113],[-20,118],[-17,123],[-14,127]],
      /* Greenland */
      [[83,-35],[77,-18],[70,-22],[65,-40],[60,-44],[62,-48],[68,-52],[76,-70],[80,-60]],
      /* islands */
      [[-12,49],[-16,50],[-25,47],[-25,44],[-20,44],[-13,48]],
      [[45,142],[41,141],[35,140],[34,135],[31,131],[34,131],[37,137],[41,140]],
      [[58,-3],[58,-6],[55,-6],[53,-4],[50,-5],[51,1],[53,0],[56,-2]],
      [[7,117],[1,119],[-4,116],[-3,110],[1,109],[5,115]],
      [[5,95],[2,99],[-3,104],[-6,106],[-5,102],[0,99]],
      [[-2,131],[-3,135],[-2,141],[-4,145],[-8,148],[-10,150],[-8,145],[-5,138],[-4,133]],
      [[-6,106],[-7,114],[-8,114],[-8,106]],
      [[66,-22],[66,-15],[64,-14],[63,-22],[65,-24]],
      [[18,121],[13,124],[12,121],[16,120]],
      [[23,-82],[21,-77],[20,-75],[22,-80]],
      [[-35,173],[-37,176],[-41,176],[-41,174],[-46,170],[-46,167],[-42,172],[-38,175]]
    ],
    greenlandIce: [[83,-35],[77,-18],[70,-22],[65,-40],[60,-44],[62,-48],[68,-52],[76,-70],[80,-60]],
    deserts: [ { lat: 23, lon: 9, w: 48, h: 15 }, { lat: 24, lon: 46, w: 12, h: 7 }, { lat: -25, lon: 132, w: 16, h: 7 }, { lat: 40, lon: 88, w: 12, h: 5 } ],
    clouds: 14
  },
  mars: {
    base: '#c4633f', ice: '#f4efe6', atmosphere: '#e2b08a',
    iceCaps: [ [-90, -83], [82, 90] ],
    spots: [ /* dark albedo regions and bright basins */
      { lat: 8, lon: 70, w: 14, h: 22, color: '#5e3a2a', name: 'Syrtis Major' },
      { lat: 45, lon: 330, w: 22, h: 12, color: '#7a4a35', name: 'Mare Acidalium' },
      { lat: -25, lon: 340, w: 30, h: 10, color: '#7d4b36', name: 'Mare Erythraeum' },
      { lat: -30, lon: 200, w: 30, h: 8, color: '#7a4a35', name: 'Mare Sirenum' },
      { lat: -22, lon: 215, w: 28, h: 8, color: '#804d38', name: 'Mare Cimmerium' },
      { lat: -20, lon: 105, w: 20, h: 9, color: '#7a4a35', name: 'Mare Tyrrhenum' },
      { lat: -26, lon: 270, w: 12, h: 8, color: '#6d4130', name: 'Solis Lacus' },
      { lat: -42, lon: 70, w: 24, h: 14, color: '#e0a07c', name: 'Hellas' },
      { lat: 5, lon: 250, w: 18, h: 16, color: '#d8865c', name: 'Tharsis' } ]
  },
  moon: {
    base: '#c9c6bf', atmosphere: null,
    spots: [ /* the maria, at their real positions on the near side */
      { lat: 33, lon: -16, w: 22, h: 20, color: '#8f8c86', name: 'Mare Imbrium' },
      { lat: 28, lon: 17, w: 14, h: 13, color: '#8f8c86', name: 'Mare Serenitatis' },
      { lat: 8, lon: 31, w: 16, h: 14, color: '#8f8c86', name: 'Mare Tranquillitatis' },
      { lat: -8, lon: 51, w: 15, h: 17, color: '#96938c', name: 'Mare Fecunditatis' },
      { lat: 17, lon: 59, w: 12, h: 10, color: '#8c8983', name: 'Mare Crisium' },
      { lat: -21, lon: -17, w: 14, h: 10, color: '#94918a', name: 'Mare Nubium' },
      { lat: -24, lon: -39, w: 10, h: 10, color: '#94918a', name: 'Mare Humorum' },
      { lat: 18, lon: -57, w: 22, h: 40, color: '#95928b', name: 'Oceanus Procellarum' },
      { lat: 56, lon: 1, w: 40, h: 6, color: '#96938c', name: 'Mare Frigoris' },
      { lat: -15, lon: 35, w: 9, h: 9, color: '#94918a', name: 'Mare Nectaris' },
      { lat: 0, lon: 22, w: 8, h: 7, color: '#96938c', name: 'S. Tranquillitatis' },
      { lat: 2, lon: 2, w: 7, h: 5, color: '#96938c', name: 'Sinus Medii' },
      { lat: -43, lon: -11, w: 2.5, h: 2.5, color: '#efeeea', name: 'Tycho' },
      { lat: 10, lon: -20, w: 2.5, h: 2.5, color: '#eae8e3', name: 'Copernicus' } ]
  },
  venus: { bands: [ [-90, 90, '#e8cda0'] ], atmosphere: '#ffe6b0' },
  mercury: { base: '#9c8a7d', craters: 26 }
};

/* The brightest star of each constellation: [name, right ascension (hours), declination (degrees), V magnitude], J2000.
   Used to find that star in the app's own catalogues, so a trip to a constellation can go to it.
   Compiled from SIMBAD, the Bright Star Catalogue and Hipparcos, October 2026. Where two stars nearly tie
   (Andromeda, Cassiopeia, Corona Australis, Microscopium, Volans) the conventional choice is used. */
const CON_LUCIDA = {
  andromeda: ['Alpheratz', 0.13979, 29.09043, 2.06],
  antlia: ['Alpha Antliae', 10.45253, -31.06778, 4.25],
  apus: ['Paradys (Alpha Apodis)', 14.79770, -79.04475, 3.80],
  aquarius: ['Sadalsuud', 21.52598, -5.57118, 2.89],
  aquila: ['Altair', 19.84639, 8.86832, 0.76],
  ara: ['Beta Arae', 17.42166, -55.52988, 2.85],
  aries: ['Hamal', 2.11956, 23.46242, 2.01],
  auriga: ['Capella', 5.27815, 45.99799, 0.08],
  bootes: ['Arcturus', 14.26102, 19.18241, -0.05],
  caelum: ['Alpha Caeli', 4.67603, -41.86375, 4.45],
  camelopardalis: ['Beta Camelopardalis', 5.05697, 60.44225, 4.02],
  cancer: ['Tarf', 8.27526, 9.18554, 3.52],
  canesvenatici: ['Cor Caroli', 12.93380, 38.31838, 2.88],
  canismajor: ['Sirius', 6.75248, -16.71612, -1.46],
  canisminor: ['Procyon', 7.65503, 5.22499, 0.37],
  capricornus: ['Deneb Algedi', 21.78401, -16.12729, 2.83],
  carina: ['Canopus', 6.39920, -52.69566, -0.74],
  cassiopeia: ['Schedar', 0.67512, 56.53733, 2.23],
  centaurus: ['Rigil Kentaurus', 14.66014, -60.83399, 0.01],
  cepheus: ['Alderamin', 21.30966, 62.58557, 2.46],
  cetus: ['Diphda', 0.72649, -17.98661, 2.01],
  chamaeleon: ['Alpha Chamaeleontis', 8.30876, -76.91972, 4.05],
  circinus: ['Xami (Alpha Circini)', 14.70845, -64.97513, 3.19],
  columba: ['Phact', 5.66082, -34.07411, 2.65],
  comaberenices: ['Beta Comae Berenices', 13.19789, 27.87818, 4.25],
  coronaaustralis: ['Meridiana', 19.15787, -37.90447, 4.09],
  coronaborealis: ['Alphecca', 15.57813, 26.71468, 2.24],
  corvus: ['Gienah', 12.26344, -17.54193, 2.58],
  crater: ['Delta Crateris', 11.32235, -14.77854, 3.56],
  crux: ['Acrux', 12.44330, -63.09909, 0.76],
  cygnus: ['Deneb', 20.69053, 45.28034, 1.25],
  delphinus: ['Rotanev', 20.62582, 14.59509, 3.63],
  dorado: ['Alpha Doradus', 4.56661, -55.04498, 3.28],
  draco: ['Eltanin', 17.94344, 51.48890, 2.23],
  equuleus: ['Kitalpha', 21.26373, 5.24789, 3.93],
  eridanus: ['Achernar', 1.62857, -57.23675, 0.46],
  fornax: ['Dalim', 3.20126, -28.98762, 3.87],
  gemini: ['Pollux', 7.75526, 28.02620, 1.14],
  grus: ['Alnair', 22.13722, -46.96097, 1.71],
  hercules: ['Kornephoros', 16.50367, 21.48961, 2.77],
  horologium: ['Alpha Horologii', 4.23337, -42.29437, 3.86],
  hydra: ['Alphard', 9.45979, -8.65860, 1.97],
  hydrus: ['Beta Hydri', 0.42919, -77.25425, 2.79],
  indus: ['Alpha Indi', 20.62612, -47.29150, 3.11],
  lacerta: ['Stellio (Alpha Lacertae)', 22.52153, 50.28249, 3.77],
  leo: ['Regulus', 10.13953, 11.96721, 1.40],
  leominor: ['Praecipua', 10.88852, 34.21489, 3.83],
  lepus: ['Arneb', 5.54550, -17.82229, 2.58],
  libra: ['Zubeneschamali', 15.28345, -9.38291, 2.61],
  lupus: ['Uridim (Alpha Lupi)', 14.69882, -47.38820, 2.30],
  lynx: ['Alpha Lyncis', 9.35092, 34.39256, 3.14],
  lyra: ['Vega', 18.61565, 38.78369, 0.03],
  mensa: ['Hoerikwaggo (Alpha Mensae)', 6.17069, -74.75304, 5.09],
  microscopium: ['Gamma Microscopii', 21.02152, -32.25773, 4.67],
  monoceros: ['Beta Monocerotis', 6.48030, -7.03306, 3.74],
  musca: ['Alpha Muscae', 12.61973, -69.13556, 2.69],
  norma: ['Gamma2 Normae', 16.33067, -50.15551, 4.02],
  octans: ['Nu Octantis', 21.69126, -77.39001, 3.73],
  ophiuchus: ['Rasalhague', 17.58224, 12.56004, 2.07],
  orion: ['Rigel', 5.24230, -8.20164, 0.13],
  pavo: ['Peacock', 20.42746, -56.73509, 1.94],
  pegasus: ['Enif', 21.73643, 9.87501, 2.39],
  perseus: ['Mirfak', 3.40538, 49.86118, 1.79],
  phoenix: ['Ankaa', 0.43807, -42.30599, 2.38],
  pictor: ['Alpha Pictoris', 6.80318, -61.94139, 3.27],
  pisces: ['Alpherg', 1.52472, 15.34583, 3.62],
  piscisaustrinus: ['Fomalhaut', 22.96085, -29.62224, 1.16],
  puppis: ['Naos', 8.05974, -40.00315, 2.25],
  pyxis: ['Alpha Pyxidis', 8.72654, -33.18638, 3.68],
  reticulum: ['Rhombus (Alpha Reticuli)', 4.24041, -62.47380, 3.35],
  sagitta: ['Telum (Gamma Sagittae)', 19.97929, 19.49215, 3.47],
  sagittarius: ['Kaus Australis', 18.40287, -34.38462, 1.85],
  scorpius: ['Antares', 16.49013, -26.43200, 1.06],
  sculptor: ['Alpha Sculptoris', 0.97677, -29.35745, 4.30],
  scutum: ['Tianbian (Alpha Scuti)', 18.58679, -8.24407, 3.83],
  serpens: ['Unukalhai', 15.73780, 6.42563, 2.63],
  sextans: ['Alpha Sextantis', 10.13230, -0.37167, 4.49],
  taurus: ['Aldebaran', 4.59868, 16.50930, 0.86],
  telescopium: ['Alpha Telescopii', 18.44956, -45.96846, 3.51],
  triangulum: ['Alaybasan (Beta Trianguli)', 2.15906, 34.98730, 3.00],
  triangulumaustrale: ['Atria', 16.81108, -69.02771, 1.91],
  tucana: ['Lang-Exster (Alpha Tucanae)', 22.30836, -60.25963, 2.86],
  ursamajor: ['Alioth', 12.90049, 55.95982, 1.77],
  ursaminor: ['Polaris', 2.53030, 89.26411, 1.98],
  vela: ['Gamma Velorum', 8.15888, -47.33659, 1.83],
  virgo: ['Spica', 13.41988, -11.16132, 0.97],
  volans: ['Beta Volantis', 8.42894, -66.13689, 3.77],
  vulpecula: ['Anser', 19.47842, 24.66491, 4.44]
};

/* ---------------- Deep time ----------------
   One timeline from the Big Bang to 10^100 years from now.
   Where a chapter sits:
     log  = log10(years from now)          y = years from now
     back = years before today             year = a calendar year (the app turns it into years ago)
     z    = a measured redshift; the app works out the date from its own cosmology
     tcSec / tc = seconds / years after the Big Bang
     fn   = worked out by the app at start-up from catalogue values (DEEP_CALC in app.js);
            {name} in the text is filled in from that calculation
   tag: meas  = dated or observed directly (rocks, fossils, written records, telescopes)
        calc  = computed in this app from measured values
        pred  = the accepted prediction of current models (the future)
        model = reconstructed from well-tested models rather than dated directly (the past)
        spec  = speculative: physics that has not been confirmed
   Audited against the literature in October 2026; sources are listed in the README. */
const DEEP_TIME = [
  { log: 0.0, tag: 'calc', title: 'Time speeds up',
    text: 'On this clock, time usually runs about ten times faster each second. Watch the planets turn into rings of light.' },
  { log: 2.48, tag: 'pred', title: 'Voyager 1 reaches the Oort cloud',
    text: 'In roughly 300 years, by NASA\'s estimate, the spacecraft reaches the inner fringe of the comet cloud around the Sun. The cloud has no sharp edge, so it could be 500 years or more. It will take about 30,000 years to cross.' },
  { id: 'vega', fn: 'vega', tag: 'calc', title: 'Vega becomes the pole star',
    text: 'Earth\'s axis wobbles like a spinning top once every 25,800 years. Around the year {year} it points within about {deg} degrees of Vega instead of Polaris.' },
  { log: 4.45, tag: 'pred', title: 'Alpha Centauri comes closest',
    text: 'In about 28,000 years our nearest neighbours pass just over 3.1 light years from the Sun (they are 4.4 today), then slowly move away again.' },
  /* the date is a placeholder at the early end of the estimates (Joyce et al. 2020; Neuhäuser et al. 2022 say up to 1.5 million years) */
  { id: 'betel', log: 5.0, tag: 'pred', title: 'Betelgeuse explodes',
    text: 'The red supergiant in Orion will die as a supernova. The best estimates say at least 100,000 years from now, perhaps more than a million; nobody can pin down the date. For about three months it will shine as bright as the half Moon, and it will stay visible in daylight for about a year.' },
  { log: 6.11, tag: 'pred', title: 'A star brushes the comet cloud',
    text: 'In 1.3 million years the star Gliese 710 passes about 0.2 light years from the Sun, through the comet cloud itself, nudging comets toward the planets.' },
  { id: 'galyear', fn: 'galyear', tag: 'calc', title: 'One galactic year',
    text: 'The Sun completes one orbit of the Milky Way: about {circ} light years at roughly {v} km/s, which takes about {myr} million years. Estimates range from 200 to 230 million.' },
  { log: 8.78, tag: 'pred', title: 'The last total solar eclipse',
    text: 'The Moon drifts away 3.8 cm a year while the Sun slowly swells. In roughly 600 million years the Moon starts to look too small to cover the Sun completely, and total eclipses die out.' },
  { id: 'oceans', log: 9.0, tag: 'pred', title: 'Earth loses its oceans',
    text: 'The Sun brightens about 10% every billion years. Somewhere between 1 and 2 billion years from now Earth grows hot enough for the oceans to evaporate and leak away to space. Complex life probably ends before that.' },
  { id: 'lmc', y: 2e9, tag: 'pred', title: 'The Large Magellanic Cloud falls in',
    text: 'Our galaxy\'s biggest companion is spiralling inward. In roughly 2 billion years (estimates run from about 1.3 to 3.6 billion) it merges with the Milky Way.' },
  { id: 'm31', y: 5e9, tag: 'pred', title: 'Andromeda\'s first pass',
    text: 'Andromeda swings past the Milky Way about 5 billion years from now. It could graze our galaxy or miss by 400,000 light years; the measurements cannot yet tell. Studies in 2025 and 2026 put the chance that the two merge within 10 billion years between 50% and 90%, most likely 6 to 8 billion years from now.' },
  { id: 'hydrogen', y: 5.42e9, tag: 'pred', title: 'The Sun runs out of hydrogen',
    text: 'About 5.4 billion years from now the core\'s hydrogen is spent. The Sun, already 37% wider and nearly twice as bright as today, begins to swell.' },
  { id: 'giant', y: 7.59e9, tag: 'pred', title: 'A red giant',
    text: 'The Sun grows about 250 times wider than today, swallowing Mercury and Venus. Earth is probably engulfed too. The planets that survive drift outward as the Sun sheds almost half its mass.' },
  { id: 'dwarf', y: 7.7203e9, tag: 'pred', title: 'A white dwarf',
    text: 'After a second, smaller swelling the Sun sheds its outer layers, perhaps lighting them up as a faint nebula for some ten thousand years. Its core remains: a white dwarf with half the Sun\'s mass, barely bigger than Earth, slowly cooling.' },
  { id: 'empty', fn: 'horizon', tag: 'calc', title: 'The sky empties',
    text: 'Dark energy keeps stretching space. By now every galaxy outside our Local Group has crossed the cosmic event horizon: any light it sends from here on can never reach us. The last images linger, growing redder and ten times fainter every 10 billion years. This assumes dark energy stays constant.' },
  { log: 13.0, tag: 'pred', title: 'The last stars are fading',
    text: 'The gas that makes new stars runs out some time between 1 trillion and 100 trillion years from now. Red dwarfs, the smallest stars, burn longest, about 10 trillion years, so the last starlight dies by roughly 100 trillion years.' },
  { log: 14.0, tag: 'pred', title: 'The Degenerate Era',
    text: 'Starlight is all but gone. What is left are cooling white dwarfs, brown dwarfs, neutron stars and black holes. The Sun is a dark ember on its way to becoming a cold black dwarf.' },
  { log: 19.5, tag: 'pred', title: 'Galaxies evaporate',
    text: 'Close encounters fling most dead stars, perhaps nine in ten or more, out into intergalactic space. The rest slowly sink into the central black hole.' },
  { log: 34.4, tag: 'spec', title: 'Do protons decay?',
    text: 'If protons are unstable, the matter in dead stars slowly dissolves. Experiments have watched and seen nothing: in the best-tested decay route a proton lasts more than 2.4 × 10³⁴ years, perhaps forever.' },
  { log: 40.0, tag: 'spec', title: 'The Black Hole Era',
    text: 'If protons decay the way the simplest theories suggest, every dead star and planet has dissolved by about now and only black holes remain, each leaking a faint glow of Hawking radiation, which theory predicts but no one has yet seen. If protons last longer, or forever, cold dead stars drift on beside them.' },
  { id: 'smallbh', fn: 'bh3', tag: 'pred', title: 'Small black holes evaporate',
    text: 'A black hole\'s lifetime grows with the cube of its mass. One Sun\'s worth would last about 10⁶⁷ years. The lightest real ones, about three Suns, vanish around now; ten Suns takes 10⁷⁰ years.' },
  { id: 'sgra', fn: 'bhSgrA', tag: 'pred', title: 'Sagittarius A* evaporates',
    text: 'A black hole with the mass Sagittarius A* has today, 4.3 million Suns, would fade away about now. The real one will probably grow first, by swallowing stars and perhaps merging with Andromeda\'s black hole, and could last until 10⁹¹ to 10⁹⁷ years.' },
  { id: 'dark', log: 100.3, tag: 'pred', title: 'The Dark Era',
    text: 'Even black holes of a hundred billion Suns are gone by about 10¹⁰⁰ years. If protons decay too, all that is left is thin, cold particles and light in a space still expanding, for as long as dark energy stays as it is today.' }
];
/* how the Sun changes: [years from now, radius in Suns, colour, mass in Suns].
   Anchors: Schröder & Smith 2008, Table 1 (main sequence, red-giant tip at +7.59 Gyr, helium burning,
   second peak at +7.72 Gyr, white dwarf 0.54 Suns); early main sequence from Bahcall et al. 2001.
   Rows between 6.3 and 7.585 Gyr and on the second climb are estimates, and the last giant-branch rows
   are tuned so that Mercury, Venus and Earth are engulfed 4.3, 1.5 and 0.5 million years before the tip,
   as in the paper. Masses between the anchors are interpolated.
   White-dwarf cooling colours follow Bédard et al. 2020 down to about 1,500 K (+23 Gyr); later rows are
   extrapolated: no visible glow after roughly 30 billion years, a cold black dwarf by about 10^15. */
const SUN_TRACK = [
  [0, 1.0, '#ffd977', 1], [1e9, 1.04, '#ffd977', 1], [2.55e9, 1.11, '#ffdc80', 1], [3.4e9, 1.17, '#ffdc82', 1],
  [5.42e9, 1.37, '#ffdc85', 1], [6.3e9, 1.58, '#ffd27a', 1], [6.99e9, 2.3, '#ffc070', 1], [7.29e9, 3.6, '#ffb468', 1],
  [7.44e9, 5.6, '#ffa864', 1], [7.52e9, 9, '#ffa060', 0.98], [7.57e9, 25, '#ff9050', 0.95], [7.585e9, 70, '#ff8048', 0.85],
  [7.5885e9, 152, '#ff7440', 0.80], [7.5895e9, 211, '#ff6e3c', 0.72], [7.59e9, 256, '#ff6a3a', 0.668],
  [7.5915e9, 11.2, '#ffb070', 0.668], [7.70e9, 18, '#ffb070', 0.66], [7.715e9, 60, '#ff8a50', 0.62],
  [7.7195e9, 149, '#ff7848', 0.56], [7.72e9, 179, '#ff8050', 0.546], [7.7202e9, 0.013, '#e8eeff', 0.5405],
  [8.3e9, 0.013, '#f4f6ff', 0.5405], [9.8e9, 0.013, '#fff4e6', 0.5405], [1.27e10, 0.013, '#ffe0b8', 0.5405],
  [1.66e10, 0.013, '#ffc078', 0.5405], [1.9e10, 0.013, '#ff9a4a', 0.5405], [2.17e10, 0.013, '#d8501c', 0.5405],
  [2.33e10, 0.013, '#a83a10', 0.5405], [3e10, 0.013, '#200804', 0.5405], [4e10, 0.013, '#0a0302', 0.5405], [1e15, 0.013, '#000000', 0.5405]
];
/* the young Sun: [years ago, radius in today's Suns, colour]. Main-sequence rows are Bahcall, Pinsonneault &
   Basu 2001, Table 1. Before about 4.52 billion years ago the Sun had not yet settled onto the main sequence:
   it was a wider, cooler, orange young star (those rows are a model sketch, not a measurement). */
const SUN_PAST = [
  [0, 1.0, '#ffd977'], [5.7e8, 0.981, '#ffd977'], [1.57e9, 0.951, '#ffd876'], [2.57e9, 0.924, '#ffd774'], [3.57e9, 0.901, '#ffd672'],
  [4.52e9, 0.869, '#ffd470'], [4.555e9, 1.5, '#ffba66'], [4.567e9, 2.6, '#ffa055'], [4.6e9, 4.0, '#ff8a48']
];

const DEEP_PAST_INTRO = { tag: 'calc', title: 'Time runs backward', text: 'On this clock, each second usually rewinds about ten times further than the second before, all the way back to the beginning.' };
const DEEP_TODAY = { tag: 'meas', title: 'Today', text: 'You are here: 13.8 billion years after the Big Bang, on a planet 4.5 billion years old. To the left, the past is measured and reconstructed. To the right, everything is prediction.' };
const DEEP_PAST = [
  { year: 1969.55, tag: 'meas', title: 'First steps on the Moon',
    text: 'On 20 July 1969 Apollo 11 lands. For the first time, people stand on another world and look back at the Earth.' },
  { year: 1846.73, tag: 'meas', title: 'Neptune is found',
    text: 'On 23 September 1846 astronomers in Berlin found a new planet almost exactly where mathematics said it should be. Neptune\'s year is so long that it has gone round the Sun only a little more than once since then.' },
  { year: 1610.02, tag: 'meas', title: 'Galileo points a telescope up',
    text: 'In January 1610 Galileo saw four small points of light circling Jupiter. They were moons: the first clear evidence that not everything in the sky goes around the Earth.' },
  { id: 'sn1054', year: 1054.51, tag: 'meas', title: 'A star explodes in Taurus',
    text: 'On 4 July 1054 Chinese astronomers recorded a "guest star" bright enough to see in daylight for 23 days. Its wreckage is the Crab Nebula, and the light had already travelled about 6,000 years to reach them.' },
  { id: 'thuban', fn: 'thuban', tag: 'calc', title: 'A different North Star',
    text: 'Earth\'s axis wobbles like a spinning top once every 25,800 years. Around {bc} BC north pointed almost exactly at the faint star Thuban in the Dragon. It was still the North Star when Egypt\'s pyramids were built a few centuries later.' },
  { back: 2.1e4, tag: 'meas', title: 'The last ice age peaks',
    text: 'Ice sheets up to three kilometres thick cover Canada and northern Europe. So much water is locked up in ice that the sea is about 130 metres lower than today.' },
  { back: 8.05e4, tag: 'meas', title: 'A star passes close by',
    text: 'A dim red dwarf and its companion, now called Scholz\'s star, drifted through the outer edge of the Sun\'s comet cloud, about one light year away. It was far too faint for early humans to notice.' },
  { back: 3e5, tag: 'meas', title: 'The oldest known humans',
    text: 'The oldest known fossils of our own species, Homo sapiens, come from Jebel Irhoud in Morocco and are about 300,000 years old, give or take 34,000. Our species may be older still; these are simply the oldest bones found so far.' },
  { back: 2.5e6, tag: 'meas', title: 'Supernovae rain iron on Earth',
    text: 'One or more massive stars exploded a few hundred light years away. They left a rare radioactive iron, made inside such stars, in mud on the ocean floor and in Moon dust, where scientists found it. How many explosions there were, and where, comes from models.' },
  { id: 'betelborn', back: 9e6, tag: 'model', title: 'Betelgeuse is born',
    text: 'The red supergiant in Orion is only about eight to ten million years old, according to models of how such stars live. Massive stars burn fast: the first apes had been around for millions of years before it lit up.' },
  { id: 'kpg', back: 6.6e7, tag: 'meas', title: 'An asteroid ends the dinosaurs',
    text: 'A rock about ten kilometres wide hit what is now Mexico, leaving a crater 180 kilometres across. Three quarters of all species died out, including every dinosaur except the birds.' },
  { id: 'galyearago', fn: 'galyearAgo', tag: 'calc', title: 'One galactic year ago',
    text: 'The last time the Sun was at this point in its orbit around the galaxy, all the continents were joined in one land called Pangaea and the first dinosaurs had recently appeared.' },
  { back: 5.388e8, tag: 'meas', title: 'Animals burst into variety',
    text: 'The Cambrian explosion begins. Over the next twenty million years or so, most major groups of animals appear in the fossil record for the first time.' },
  { back: 7.17e8, tag: 'meas', title: 'Snowball Earth',
    text: 'Ice sheets reached the sea even near the equator, and the deep freeze lasted nearly 60 million years. The Moon was a little closer, and a day lasted about 22 hours.' },
  { back: 1.4e9, tag: 'meas', title: 'A day under 19 hours',
    text: 'Rhythms preserved in rocks of this age show that a day lasted about 18.7 hours and the Moon was about 43,000 kilometres closer. The tides the Moon raises have been slowing Earth\'s spin ever since.' },
  { back: 2.43e9, tag: 'meas', title: 'Earth\'s air gains oxygen',
    text: 'Tiny sea microbes had learned to make oxygen from sunlight and water, and around now it began to build up in the air for the first time. A day lasted only about 17 hours.' },
  { back: 3.48e9, tag: 'meas', title: 'The oldest signs of life',
    text: 'Layered mounds built by mats of microbes are preserved in 3.48-billion-year-old rocks in Western Australia. Life probably began earlier still, but older clues are fainter and scientists still argue about them.' },
  { id: 'moon', back: 4.5e9, tag: 'model', title: 'The Moon is born',
    text: 'A planet perhaps the size of Mars crashed into the young Earth, and the debris gathered into the Moon. Moon rocks date this to about 4.5 billion years ago. Models say the Moon began about sixteen times closer than today, and a day on Earth lasted five hours or less.' },
  { id: 'solar', back: 4.567e9, tag: 'meas', title: 'The Solar System begins',
    text: 'The first solid grains formed in the hot disc of gas and dust around the newborn Sun. We find them inside meteorites, and they give the Solar System\'s age: 4,567 million years, give or take a million or two.' },
  { id: 'cluster', back: 4.57e9, tag: 'model', title: 'The Sun\'s birth cluster',
    text: 'The Sun was almost certainly not born alone. It probably formed inside a collapsing cloud of gas and dust alongside a thousand or more sibling stars, which have since scattered around the Milky Way. None has been identified for certain.' },
  { id: 'accel', fn: 'accel', tag: 'calc', title: 'The expansion starts speeding up',
    text: 'For billions of years gravity had been slowing the expansion of space. About {gyr} billion years ago the push of dark energy won, and distances between galaxies began to grow faster and faster, as they still do. Hints that dark energy changes with time would shift this date.' },
  { back: 8e9, tag: 'meas', title: 'The Milky Way\'s thin disc',
    text: 'After its violent youth the Milky Way settled down. Gas collected into a thin, flat, spinning disc, and stars have kept forming there ever since, including, much later, the Sun.' },
  { back: 1.0e10, tag: 'meas', title: 'The Milky Way\'s last big merger (so far)',
    text: 'A dwarf galaxy, nicknamed the Gaia Sausage or Enceladus, crashed into the young Milky Way and was torn apart. Its stars still swing through our galaxy today on long, stretched orbits.' },
  { z: 1.9, tag: 'meas', title: 'Cosmic noon',
    text: 'Averaged over the universe, new stars were being born about nine times faster than today. Star formation has been winding down ever since.' },
  { z: 5.3, tag: 'meas', title: 'Starlight strips the hydrogen',
    text: 'Ultraviolet light from the first galaxies had been knocking the electrons off the hydrogen atoms that filled space. About 1.1 billion years after the Big Bang the last neutral patches were gone. Space had been see-through to ordinary light all along; now ultraviolet light could cross it too.' },
  { back: 1.3e10, tag: 'meas', title: 'The Milky Way\'s oldest stars',
    text: 'Our galaxy began to take shape. The oldest stars we can date in the Milky Way formed around now, give or take half a billion years, less than a billion years after the Big Bang.' },
  { z: 7.6, tag: 'meas', title: 'The first giant black holes',
    text: 'Black holes of a billion Suns are already shining as quasars, only about 700 million years after the Big Bang, and smaller ones are seen even earlier. How they grew so fast is not yet understood.' },
  { id: 'momz14', z: 14.44, tag: 'meas', title: 'The farthest galaxy yet seen',
    text: 'The most distant galaxy confirmed so far (the record as of October 2026), MoM-z14, shines from about 280 million years after the Big Bang. Its light has been stretched more than fifteen times on its way to the Webb telescope.' },
  { tc: 1.5e8, tag: 'model', title: 'Cosmic dawn: the first stars',
    text: 'Somewhere in the dark, between about 100 and 250 million years after the Big Bang, clouds of hydrogen and helium collapsed and lit up as the very first stars. They were probably huge, hot and short-lived, and they forged the first heavier elements such as carbon and oxygen. None has been seen directly yet.' },
  { fn: 'darkages', tag: 'calc', title: 'The cosmic dark ages',
    text: 'After the first glow faded, there were no stars at all. Ten million years in, the afterglow of the Big Bang had cooled to about {K} kelvin, roughly the temperature of boiling water, and it kept on cooling. For over a hundred million years the universe held only dark hydrogen and helium gas, slowly being pulled into clumps by the gravity of dark matter: an invisible material that outweighs ordinary matter five to one and whose nature is still unknown.' },
  { id: 'cmb', z: 1089.92, tag: 'meas', title: 'The first light breaks free',
    text: 'The universe cooled to about 3,000 kelvin, cool enough for electrons and nuclei to join into atoms. The glowing fog cleared over about 100,000 years and light could travel freely; we still see it today as the cosmic microwave background.' },
  { fn: 'equality', tag: 'calc', title: 'Matter overtakes light',
    text: 'Until now most of the universe\'s energy was in radiation: light plus neutrinos. As space stretched, radiation thinned out faster than matter, and from this point matter\'s gravity could start gathering the seeds of future galaxies.' },
  { tcSec: 180, tag: 'model', title: 'The first elements are forged',
    text: 'For a few minutes the whole universe was a nuclear furnace at a billion degrees. Protons and neutrons fused, leaving about three quarters hydrogen and one quarter helium by mass. The helium measured in ancient gas matches this prediction; the lithium does not, and nobody knows why.' },
  { tcSec: 1, tag: 'model', title: 'Neutrinos break free; the last antimatter vanishes',
    text: 'At about one second and ten billion degrees, ghostly particles called neutrinos stopped interacting and have streamed freely ever since. Over the next few minutes, electrons and their antimatter twins, positrons, destroyed each other, leaving a small surplus of electrons.' },
  { tcSec: 1e-4, tag: 'model', title: 'Matter wins, narrowly',
    text: 'As the universe cooled, protons and antiprotons destroyed each other in pairs. For every billion pairs, about one particle of matter was left over, and everything we see is made of those leftovers. Why there was any imbalance at all is one of the great unsolved questions.' },
  { tcSec: 2e-5, tag: 'model', title: 'Quarks lock into protons',
    text: 'Before this moment the universe was a soup of free quarks and gluons at two trillion degrees. As it cooled, the quarks were locked together in twos and threes; the threes that last are protons and neutrons. Most of the mass of everything you can touch comes from this binding energy.' },
  { tcSec: 1e-11, tag: 'model', title: 'Particles gain their mass',
    text: 'The Higgs field, which fills all of space, settled into the value it has today. Electromagnetism and the weak nuclear force, which had acted as one, went their separate ways, and particles such as electrons and quarks gained mass. This is about as far back as laboratory experiments have tested the physics.' },
  { tcSec: 1e-32, tag: 'spec', title: 'Inflation: a sudden stretch',
    text: 'The leading idea is that space ballooned unimaginably fast for a tiny fraction of a second, then filled with hot particles. It would explain why the universe looks so smooth and where the seeds of galaxies came from, but it is not proven, and its place on this clock is a convention: nobody knows when it happened.' },
  { id: 'begin', tcSec: 1e-36, tag: 'spec', title: 'Where known physics stops',
    text: 'Run the clock back further and our theories of gravity and quantum physics stop working together, by 10⁻⁴³ seconds at the latest. Nobody knows what happened at time zero, or whether there was a time zero at all.' }
];

