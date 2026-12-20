const $ = s => document.querySelector(s);
const STATUSES = ["queued","rendering","scheduled","live"];
let queue = JSON.parse(localStorage.getItem("cpcc-queue") || "null") || structuredClone(QUEUE);

function save(){ localStorage.setItem("cpcc-queue", JSON.stringify(queue)); }
function tokenClass(d){ return d<=2 ? "crit" : d<=5 ? "warn" : "ok"; }

function renderKPIs(){
  const live = queue.filter(q=>q.status==="live").length;
  const blocked = queue.filter(q=>q.status==="blocked").length;
  const expiring = CHANNELS.filter(c=>c.tokenDays<=2).length;
  const views = CHANNELS.reduce((a,c)=>a+c.views7d[6],0);
  $("#kpis").innerHTML = [
    ["Channels", CHANNELS.length, "YouTube + FB Page each"],
    ["Uploads today", queue.length, `${live} already live`],
    ["Blocked", blocked, blocked? "needs manual action":"all clear"],
    ["Tokens expiring ≤2d", expiring, "re-consent before they die"],
    ["Views yesterday", views.toLocaleString(), "across all channels"],
  ].map(([l,v,s])=>`<div class="kpi"><span>${l}</span><strong>${v}</strong><small>${s}</small></div>`).join("");
}

function renderTimeline(){
  const now = new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Jakarta"}));
  const mins = now.getHours()*60+now.getMinutes();
  const items = [...queue].sort((a,b)=>a.slot.localeCompare(b.slot));
  $("#schedule-count").textContent = items.length + " slots";
  $("#timeline").innerHTML = items.map(q=>{
    const [h,m]=q.slot.split(":").map(Number); const past = h*60+m < mins;
    return `<div class="slot ${past?"past":""}"><time>${q.slot}</time><div class="dot ${q.status}"></div>
      <div><strong>${q.channel}</strong><small>${q.title} · ${q.platforms}</small></div>
      <span class="pill ${q.status}">${q.status}</span></div>`;
  }).join("");
}

function renderWarnings(){
  const w = CHANNELS.filter(c=>c.tokenDays<=5).sort((a,b)=>a.tokenDays-b.tokenDays);
  $("#warnings").innerHTML = w.map(c=>`
    <div class="warn-row ${tokenClass(c.tokenDays)}">
      <strong>${c.name}</strong>
      <span>OAuth token dies in ~${c.tokenDays}d — send one consent link in its own chat.</span>
    </div>`).join("") +
    `<div class="warn-row crit"><strong>Amalanku Daily</strong><span>ep12/ep13 not uploaded — daily upload limit, schedule manually.</span></div>
     <div class="warn-row warn"><strong>Facebook Pages</strong><span>Uploads via Meta Business Suite only; verify Page identity before publish.</span></div>`;
}

function renderExperiments(){
  $("#experiments").innerHTML = EXPERIMENTS.map(e=>`
    <div class="exp"><div class="exp-head"><strong>${e.name}</strong><span>day ${e.day}/${e.total}</span></div>
    <div class="bar"><i style="width:${Math.round(e.day/e.total*100)}%"></i></div>
    <small>Gate: ${e.gate}</small></div>`).join("");
}

function sparkline(data){
  const max=Math.max(...data), min=Math.min(...data);
  const pts=data.map((v,i)=>`${i/(data.length-1)*100},${34-((v-min)/(max-min||1))*30}`).join(" ");
  return `<svg viewBox="0 0 100 36" preserveAspectRatio="none"><polyline points="${pts}"/></svg>`;
}

