const creator = { name: "Featured Creator", style: "Lifestyle, beauty, and small-biz advocacy", bio: "EU-based creator known for authentic product narratives, educational reels, and high-intent audience engagement across short-form and mid-form video.", tags: ["Lifestyle", "Beauty", "Small Business", "How-To", "Storytelling"], reach: "1.2M+", engagement: "8% avg", collabs: "200+", platforms: ["TikTok", "Instagram", "YouTube"], highlights: ["4.1% CTR across 8-week IG story series", "2.6x CVR vs account average on TikTok spark ads", "Cross-industry partner: Beauty, F&B, Apps, Home"], };

const successStories = [ { industry: "Boutique Fashion Retailer", narrative: "Repositioned capsule collection with creator-led try-ons and live Q&A.", impact: ["+38% sales in 60 days", "2.4x ROAS", "+6.2k email subs"], details: ["3 short-form videos", "2 live streams", "Creator discount tracking"], }, { industry: "Healthy Snack Brand", narrative: "UGC-anchored education series across TikTok and Reels with recipe hooks.", impact: ["+72% DTC revenue", "+18k followers", "Repeat purchase +22%"], details: ["6-video content arc", "Spark ads", "Audience retargeting"], }, { industry: "Fintech App", narrative: "Explainer sequences and testimonial stitches to reduce signup friction.", impact: ["+12k trial signups", "CPA down 35%", "App Store CTR +29%"], details: ["4 sprints", "Creator A/B formats", "In-app onboarding alignment"], }, ];

const direct = { email: "youremail@example.com", whatsapp: "+00 000 000 000", whatsappLink: "https://wa.me/0000000000" };

function $(s, r = document) { return r.querySelector(s); }

// Hide nav and brand text when not within the hero section
function heroNavVisibility(){
  const hero = document.getElementById('inicio');
  if(!hero) return; // runs only on index
  const root = document.body;
  const io = new IntersectionObserver((entries)=>{
    const e = entries[0];
    // If hero is not intersecting (scrolled past), hide nav/text
    if(e && e.isIntersecting){
      root.classList.remove('nav-hidden');
    } else {
      root.classList.add('nav-hidden');
    }
  }, {threshold: 0.05});
  io.observe(hero);
}
function $$(s, r = document) { return [...r.querySelectorAll(s)]; }

function renderCreator(){ $("#creator-name").textContent = creator.name; $("#creator-style").textContent = creator.style; $("#creator-bio").textContent = creator.bio; const tags = creator.tags.map(t=>`<span class="chip">${t}</span>`).join(""); $("#creator-tags").innerHTML = tags; $("#kpi-reach").textContent = creator.reach; $("#kpi-engagement").textContent = creator.engagement; $("#kpi-collabs").textContent = creator.collabs; $("#creator-platforms").innerHTML = creator.platforms.map(p=>`<span class="tag">${p}</span>`).join(""); $("#creator-highlights").innerHTML = creator.highlights.map(h=>`<li>${h}</li>`).join(""); }

function renderStories(){ const grid = $("#stories-list"); grid.innerHTML = successStories.map(s=>`<article class="story reveal fade-up"><div class="industry">${s.industry}</div><h3>${s.narrative}</h3><div class="impact">${s.impact.map(i=>`<span class="badge-soft">${i}</span>`).join("")}</div><div class="chips">${s.details.map(d=>`<span class="chip">${d}</span>`).join("")}</div></article>`).join(""); }

