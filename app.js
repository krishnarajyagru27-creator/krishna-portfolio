(function(){
  const C = window.PORTFOLIO;
  const $ = s => document.querySelector(s);
  const L = (txt, cls='') => { const d=document.createElement('div'); d.className='term-line '+cls; d.textContent=txt; $('#termOut').appendChild(d); $('#termOut').scrollTop=$('#termOut').scrollHeight; return d; };
  const Lhtml = (html, cls='') => { const d=document.createElement('div'); d.className='term-line '+cls; d.innerHTML=html; $('#termOut').appendChild(d); $('#termOut').scrollTop=$('#termOut').scrollHeight; return d; };

  document.getElementById('statusText').textContent = C.status;
  document.getElementById('heroRole').textContent = C.role;
  document.getElementById('heroTagline').textContent = C.tagline;
  document.getElementById('heroGithub').href = C.github;
  document.getElementById('contactGithub').href = C.github;
  document.getElementById('contactEmail').textContent = C.email;
  document.getElementById('contactEmail').href = 'mailto:'+C.email;
  document.getElementById('contactMail').href = 'mailto:'+C.email+'?subject=Signal%20to%20Krishna';
  document.getElementById('year').textContent = new Date().getFullYear();

  const title = $('#heroTitle');
  [...C.name].forEach((ch,i)=>{
    const s=document.createElement('span'); s.textContent=ch; s.style.animation=`letterIn .7s ${i*.08}s both`; title.appendChild(s);
  });
  const dot=document.createElement('span'); dot.className='dot'; dot.textContent='.'; title.appendChild(dot);

  $('#interests').innerHTML = C.interests.map(i=>`<div class="interest"><span class="ico">${i.icon}</span><b>${i.name}</b><small>${i.note}</small></div>`).join('');

  $('#identityGrid').innerHTML = [
    ['Age', C.age + ' · just turned 18'],
    ['College', C.college],
    ['Course', C.course],
    ['Daily driver', C.distro],
    ['Location', 'Pune, India'],
    ['Vibe', 'Gamer · Coder · LARPer'],
    ['Study style', 'No theory, no deadlines · learn by building']
  ].map(([k,v])=>`<div class="id-item"><small>${k}</small><b>${v}</b></div>`).join('');

  $('#stats').innerHTML = C.stats.map(s=>`<div class="stat"><b>${s.value}</b><small>${s.label}</small></div>`).join('');
  $('#projects').innerHTML = C.projects.map((p,i)=>`
    <article class="project ${i%2?'flip':''} reveal">
      <div>
        <div class="project-kicker">${p.kicker}</div>
        <h3>${p.name}</h3>
        <p>${p.summary}</p>
        <ul class="bullets">${p.highlights.map(h=>`<li>${h}</li>`).join('')}</ul>
        <div class="tags">${p.tech.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
        <a class="btn primary" href="${p.url}" target="_blank" rel="noopener">view on github <span>↗</span></a>
      </div>
      <div class="project-visual">${p.screenshot
        ? `<img src="${p.screenshot}" alt="${p.alt}" loading="lazy">`
        : `<div class="visual-placeholder"><span class="big">$ genpass</span>xPT-1V7?YE!H=0nb920H\nDaisy-Yonder-Solar33-Baker\n\n<span style="color:var(--muted)">secure · simple · stdlib</span></div>`}
      </div>
    </article>`).join('');
  $('#skills').innerHTML = C.skills.map(s=>`
    <div class="skill reveal">
      <div class="skill-top"><b>${s.name}</b><span>${s.tag}</span></div>
      <div class="bar"><i data-level="${s.level}"></i></div>
      <small>${s.level}% · hands-on</small>
    </div>`).join('');
  $('#logbook').innerHTML = C.logbook.map(e=>`
    <div class="entry reveal"><div class="date">${e.date}</div><h3>${e.title}</h3><p>${e.text}</p></div>`).join('');

  const chips = ['help','about','interests','projects','skills','whoami','neofetch','scan','contact','theme','clear'];
  $('#chips').innerHTML = chips.map(c=>`<button class="chip" data-cmd="${c}">${c}</button>`).join('');
  $('#chips').addEventListener('click', e=>{ const b=e.target.closest('[data-cmd]'); if(!b)return; run(b.dataset.cmd); $('#termInput').focus(); });

  function run(input){
    const cmd = input.trim(); if(!cmd)return;
    L('krishna@signal-room:~$ '+cmd,'cmd');
    const c = cmd.toLowerCase();
    if(c==='help'||c==='?'){
      L('Available commands:','accent');
      ['help       show this list','about       who I am','projects    my shipped work','skills      what I build with',
       'whoami      quick identity','interests   gamer · coder · larper · curiosity',
       'ironman     what I am watching right now',
       'jarvis      my 15-attempt assistant saga',
       'neofetch    system-style card','scan        run a playful "signal scan"',
       'contact     how to reach me','theme       cycle signal color','open guard  open Linux Safety Guard',
       'open genpass open genpass','clear       clear the console'].forEach(x=>L('  '+x,'muted'));
    } else if(c==='about'||c==='cat about.txt'){
      C.about.forEach(x=>L(x));
    } else if(c==='whoami'){
      L(`${C.name}, ${C.age} · ${C.college} · ${C.course} · ${C.distro}`,'accent');
      L(C.vibe,'muted');
      L(C.studyMood,'muted');
      L('Currently: '+C.nowWatching,'accent');
    } else if(c==='projects'||c==='ls'){
      L('PROJECTS/','accent');
      C.projects.forEach(p=>L(`  ▸ ${p.name} — ${p.kicker}  →  ${p.url}`));
      L('Type "open guard", "open genpass" or "open jarvis" to jump to a repo.','muted');
    } else if(c==='skills'){
      L('STACK/','accent');
      C.skills.forEach(s=>L(`  ${s.name.padEnd(30,' ')} [${'█'.repeat(Math.round(s.level/10))}${'░'.repeat(10-Math.round(s.level/10))}] ${s.level}%`));
    } else if(c==='neofetch'){
      L('   ╔═══════════════════════════════════╗','accent');
      L(`   ║  ${(C.name+' · '+C.handle).padEnd(32,' ')}║`,'accent');
      L('   ║  ───────────────────────────────  ║','accent');
      L('   ║  OS: Arch Linux (daily driver)      ║');
      L('   ║  Study: FY BSc IT · Nowrosjee Wadia  ║');
      L('   ║  Age: 18                             ║');
      L('   ║  Role: '+C.role.slice(0,26).padEnd(26,' ')+'║');
      L('   ║  Stack: Python · Shell · Security  ║');
      L('   ║  Vibe: Gamer · Coder · LARPer      ║');
      L('   ║  Jarvis: 15 tries · 3 wins · crashes ║');
      L('   ║  Theory / assignments / deadlines:   ║');
      L('   ║  nope · learn by building            ║');
      L('   ║  Now: watching Iron Man             ║');
      L('   ║  Curious about everything (even    ║');
      L('   ║  the stuff that is not worth it)   ║');
      L('   ║  Status: '+C.status.padEnd(25,' ')+'║');
      L('   ╚═══════════════════════════════════╝','accent');
    } else if(c==='scan'){
      L('Running portfolio signal scan...','accent');
      let i=0;
      const steps=['[PASS] Plain-English explanations ....... ok','[PASS] Permission before fixes ........... ok',
        '[PASS] Open source & documented ......... ok','[PASS] No template, built by hand ........ ok',
        '[INFO] Star count ....................... up to you :)'];
      const timer=setInterval(()=>{
        if(i<steps.length){ L(steps[i++], i===steps.length?'accent':''); }
        else{ clearInterval(timer); L('Signal score: 100/100 (A) · all systems nominal','accent'); }
      },180);
    } else if(c==='interests'||c==='vibe'||c==='larper'||c==='gamer'){
      L('OFF THE CLOCK:','accent');
      C.interests.forEach(i=>L(`  ${i.icon}  ${i.name} — ${i.note}`));
    } else if(c==='ironman'||c==='iron man'||c==='stark'){
      L('   ▸ ▶ NOW WATCHING: Iron Man','accent');
      L('   ▸ ⚡ THE GOAT: Tony Stark','accent');
      L('   '+C.idol,'muted');
      L('   "I am Iron Man." — also the energy behind this build.','muted');
    } else if(c==='jarvis'||c==='assistant'){
      L('   ▸ JARVIS BUILD LOG','accent');
      L('   '+C.jarvis);
      L('   Every crash taught me something the tutorials never did.','muted');
      L('   Why I am stuck: I refuse to ship a cheap toy — I want a genuinely good system.','muted');
      L('   Status: still building. J.A.R.V.I.S. is not done until he sasses back.','accent');
    } else if(c==='contact'||c==='email'){
      L('Direct channel: '+C.email,'accent');
      L('GitHub: '+C.github,'muted');
    } else if(c==='theme'||c.startsWith('theme ')){
      const want=c.split(' ')[1]; cycleTheme(want);
    } else if(c==='open guard'||c==='open linux safety guard'){
      const g=C.projects.find(x=>x.id==='guard'); window.open(g.url,'_blank','noopener'); L('Opening Linux Safety Guard...','accent');
    } else if(c==='open genpass'){
      const gp=C.projects.find(x=>x.id==='genpass'); window.open(gp.url,'_blank','noopener'); L('Opening genpass...','accent');
    } else if(c==='open jarvis'){
      const j=C.projects.find(x=>x.id==='jarvis'); window.open(j.url,'_blank','noopener'); L('Opening Jarvis v1...','accent');
    } else if(c==='clear'){
      $('#termOut').innerHTML='';
    } else if(c==='sudo hire me'){
      L('Permission granted ✓ — let\'s talk: '+C.email,'accent');
    } else {
      L(`command not found: ${cmd}. Type "help" for commands.`,'err');
    }
  }
  $('#termForm').addEventListener('submit',e=>{ e.preventDefault(); const i=$('#termInput'); run(i.value); i.value=''; });
  L('Welcome to the Signal Room. Type "help" to begin.','accent');
  L('I build simple, understandable Linux security tools.','muted');
  L('');

  const themes=['emerald','amber','violet','ice'];
  function cycleTheme(name){
    const cur=document.body.dataset.theme;
    const next=name&&themes.includes(name)?name:themes[(themes.indexOf(cur)+1)%themes.length];
    document.body.dataset.theme=next;
    $('#themeName').textContent=next;
    L('Signal color switched to '+next,'accent');
    drawField();
  }
  $('#themeBtn').addEventListener('click',()=>cycleTheme());

  $('#copyEmail').addEventListener('click',async()=>{
    try{ await navigator.clipboard.writeText(C.email); $('#copyToast').textContent='copied ✓ '+C.email; }
    catch{ $('#copyToast').textContent=C.email; }
    setTimeout(()=>$('#copyToast').textContent='',4000);
  });

  const clock=()=>{ $('#clock').textContent=new Date().toTimeString().slice(0,8); };
  clock(); setInterval(clock,1000);

  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  const barIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.style.width=e.target.dataset.level+'%'; barIO.unobserve(e.target); } }),{threshold:.5});
  document.querySelectorAll('.bar i').forEach(el=>barIO.observe(el));

  const cur=$('#cursor');
  window.addEventListener('mousemove',e=>{ cur.style.left=e.clientX+'px'; cur.style.top=e.clientY+'px'; });
  document.querySelectorAll('a,button,input,.hero-title span').forEach(el=>{
    el.addEventListener('mouseenter',()=>cur.classList.add('big'));
    el.addEventListener('mouseleave',()=>cur.classList.remove('big'));
  });

  const canvas=$('#field'), ctx=canvas.getContext('2d');
  let W,H,stars=[],mx=0,my=0,accent='#42e3a4';
  function readAccent(){ accent=getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#42e3a4'; }
  function drawField(){
    readAccent();
    W=canvas.width=innerWidth*devicePixelRatio; H=canvas.height=innerHeight*devicePixelRatio;
    ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    W=innerWidth; H=innerHeight;
    stars=Array.from({length:Math.min(110,Math.floor(W*H/14000))},()=>({
      x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.5+.3,
      vx:(Math.random()-.5)*.25, vy:(Math.random()-.5)*.25, a:Math.random()*.5+.2
    }));
  }
  drawField();
  addEventListener('resize',drawField);
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;});
  function frame(){
    ctx.clearRect(0,0,W,H);
    const g=ctx.createRadialGradient(mx,my,0,mx,my,520);
    g.addColorStop(0,accent+'18'); g.addColorStop(1,'transparent');
    ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    ctx.strokeStyle=accent+'12'; ctx.lineWidth=1;
    for(let r=180;r<820;r+=160){
      ctx.beginPath(); ctx.arc(mx,my,r,0,Math.PI*2); ctx.stroke();
    }
    const ang=performance.now()/4200;
    ctx.strokeStyle=accent+'26'; ctx.beginPath();
    ctx.moveTo(mx,my); ctx.lineTo(mx+Math.cos(ang)*700,my+Math.sin(ang)*700); ctx.stroke();
    stars.forEach(s=>{
      s.x+=s.vx; s.y+=s.vy;
      if(s.x<0)s.x=W; if(s.x>W)s.x=0; if(s.y<0)s.y=H; if(s.y>H)s.y=0;
      const d=Math.hypot(s.x-mx,s.y-my);
      ctx.fillStyle=d<180?accent:'rgba(231,239,236,'+s.a+')';
      ctx.globalAlpha=d<180?0.9:s.a;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
    });
    ctx.globalAlpha=1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
