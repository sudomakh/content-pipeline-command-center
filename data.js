// Demo dataset modelled on a real solo multi-channel operation.
// No credentials, tokens, or private links — statuses and slots only.
const CHANNELS = [
  { name:"Jatsay — Superpower Hewan", handle:"@itsjatsay", niche:"Animal superpowers (ID)", cadence:"2/day", slots:["06:31","13:31"], next:"ep51 Tikus Kanguru", status:"scheduled", tokenDays:5, views7d:[420,510,380,640,590,720,680] },
  { name:"Tales In Sticks", handle:"@talesinsticks2604", niche:"Stickman history (EN)", cadence:"1/day", slots:["09:00"], next:"ep24 Great Emu War", status:"rendering", tokenDays:2, views7d:[210,260,240,310,290,350,330] },
  { name:"Ambativasi48", handle:"@ambativasi48", niche:"Stickman motivation (ID)", cadence:"2/day", slots:["08:00","17:00"], next:"Experiment pair B/A", status:"scheduled", tokenDays:6, views7d:[180,220,195,260,240,300,275] },
  { name:"Vin Makh", handle:"@vinmakh", niche:"News + esports clips", cadence:"3/day", slots:["07:00","10:07","17:11"], next:"Esports ep52", status:"live", tokenDays:1, views7d:[900,840,1020,960,1100,1050,1180] },
  { name:"Body Facts", handle:"@bodyfacts", niche:"Body & survival facts (EN)", cadence:"1/day", slots:["12:00"], next:"ep60", status:"scheduled", tokenDays:4, views7d:[150,170,160,190,205,180,215] },
  { name:"TOP SINGKO (Top 3)", handle:"@topsingko", niche:"Top-3 compilations", cadence:"1/day", slots:["11:00"], next:"Top 3 — daily topic", status:"live", tokenDays:6, views7d:[320,350,310,390,370,420,405] },
  { name:"Clipper Magang Dance", handle:"@clippermagang", niche:"Dance viral grid 2×2", cadence:"2/day", slots:["09:37","14:37"], next:"Afternoon grid", status:"queued", tokenDays:5, views7d:[610,580,660,640,700,730,690] },
  { name:"Vice City Clips Daily", handle:"@ViceCityClipsDailyAV", niche:"GTA 6 moments", cadence:"2 clips/day", slots:["06:35","19:30"], next:"Pivot clip pair", status:"rendering", tokenDays:1, views7d:[240,280,260,520,610,580,640] },
  { name:"MuscleMap 3D", handle:"@MuscleMap3DOfficial", niche:"3D anatomy form checks", cadence:"1/day", slots:["18:00"], next:"ep22 (pre-scheduled)", status:"scheduled", tokenDays:9, views7d:[130,145,140,160,155,170,165] },
  { name:"Amalanku Daily", handle:"@amalankudaily2604", niche:"Daily prayer", cadence:"1/day", slots:["05:30"], next:"ep12 needs manual slot", status:"blocked", tokenDays:9, views7d:[95,110,105,120,115,130,125] },
  { name:"Drama AI — Di Balik Janji Setia", handle:"@dramaberputar2604", niche:"AI live-action drama", cadence:"1/day", slots:["11:00"], next:"S2 Ep02 (awaiting order)", status:"queued", tokenDays:30, views7d:[480,520,560,610,590,650,700] },
];

const QUEUE = [
  { channel:"Amalanku Daily", title:"ep12 — daily prayer", slot:"05:30", platforms:"YT + FB", status:"blocked" },
  { channel:"Jatsay — Superpower Hewan", title:"ep51 Tikus Kanguru", slot:"06:31", platforms:"YT + FB", status:"scheduled" },
  { channel:"Vice City Clips Daily", title:"Pivot clip 1 — single moment", slot:"06:35", platforms:"YT + FB", status:"rendering" },
  { channel:"Vin Makh", title:"News reel — law & crime", slot:"07:00", platforms:"FB Page", status:"live" },
  { channel:"Ambativasi48", title:"Experiment cell B (morning)", slot:"08:00", platforms:"YT + FB", status:"scheduled" },
  { channel:"Tales In Sticks", title:"ep24 Great Emu War", slot:"09:00", platforms:"YT + FB", status:"rendering" },
  { channel:"TOP SINGKO (Top 3)", title:"Top 3 — today's topic", slot:"11:00", platforms:"YT + FB", status:"live" },
  { channel:"Drama AI — Di Balik Janji Setia", title:"S1 Ep04 (pre-scheduled)", slot:"11:00", platforms:"YT + FB", status:"scheduled" },
  { channel:"Jatsay — Superpower Hewan", title:"ep52 — afternoon slot", slot:"13:31", platforms:"YT + FB", status:"queued" },
  { channel:"Clipper Magang Dance", title:"Afternoon dance grid", slot:"14:37", platforms:"YT + FB", status:"queued" },
  { channel:"Ambativasi48", title:"Experiment cell A (evening)", slot:"17:00", platforms:"YT + FB", status:"scheduled" },
  { channel:"MuscleMap 3D", title:"ep22 form check", slot:"18:00", platforms:"YT + FB", status:"scheduled" },
];

const EXPERIMENTS = [
  { name:"Jatsay format A/B", day:2, total:7, gate:"Median views vs old format" },
  { name:"Tales hook rotation ep23–29", day:2, total:7, gate:"Readout day 10" },
  { name:"Ambativasi cells A5/B3/C3/D3", day:1, total:7, gate:"Verdict 30 Dec" },
  { name:"Vin Makh news V4", day:2, total:7, gate:"Baseline median 212 views" },
  { name:"Body Facts v2 ep59–72", day:2, total:14, gate:"≥150 median continue, <100 pivot" },
  { name:"Vice City pivot (2 clips/day)", day:2, total:14, gate:"≥3 clips >5,000 views + 10× median" },
];