function ioReveal(){ const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in-view"); io.unobserve(e.target); } }); },{threshold:0.2}); $$(".reveal").forEach(el=>io.observe(el)); }

function countUp(){ const els = $$(".num"); const io = new IntersectionObserver((entries)=>{ entries.forEach(e=>{ if(!e.isIntersecting) return; const el = e.target; const to = parseFloat(el.dataset.count); const decimals = parseInt(el.dataset.decimals||"0",10); const dur = 900; const start = performance.now(); function tick(now){ const p = Math.min((now-start)/dur,1); const val = to * p; el.textContent = decimals? val.toFixed(decimals) : Math.round(val).toString(); if(p<1) requestAnimationFrame(tick); } requestAnimationFrame(tick); io.unobserve(el); }); },{threshold:0.6}); els.forEach(el=>io.observe(el)); }

function navActive(){ const links = $$(".nav a").filter(a=>a.getAttribute("href")?.startsWith("#")); const sections = links.map(a=>$(a.getAttribute("href"))).filter(Boolean); if(sections.length === 0) return; function onScroll(){ const y = window.scrollY + 120; let current = sections[0].id; sections.forEach(sec=>{ if(sec && sec.offsetTop <= y) current = sec.id; }); links.forEach(a=>{ const id = a.getAttribute("href").slice(1); const match = id === current; a.classList.toggle("active", match); }); } window.addEventListener("scroll", onScroll, {passive:true}); onScroll(); }

function visualsParallax(){ const tiles = $$(".visual-tile"); const max = 10; tiles.forEach(tile=>{ const img = $("img", tile); if(!img) return; tile.addEventListener("mousemove", (e)=>{ const r = tile.getBoundingClientRect(); const nx = (e.clientX - r.left) / r.width; const ny = (e.clientY - r.top) / r.height; const x = (nx - 0.5) * 2; const y = (ny - 0.5) * 2; img.style.setProperty("--tx", (x*max).toFixed(2)+"px"); img.style.setProperty("--ty", (y*max).toFixed(2)+"px"); }, {passive:true}); tile.addEventListener("mouseleave", ()=>{ img.style.setProperty("--tx","0px"); img.style.setProperty("--ty","0px"); }); }); }

// Move only the logo block down slightly on scroll; nav remains fixed at top
function brandScroll(){
  const brand = document.querySelector('.site-header .brand');
  if(!brand) return;
  brand.style.willChange = 'transform';
  const max = 56; // px max drop
  const ratio = 0.35; // speed relative to scroll
  let raf = null;
  function update(){
    const y = Math.max(0, Math.min(max, window.scrollY * ratio));
    brand.style.transform = `translateY(${y}px)`;
    raf = null;
  }
  window.addEventListener('scroll', ()=>{
    if(raf) return; raf = requestAnimationFrame(update);
  }, {passive:true});
  update();
}

 function contactForm(){ const form = $("#contact-form"); const note = $("#form-note"); const emailEl = $("#direct-email"); const whatsappEl = $("#direct-whatsapp"); if(emailEl){ emailEl.textContent = direct.email; emailEl.href = `mailto:${direct.email}`; } if(whatsappEl){ whatsappEl.textContent = direct.whatsapp; whatsappEl.href = direct.whatsappLink; } if(!form) return; const submitBtn = form.querySelector('button[type="submit"]'); function syncValidity(){ if(submitBtn) submitBtn.disabled = !form.checkValidity(); } syncValidity(); form.addEventListener("input", syncValidity, true); form.addEventListener("change", syncValidity, true); form.addEventListener("submit", (e)=>{ const valid = form.checkValidity(); if(!valid){ e.preventDefault(); form.reportValidity(); return; } const isLocal = location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1"; if(!isLocal && form.hasAttribute("data-netlify")){ if(note) note.textContent = "Sending..."; return; } e.preventDefault(); if(note) note.textContent = "Sending..."; const data = new FormData(form); const obj = {}; for(const [k,v] of data.entries()){ obj[k]=v; } const fullName = (obj.first_name||obj.name||"") + (obj.last_name? " "+obj.last_name : ""); const email = obj.email||""; const phone = obj.phone||""; const company = obj.company||""; const campaign = obj.campaign||obj.subject||""; const sector = obj.sector||""; const message = obj.message||""; const subject = campaign? `Mora Media ${campaign}` : "Mora Media Nueva solicitud"; const lines = []; if(fullName.trim()) lines.push(`Nombre: ${fullName.trim()}`); if(email) lines.push(`Email: ${email}`); if(phone) lines.push(`Teléfono: ${phone}`); if(company) lines.push(`Empresa: ${company}`); if(sector) lines.push(`Sector: ${sector}`); if(campaign && campaign!==obj.subject) lines.push(`Campaña: ${campaign}`); lines.push(""); lines.push(message); const body = lines.join("\n"); const mailto = `mailto:${encodeURIComponent(direct.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; window.location.href = mailto; setTimeout(()=>{ if(note) note.textContent = "Thanks! We will get back to you within 24–48 hours."; form.reset(); syncValidity(); }, 500); }); }

 function thanksBanner(){ const url = new URL(window.location.href); if(url.searchParams.get("thanks")==="1"){ const note = $("#form-note"); if(note) note.textContent = "Thanks! We will get back to you within 24–48 hours."; } }

 function contactFormN8n(){
  const forms = document.querySelectorAll('form[data-webhook]');
  if(forms.length === 0) return;
  const note = document.getElementById('form-note');

  forms.forEach((form)=>{
    form.setAttribute('action', '#');
    form.removeAttribute('target');
    form.removeAttribute('data-netlify');

    const submitBtn = form.querySelector('button[type="submit"], #send-n8n');
    function syncValidity(){ if(submitBtn) submitBtn.disabled = !form.checkValidity(); }
    syncValidity();
    form.addEventListener('input', syncValidity, true);
    form.addEventListener('change', syncValidity, true);

    async function doSend(){
      if(!form.checkValidity()){ form.reportValidity(); return; }
      if(note) note.textContent = 'Enviando...';
      if(submitBtn) submitBtn.disabled = true;
      try{
        const data = new FormData(form);
        const url = form.getAttribute('data-webhook') || '';
        await fetch(url, { method: 'POST', body: data, mode: 'no-cors' });
        if(note) note.textContent = 'Enviado correctamente';
        form.reset();
      } catch(_){
        if(note) note.textContent = 'Hubo un error al enviar. Inténtalo de nuevo.';
      } finally {
        syncValidity();
        if(submitBtn) submitBtn.disabled = false;
      }
    }

    form.addEventListener('submit', (e)=>{ e.preventDefault(); doSend(); });

    const btn = form.querySelector('#send-n8n');
    if(btn){ btn.addEventListener('click', (e)=>{ e.preventDefault(); doSend(); }); }

    form.addEventListener('keydown', (e)=>{
      const tag = e.target && e.target.tagName;
      if(e.key === 'Enter' && tag !== 'TEXTAREA'){
        e.preventDefault();
        doSend();
      }
    });
  });
 }

function year(){ const y = new Date().getFullYear(); const el = document.getElementById("year"); if(el) el.textContent = y; }

 function chatWidget(){
  const btn = document.getElementById("chat-toggle");
  const panel = document.getElementById("chat-panel");
  const a = document.getElementById("chat-whatsapp");
  if(a) a.href = direct.whatsappLink;
  if(!btn || !panel) return;
  btn.addEventListener("click", ()=>{
    const open = panel.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  const widget = document.querySelector('.chat-widget');
  const footer = document.querySelector('.site-footer');
  if(widget && footer){
    let raf = null;
    function update(){
      const r = footer.getBoundingClientRect();
      const vp = window.innerHeight;
      const overlap = Math.max(0, vp - r.top);
      const base = 16;
      widget.style.bottom = (base + overlap) + 'px';
      raf = null;
    }
    function onScroll(){ if(raf) return; raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', onScroll, {passive:true});
    window.addEventListener('resize', onScroll);
    update();
  }
 }

 function init(){ ioReveal(); countUp(); navActive(); contactForm(); contactFormN8n(); thanksBanner(); chatWidget(); visualsParallax(); brandScroll(); heroNavVisibility(); year(); }

document.addEventListener("DOMContentLoaded", init);