function renderChannels(){
  const q = $("#search").value.toLowerCase(), st = $("#filter-status").value;
  const list = CHANNELS.filter(c =>
    (!st || c.status===st) &&
    (!q || (c.name+" "+c.handle+" "+c.next).toLowerCase().includes(q)));
  $("#channels").innerHTML = list.length ? list.map(c=>`
    <article class="card">
      <div class="card-head"><strong>${c.name}</strong><span class="pill ${c.status}">${c.status}</span></div>
      <small>${c.handle} · ${c.niche}</small>
      <div class="meta"><span>⏰ ${c.slots.join(" · ")} WIB</span><span>${c.cadence}</span></div>
      <div class="meta"><span>Next: ${c.next}</span></div>
      ${sparkline(c.views7d)}
      <div class="meta"><span>Views 7d trend</span>
      <span class="token ${tokenClass(c.tokenDays)}">token ~${c.tokenDays}d</span></div>
    </article>`).join("")
    : `<p class="empty">No channels match that filter.</p>`;
}

function renderQueue(){
  $("#queue").innerHTML = [...queue].sort((a,b)=>a.slot.localeCompare(b.slot)).map(q=>{
    const i = queue.indexOf(q);
    return `<tr><td>${q.channel}</td><td>${q.title}</td><td>${q.slot}</td><td>${q.platforms}</td>
      <td><button class="pill btn-pill ${q.status}" data-i="${i}" title="Advance status">${q.status}</button></td></tr>`;
  }).join("");
  document.querySelectorAll(".btn-pill").forEach(b=>b.onclick=()=>{
    const q=queue[+b.dataset.i];
    if(q.status==="blocked"){ q.status="queued"; }
    else { const n=STATUSES.indexOf(q.status); if(n<STATUSES.length-1) q.status=STATUSES[n+1]; }
    save(); renderAll();
  });
}

function renderChart(){
  const totals = [0,1,2,3,4,5,6].map(d=>CHANNELS.reduce((a,c)=>a+c.views7d[d],0));
  const max=Math.max(...totals);
  $("#chart").innerHTML = totals.map((v,i)=>`
    <div class="col"><i style="height:${Math.round(v/max*100)}%"></i><small>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</small></div>`).join("");
}

function renderAll(){ renderKPIs(); renderTimeline(); renderWarnings(); renderExperiments(); renderChannels(); renderQueue(); renderChart(); }

$("#search").oninput = renderChannels;
$("#filter-status").onchange = renderChannels;
$("#f-channel").innerHTML = CHANNELS.map(c=>`<option>${c.name}</option>`).join("");
$("#add-form").onsubmit = e=>{
  e.preventDefault();
  queue.push({ channel:$("#f-channel").value, title:$("#f-title").value.trim(),
               slot:$("#f-slot").value, platforms:"YT + FB", status:"queued" });
  save(); e.target.reset(); $("#f-slot").value="09:00"; renderAll();
};

$("#btn-summary").onclick = ()=>{
  const today = new Date().toLocaleDateString("en-GB",{timeZone:"Asia/Jakarta",day:"numeric",month:"short",year:"numeric"});
  const lines = [...queue].sort((a,b)=>a.slot.localeCompare(b.slot))
    .map(q=>`- ${q.slot} WIB · ${q.channel} — ${q.title} [${q.status}] (${q.platforms})`);
  const warns = CHANNELS.filter(c=>c.tokenDays<=2)
    .map(c=>`- ⚠ ${c.name}: token dies in ~${c.tokenDays}d`);
  $("#report-date").textContent = today;
  $("#report-text").textContent =
`Daily channel report — ${today}\n\nUploads:\n${lines.join("\n")}\n\nWarnings:\n${warns.join("\n")||"- none"}\n\nExperiments running: ${EXPERIMENTS.length}`;
  $("#report-dialog").showModal();
};
$("#btn-close").onclick = ()=>$("#report-dialog").close();
$("#btn-copy").onclick = async e=>{
  await navigator.clipboard.writeText($("#report-text").textContent);
  e.target.textContent="Copied ✓"; setTimeout(()=>e.target.textContent="Copy report",1500);
};

setInterval(()=>{ $("#clock").textContent =
  new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Jakarta"}); },1000);
renderAll();
