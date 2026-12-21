const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const page = Number(document.body.dataset.page);
const paths = ['index','about','courses','gallery','blog','faq','contact'];
const titles = ['Home','About Us','Courses','Gallery','Blog','FAQ','Contact Us'];
const navIcons = ['fa-house','fa-circle-info','fa-book-open','fa-images','fa-newspaper','fa-circle-question','fa-envelope'];
const config = window.institute || {};

const arrow = '<i class="fa-solid fa-arrow-up-right-from-square" style="font-size:.82em" aria-hidden="true"></i>';
const logo = '<a class="brand" href="index.html" aria-label="Prisanavi Classes — Home"><img src="assets/mark.svg" alt="" width="46" height="29"><span class="brand-text"><span>Prisanavi</span><span>Classes</span></span></a>';
const links = paths.map((p,i)=>`<a href="${p}.html" ${page===i?'aria-current="page"':''}>${titles[i]}</a>`);
const drawerLinks = paths.map((p,i)=>`<a href="${p}.html" ${page===i?'aria-current="page"':''}><span class="d-label"><i class="fa-solid ${navIcons[i]}" aria-hidden="true"></i>${titles[i]}</span></a>`);
const button = (url,label,kind='outline',icon='')=>`<a class="pill ${kind}" href="${url}">${icon?`<i class="${icon}" aria-hidden="true"></i> `:''}${label} ${arrow}</a>`;
const photoSet = i => [640,1000,1600,2200].map(w=>`${mediaFiles[i]}&w=${w} ${w}w`).join(', ');
const photo = (i,alt='',load='lazy')=>`<img loading="${load}" decoding="async" src="${mediaFiles[i]}&w=1200" srcset="${photoSet(i)}" sizes="${load==='lazy'?'auto, (max-width:700px) 100vw, 60vw':'100vw'}" alt="${alt}">`;
const heading = (name,action='')=>`<div class="heading"><h2>${name}</h2>${action}</div>`;

function intro(title,desc,actions=''){
  return `<div class="intro"><div class="wrap">
    <div class="breadcrumb-line"><a href="index.html"><i class="fa-solid fa-house" aria-hidden="true"></i> Home</a><span>/</span><span>${titles[page]}</span></div>
    <h1>${title}</h1>
    <p>${desc}</p>
    ${actions?`<div class="intro-actions">${actions}</div>`:''}
  </div></div>`;
}

function featureRows(label,title,items,wrapBand=false){
  const inner=`<div class="wrap"><small>${label}</small><h2>${title}</h2><div class="steps">${items.map(([name,desc,action,icon],i)=>`<div>${icon?`<span class="icon-box"><i class="${icon}" aria-hidden="true"></i></span>`:`<span class="step-num">0${i+1}</span>`}<h3>${name}</h3><p>${desc}</p>${action||''}</div>`).join('')}</div></div>`;
  return wrapBand?`<section class="band band-mist">${inner}</section>`:`<section class="wrap"><small>${label}</small><h2>${title}</h2><div class="steps">${items.map(([name,desc,action,icon],i)=>`<div>${icon?`<span class="icon-box"><i class="${icon}" aria-hidden="true"></i></span>`:`<span class="step-num">0${i+1}</span>`}<h3>${name}</h3><p>${desc}</p>${action||''}</div>`).join('')}</div></section>`;
}

function pillarsBand(){
  const pIcons = ['fa-solid fa-chalkboard-user','fa-solid fa-book-open-reader','fa-solid fa-clipboard-check','fa-solid fa-comments'];
  return `<section class="band band-deep"><div class="wrap">
    <small><i class="fa-solid fa-layer-group" aria-hidden="true"></i> How learning works</small>
    <h2>Built around understanding, not shortcuts</h2>
    <p style="max-width:660px;margin-bottom:28px">Every batch combines live explanation, organised chapter material and regular practice so students can solve unfamiliar problems with confidence.</p>
    <div class="grid-4">${pillars.map(([name,desc],i)=>`<div class="pillar-card"><span class="pillar-num"><i class="${pIcons[i]}" aria-hidden="true"></i></span><h3>${name}</h3><p>${desc}</p></div>`).join('')}</div>
  </div></section>`;
}

function playBadge(){
  const available=/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+/.test((config.playStore||'').trim());
  const badge=`<div class="play"><svg viewBox="0 0 32 34" aria-hidden="true"><path fill="#41cbff" d="M2 2L18 17 2 32Z"/><path fill="#38d287" d="M2 2Q3 0 6 2L24 12 18 18Z"/><path fill="#ff4856" d="M2 32Q3 34 6 32L24 22 18 16Z"/><path fill="#ffcc32" d="M18 16L23 11.5 30 15Q33 17 30 19L23 22.5Z"/></svg><div><span>${available?'GET IT ON':'COMING SOON ON'}</span>Google Play</div></div>`;
  const withIcon=`<div class="play-wrap"><img class="app-icon" src="assets/app-icon.svg" alt="Prisanavi Classes app icon" width="43" height="43">${badge}</div>`;
  return available?`<a href="${encodeURI(config.playStore.trim())}" target="_blank" rel="noopener noreferrer">${withIcon}</a>`:withIcon;
}

// Header & Mobile Side Drawer
$('header').innerHTML = `<div class="wrap bar">
  ${logo}
  <nav aria-label="Main navigation">${links.slice(0,6).join('')}</nav>
  <div class="nav-right">
    <a class="nav-icon-btn" href="faq.html#faq-search" aria-label="Search FAQs" title="Search FAQs"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></a>
    ${button('contact.html','Contact Us','solid','fa-solid fa-paper-plane')}
    <button id="menu" aria-label="Open navigation menu" aria-controls="drawer" aria-expanded="false"><i></i><i></i><i></i></button>
  </div>
</div>
<dialog id="drawer" aria-label="Mobile navigation">
  <div class="drawer-head">${logo}<button class="closebox" aria-label="Close navigation menu"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>
  <nav class="drawer-nav" aria-label="Mobile links">${drawerLinks.join('')}</nav>
  <div class="drawer-foot">
    <p><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Physics, Chemistry &amp; Maths<br>Classes 9–12 · JEE Main · NEET</p>
    ${button('contact.html#admission','Admission form','solid','fa-solid fa-file-signature')}
  </div>
</dialog>`;

const headerEl = $('header');
const onScroll = () => headerEl.classList.toggle('scrolled', window.scrollY > 12);
window.addEventListener('scroll', onScroll, {passive:true});
onScroll();

const drawer = $('#drawer');
$('#menu').onclick = () => {
  drawer.showModal();
  $('#menu').setAttribute('aria-expanded','true');
};
drawer.onclose = () => $('#menu').setAttribute('aria-expanded','false');
drawer.onclick = e => {
  if(e.target === drawer || e.target.closest('.closebox')) drawer.close();
};

// Big Wireframe Footer
const inboxBanner = '';

$('footer').className = 'site-footer';
$('footer').innerHTML = `${inboxBanner}
  <div class="wrap foot-big">
    <div>
      ${logo}
      <p>Dedicated Physics, Chemistry &amp; Maths coaching for Classes 9–12, JEE Main and NEET—combining live interactive classes, structured study material and Daily Practice Papers.</p>
      <ul class="foot-contact">
        ${(config.phone||'').trim()?`<li><i class="fa-solid fa-phone" aria-hidden="true"></i><a href="tel:${config.phone.replace(/[^\d+]/g,'')}">${config.phone.trim()}</a></li>`:''}
        ${(config.email||'').trim()?`<li><i class="fa-solid fa-envelope" aria-hidden="true"></i><a href="mailto:${config.email.trim()}">${config.email.trim()}</a></li>`:''}
        ${(config.address||'').trim()?`<li><i class="fa-solid fa-location-dot" aria-hidden="true"></i><a href="contact.html#location">${config.address.trim()}</a></li>`:''}
      </ul>
      <span class="foot-icons-label">Quick Navigation</span>
      <div class="foot-icons">
        <a class="foot-icon-link" href="courses.html" title="Courses" aria-label="Courses"><i class="fa-solid fa-book-open" aria-hidden="true"></i></a>
        <a class="foot-icon-link" href="gallery.html" title="Gallery" aria-label="Gallery"><i class="fa-solid fa-images" aria-hidden="true"></i></a>
        <a class="foot-icon-link" href="blog.html" title="Blog" aria-label="Blog"><i class="fa-solid fa-newspaper" aria-hidden="true"></i></a>
        <a class="foot-icon-link" href="faq.html" title="FAQ" aria-label="FAQ"><i class="fa-solid fa-circle-question" aria-hidden="true"></i></a>
        <a class="foot-icon-link" href="contact.html#inquiry" title="General inquiry" aria-label="General inquiry"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>
        <a class="foot-icon-link" href="contact.html#admission" title="Admission form" aria-label="Admission form"><i class="fa-solid fa-file-signature" aria-hidden="true"></i></a>
      </div>
    </div>
    <div>
      <h3><i class="fa-solid fa-compass" aria-hidden="true"></i> About &amp; Info</h3>
      <a href="index.html">Home</a>
      <a href="about.html">About Us</a>
      <a href="about.html#programs">All Classes</a>
      <a href="about.html#materials">Study Material &amp; DPPs</a>
      <a href="about.html#method">How We Teach</a>
      <a href="faq.html">FAQ</a>
    </div>
    <div>
      <h3><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Courses</h3>
      ${courses.slice(0,7).map(([t],i)=>`<a href="courses.html#course-${i}">${t}</a>`).join('')}
    </div>
    <div>
      <h3><i class="fa-solid fa-school" aria-hidden="true"></i> Boards &amp; Prep</h3>
      <a href="courses.html#course-7">UP Board</a>
      <a href="courses.html#course-8">CBSE (NCERT)</a>
      <a href="courses.html#course-9">ICSE &amp; ISC</a>
      <a href="courses.html#compare">Compare Courses</a>
      <a href="index.html#sample-dpp">Sample DPP Quiz</a>
      <a href="gallery.html#speed">Physics Graph Lab</a>
    </div>
    <div>
      <h3><i class="fa-solid fa-folder-open" aria-hidden="true"></i> Resources &amp; Forms</h3>
      <a href="blog.html">Study Blog</a>
      <a href="blog.html#blog-filters">All Study Guides</a>
      <a href="gallery.html">Visual Gallery</a>
      <a href="contact.html#inquiry">General Inquiry</a>
      <a href="contact.html#admission">Admission Form</a>
      <a href="contact.html#location">Map &amp; Location</a>
    </div>
  </div>
  <div class="wrap foot-meta-strip">
    <div class="foot-meta-tags">
      <span><i class="fa-solid fa-atom" aria-hidden="true"></i> Physics</span>
      <span><i class="fa-solid fa-flask" aria-hidden="true"></i> Chemistry</span>
      <span><i class="fa-solid fa-square-root-variable" aria-hidden="true"></i> Maths</span>
      <span><i class="fa-solid fa-video" aria-hidden="true"></i> Live Classes</span>
      <span><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> Daily Practice Papers</span>
    </div>
    <span class="foot-app"><img class="app-icon" src="assets/app-icon.svg" alt="" width="34" height="34"><span><small>Prisanavi Classes app</small>Coming soon on Google Play</span></span>
  </div>
  <div class="base"><div class="wrap">
    <span>© ${new Date().getFullYear()} Prisanavi Classes. All rights reserved.</span>
    <div class="base-links">
      <a href="about.html">About</a>
      <a href="courses.html">Courses</a>
      <a href="contact.html">Contact &amp; Admission</a>
      <a href="#main"><i class="fa-solid fa-arrow-up" aria-hidden="true"></i> Back to top</a>
    </div>
  </div></div>`;

const quickAsk = $('#quick-ask');
if(quickAsk){
  quickAsk.onsubmit = e => {
    e.preventDefault();
    const val = $('#quick-ask-input').value.trim();
    location.href = val ? `contact.html?note=${encodeURIComponent(val)}#inquiry` : 'contact.html#inquiry';
  };
}

// Modal Viewer
const viewer = $('#viewer');
let currentImageIndex = null;
function openViewer(content, imageIndex=null){
  currentImageIndex = imageIndex;
  viewer.innerHTML = '<button class="closebox" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' + content;
  if(!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
  viewer.querySelector('button').focus();
}
viewer.onclick = e => {
  if(e.target === viewer || e.target.closest('.closebox')) viewer.close();
};
viewer.onclose = () => {
  currentImageIndex = null;
  if(/^#course-/.test(location.hash)) history.replaceState(null,'',location.pathname+location.search);
};
document.addEventListener('keydown', e => {
  if(!viewer.open || currentImageIndex === null) return;
  if(e.key === 'ArrowRight') showImage((currentImageIndex + 1) % scenes.length);
  if(e.key === 'ArrowLeft') showImage((currentImageIndex + scenes.length - 1) % scenes.length);
});

function showCourse(i){
  const [title,sub,img,desc,example,badge,tags] = courses[i];
  openViewer(`<article>
    ${photo(img,title)}
    <small><i class="fa-solid fa-tag" aria-hidden="true"></i> ${badge} · ${sub}</small>
    <h2>${title}</h2>
    <p>${desc}</p>
    <div class="modal-chips">${tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div>
    <h3><i class="fa-solid fa-pen-to-square" style="color:var(--green);margin-right:8px" aria-hidden="true"></i>Try a practice task</h3>
    <p>${example}</p>
    ${button('contact.html?course='+i+'#admission','Request admission','solid','fa-solid fa-file-signature')}
  </article>`);
}

function showStory(i){
  const [tag,title,img,lead,...body] = stories[i];
  openViewer(`<article>
    ${photo(img,title)}
    <small><i class="fa-solid fa-bookmark" aria-hidden="true"></i> ${tag} · ${readingTimes[i]||'3 min read'}</small>
    <h2>${title}</h2>
    <p style="font-size:17px;color:var(--ink)">${lead}</p>
    ${body.map((s,idx)=>idx%2?`<p>${s}</p>`:`<h3>${s}</h3>`).join('')}
  </article>`);
}

function showImage(i){
  const [t,d,cat] = scenes[i];
  openViewer(`<figure>
    ${photo(i,d)}
    <figcaption>
      <button data-image="${(i+scenes.length-1)%scenes.length}" aria-label="Previous image"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i></button>
      <div style="text-align:center"><div>${t}</div><small style="margin:2px 0 0;color:var(--muted)">${cat} · ${i+1} / ${scenes.length}</small></div>
      <button data-image="${(i+1)%scenes.length}" aria-label="Next image"><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
    </figcaption>
  </figure>`, i);
}

// Filters helper
const filters = (names,id='') => `<div class="filters" ${id?`data-filter-group="${id}"`:''}>${names.map((n,i)=>`<button type="button" aria-pressed="${!i}">${n}</button>`).join('')}</div><select class="form-select compact" aria-label="Filter results">${names.map(n=>`<option>${n}</option>`).join('')}</select>`;
function bindFilters(render){
  const select = $('.compact');
  const buttons = $$('.filters button');
  function choose(i){
    select.selectedIndex = i;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    render(select.value);
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i));
  select.onchange=()=>choose(select.selectedIndex);
  choose(0);
}

// Shared Blocks
const questions = list => list.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
const faqBlock = () => `<section class="wrap">${heading('Common questions',button('faq.html','All FAQs','outline','fa-solid fa-circle-question'))}${questions(Object.values(answers).map(group=>group[0]))}</section>`;
const live = () => `<section class="wrap split" id="live">
  <div>
    <small><i class="fa-solid fa-video" aria-hidden="true"></i> Learning at Prisanavi</small>
    <h2>Inside a live class</h2>
    <p>Follow a teacher through a worked example, then try a similar question on your own. Ask about the exact step where you got stuck while the problem is still on the board.</p>
    <p>Use the chapter notes and Daily Practice Paper (DPP) after class to check what you can solve independently.</p>
    ${button('about.html#method','How we teach','outline','fa-solid fa-chalkboard-user')}
  </div>
  ${photo(3,'Student attending a Maths class online')}
</section>`;

const catalog = (home=false) => `<section class="wrap catalog ${home?'popular':''}">
  <h2>${home?'Popular Courses':'Find your course'}</h2>
  ${filters([...(home?[]:['All']),...Object.keys(groups)])}
  ${home?button('courses.html','Explore all courses','outline','fa-solid fa-compass'):''}
  <div id="cards" aria-live="polite"></div>
</section>`;

function setupCourses(){
  bindFilters(name=>{
    const indices = groups[name] || courses.map((_,i)=>i);
    $('#cards').innerHTML = indices.map(i=>{
      const [t,s,img,d,ex,badge,tags] = courses[i];
      return `<button type="button" class="tile" data-course="${i}">
        <div class="tile-media">${photo(img,t)}${page?`<span class="badge-tag">${badge}</span>`:''}</div>
        <h3>${t}</h3>
        <span>${s}</span>
        ${page?`<p>${d}</p><div class="chip-row">${tags.slice(0,2).map(tag=>`<span class="chip">${tag}</span>`).join('')}</div><b>View details ${arrow}</b>`:''}
      </button>`;
    }).join('');
    $('#cards').scrollLeft = 0;
  });
  function deepLink(){
    const match = location.hash.match(/^#course-([0-9]+)$/);
    if(match && courses[+match[1]]) showCourse(+match[1]);
  }
  window.addEventListener('hashchange',deepLink);
  deepLink();
}

const story = ([tag,title,img,lead],i) => `<button type="button" class="story" data-story="${i}">
  ${photo(img,title)}
  <div>
    <div class="story-meta"><small>${tag}</small><span class="read-time"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${readingTimes[i]||'3 min read'}</span></div>
    <h3>${title}</h3>
    ${i===0 || page?`<p>${lead}</p>`:''}
  </div>
</button>`;

const highlightItems = [
  [3,'Live Interactive Classes','Classes 9–12 · JEE & NEET','Clear Explanations Before Shortcuts','Every topic starts with a clear visual diagram and worked example so students understand why a formula works before solving timed questions under exam pressure.'],
  [9,'Study Material & DPPs','Daily Practice Routine','Turn Every Lesson Into Independent Skill','Short Daily Practice Papers (DPPs) paired with organised chapter notes help students spot concept gaps early and bring exact doubts to the very next live class.'],
  [1,'Board & Entrance Focus','UP Board · CBSE · ICSE / ISC','Balanced School & Competitive Prep','Regular classes match textbook chapter order for neat written derivations, while crash courses build speed and option elimination across mixed question sets.']
];

function highlightsShowcase(){
  return `<section class="wrap" id="highlights">
    <div class="heading"><h2>Learning Highlights</h2>${button('about.html','Explore our method','outline','fa-solid fa-circle-info')}</div>
    <div class="highlights-showcase">
      <div class="hl-card" aria-live="polite">
        <div class="hl-author">
          <span class="hl-avatar" id="hl-icon">${photo(highlightItems[0][0],highlightItems[0][1])}</span>
          <div><strong id="hl-title">${highlightItems[0][1]}</strong><span id="hl-sub">${highlightItems[0][2]}</span></div>
        </div>
        <div class="hl-stars" aria-hidden="true"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
        <h3 id="hl-heading">${highlightItems[0][3]}</h3>
        <p id="hl-desc">${highlightItems[0][4]}</p>
        <div class="hl-dots" role="tablist" aria-label="Switch highlight">
          ${highlightItems.map((it,i)=>`<button type="button" data-hl="${i}" aria-pressed="${!i}" aria-label="Show ${it[1]}"></button>`).join('')}
        </div>
      </div>
      <div>
        <div class="hl-media-tall">${photo(10,'Students in class with a projected digital screen')}</div>
        <div class="hl-caption">Structured Classroom &amp; Live Boards<span>Visual step-by-step problem solving in PCM</span></div>
      </div>
      <div class="hl-col-right">
        <div>
          <div class="hl-media-short">
            ${photo(9,'Handwritten study notes with highlighters')}
            <button type="button" class="hl-play-overlay" data-image="9" aria-label="Preview study material and DPPs"><span><i class="fa-solid fa-play" aria-hidden="true"></i></span></button>
          </div>
          <div class="hl-caption">Study Material &amp; DPPs<span>Click to preview our practice setup</span></div>
          <div class="hl-right-cta">${button('gallery.html','See more highlights','outline','fa-solid fa-images')}</div>
        </div>
      </div>
    </div>
  </section>`;
}

function studyCheck(){
  const problems=[
    ['Physics','A ball travels 24 m in 6 seconds. What is its average speed?',['4 m/s','18 m/s','144 m/s'],0,'Divide total distance by elapsed time. 24 m ÷ 6 s = 4 m/s.'],
    ['Chemistry','How many oxygen atoms are represented by 3CO₂?',['2','3','6'],2,'Each CO₂ molecule contains two oxygen atoms. Three molecules contain 3 × 2 = 6.'],
    ['Maths','If 3x + 7 = 22, what is x?',['3','5','9'],1,'Subtract 7 from both sides to get 3x = 15. Divide by 3 and check that 3 × 5 + 7 = 22.']
  ];
  return `<section class="practice" id="sample-dpp"><div class="wrap">
    <small><i class="fa-solid fa-clipboard-list" aria-hidden="true"></i> Sample Daily Practice Paper</small>
    <h2>Try three quick questions</h2>
    <p style="max-width:640px">Test how a DPP works—select an answer to check your reasoning and view a short worked hint.</p>
    <div class="steps">${problems.map(([name,q,opts,correct,hint])=>`<div class="problem" data-answer="${correct}">
      <small>${name}</small>
      <h3>${q}</h3>
      <div class="choices">${opts.map(o=>`<button type="button" aria-pressed="false">${o}</button>`).join('')}</div>
      <output aria-live="polite"></output>
      <p hidden>${hint}</p>
    </div>`).join('')}</div>
  </div></section>`;
}

function homeExtraSections(){
  const ready = /^[1-9]\d{7,14}$/.test((config.whatsapp || '').replace(/\D/g, ''));
  const addr = (config.address || '').trim();
  const timings = (config.timings || '').trim();
  const landmark = (config.landmark || '').trim();

  return `
  <section class="ref-sec ref-alt" id="why-us" aria-labelledby="why-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="why-title">Why Choose Us</h2><p>A trusted choice for focused, effective and result-oriented preparation.</p></div>
      <div class="ref-grid-3">
        <div class="ref-card"><h3><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> Expert Faculty</h3><p>Learn from dedicated teachers who explain every concept visually and step by step.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-award" aria-hidden="true"></i> Faculty with 20+ Years</h3><p>Our teachers bring over two decades of experience, having guided 5,000+ students and 100+ toppers across boards and entrance exams.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-layer-group" aria-hidden="true"></i> Structured Learning</h3><p>Well-planned chapter sequence aligned with UP Board, CBSE and ICSE / ISC textbooks.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-user-check" aria-hidden="true"></i> Personal Attention</h3><p>Dedicated doubt support so every student fixes the exact step where they got stuck.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> Regular Practice (DPPs)</h3><p>Daily Practice Papers, chapter notes and timed mixed sets for exam readiness.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-video" aria-hidden="true"></i> Live Classes on App</h3><p>Interactive live classes, study material and revision updates on our forthcoming app.</p></div>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="faculty" aria-labelledby="faculty-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="faculty-title">Our Expert Faculty</h2><p>A dedicated team of subject educators committed to conceptual clarity.</p></div>
      <div class="ref-faculty-grid">
        <div class="ref-faculty-card">
          <div class="ref-faculty-img">${photo(1,'Physics Faculty explaining a graph on a digital board')}</div>
          <h3>Physics Faculty</h3>
          <span>Mechanics, Optics, Electricity &amp; Crash Courses</span>
        </div>
        <div class="ref-faculty-card">
          <div class="ref-faculty-img">${photo(11,'Chemistry Faculty teaching on a digital screen')}</div>
          <h3>Chemistry Faculty</h3>
          <span>Physical, Organic &amp; Inorganic Chemistry</span>
        </div>
        <div class="ref-faculty-card">
          <div class="ref-faculty-img">${photo(3,'Mathematics Faculty teaching calculus in a live class')}</div>
          <h3>Mathematics Faculty</h3>
          <span>Algebra, Geometry, Trigonometry &amp; Calculus</span>
        </div>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="results" aria-labelledby="results-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="results-title">Our Toppers &amp; Results</h2><p>Consistent academic focus and strong performances across school and entrance exams.</p></div>
      <div class="ref-results-grid">
        <div class="ref-result-card"><strong>5,000+</strong><span>Students Trained</span></div>
        <div class="ref-result-card"><strong>100+</strong><span>Toppers &amp; Merit Holders</span></div>
        <div class="ref-result-card"><strong>20+ Yrs</strong><span>Faculty Experience</span></div>
        <div class="ref-result-card"><strong>9–12</strong><span>Boards, JEE &amp; NEET</span></div>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="batches" aria-labelledby="batches-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="batches-title">Upcoming Batches</h2><p>Choose your class or target exam and request the latest start date and timings.</p></div>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>
              <th>Course / Batch</th>
              <th>Class / Exam</th>
              <th>Subjects</th>
              <th>Mode</th>
              <th>Timings</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>Foundation Batch</strong></td><td>Classes 9 &amp; 10</td><td>Science (P/C) &amp; Maths</td><td>Live / Offline</td><td>Ask via form</td><td><a class="ref-enroll-btn" href="contact.html?course=3#admission">Enroll Now</a></td></tr>
            <tr><td><strong>Board Booster</strong></td><td>Classes 11 &amp; 12</td><td>Physics, Chemistry &amp; Maths</td><td>Live / Offline</td><td>Ask via form</td><td><a class="ref-enroll-btn" href="contact.html?course=6#admission">Enroll Now</a></td></tr>
            <tr><td><strong>JEE Main Crash</strong></td><td>JEE Aspirants</td><td>Physics, Chemistry &amp; Maths</td><td>Live / App</td><td>Ask via form</td><td><a class="ref-enroll-btn" href="contact.html?course=0#admission">Enroll Now</a></td></tr>
            <tr><td><strong>NEET Crash Course</strong></td><td>NEET Aspirants</td><td>Physics &amp; Chemistry</td><td>Live / App</td><td>Ask via form</td><td><a class="ref-enroll-btn" href="contact.html?course=1#admission">Enroll Now</a></td></tr>
            <tr><td><strong>Physics Crash</strong></td><td>Classes 11 &amp; 12</td><td>Complete Physics Revision</td><td>Live / App</td><td>Ask via form</td><td><a class="ref-enroll-btn" href="contact.html?course=2#admission">Enroll Now</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="home-gallery" aria-labelledby="hg-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="hg-title">Coaching Gallery</h2><p>A glimpse of classrooms, live lessons, study material and collaborative learning.</p></div>
      <div class="ref-gallery-grid">
        <button type="button" class="ref-gal-item" data-image="10" aria-label="View classroom photo">${photo(10,'Students in class with a projected digital screen')}</button>
        <button type="button" class="ref-gal-item" data-image="12" aria-label="View students studying Maths">${photo(12,'Students studying together around a table')}</button>
        <button type="button" class="ref-gal-item" data-image="9" aria-label="View study material and DPPs">${photo(9,'Handwritten study notes with highlighters')}</button>
        <button type="button" class="ref-gal-item" data-image="8" aria-label="View chemistry study setup">${photo(8,'Chemistry lab glassware')}</button>
      </div>
      <div class="ref-center-cta"><a class="co-btn" href="gallery.html">View Full Gallery <i class="fa-solid fa-arrow-right" style="margin-left:6px" aria-hidden="true"></i></a></div>
    </div>
  </section>

  <section class="ref-sec" id="testimonials" aria-labelledby="test-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="test-title">Student &amp; Parent Feedback</h2><p>What students and families value most about our teaching approach.</p></div>
      <div class="ref-test-grid">
        <blockquote class="ref-quote">
          <i class="fa-solid fa-quote-left" aria-hidden="true"></i>
          <p>Visual explanations and Daily Practice Papers made Physics and Maths much clearer before board exams. Solving doubts right in class helped build real confidence.</p>
          <footer>— Student, Class 12 PCM</footer>
        </blockquote>
        <blockquote class="ref-quote">
          <i class="fa-solid fa-quote-left" aria-hidden="true"></i>
          <p>A disciplined, supportive environment with regular practice and clear guidance across UP Board, CBSE and competitive exam preparation.</p>
          <footer>— Parent</footer>
        </blockquote>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="home-enquiry" aria-labelledby="he-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="he-title">Admission Enquiry</h2><p>Interested in joining Prisanavi Classes? Share your details to request batch info.</p></div>
      <form class="ref-enquiry-form" id="home-enq-form" novalidate>
        <div class="ref-enq-row">
          <label>Name <span class="req">*</span><input class="form-control" name="Name" required minlength="2" maxlength="70" placeholder="Enter your name" autocomplete="name"></label>
          <label>Mobile <span class="req">*</span><input class="form-control" name="Mobile" required type="tel" maxlength="16" placeholder="10-digit mobile number" autocomplete="tel"></label>
          <label>Class / Board<select class="form-select" name="Class"><option value="Class 9">Class 9</option><option value="Class 10">Class 10</option><option value="Class 11">Class 11</option><option value="Class 12">Class 12</option><option value="JEE / NEET">JEE / NEET</option></select></label>
          <label>Course <span class="req">*</span><select class="form-select" name="Course" required><option value="">Select Course</option>${courses.map(([t])=>`<option>${t}</option>`).join('')}</select></label>
        </div>
        <div class="ref-enq-actions">
          <button type="submit" class="about-brief-btn">Submit Enquiry</button>
        </div>
        <p class="ref-enq-note" id="home-enq-status" role="status">${ready
          ? ''
          : 'Setup needed — configure the institute WhatsApp number in config.js to route inquiries.'}</p>
      </form>
    </div>
  </section>

  <section class="ref-sec" id="announcements" aria-labelledby="ann-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="ann-title">Latest News &amp; Announcements</h2><p>Stay updated with new batches, study resources and app launch updates.</p></div>
      <div class="ref-grid-3">
        <div class="ref-card">
          <small><img class="app-icon app-icon-xs" src="assets/app-icon.svg" alt="" width="22" height="22"> App Update</small>
          <h3>Prisanavi App Coming Soon</h3>
          <p>Live classes, chapter notes and Daily Practice Papers will soon be available on Google Play Store.</p>
        </div>
        <div class="ref-card">
          <small><i class="fa-solid fa-bullhorn" aria-hidden="true"></i> Admissions</small>
          <h3>Admissions Open</h3>
          <p>Enquiry is open for Classes 9–12, UP Board, CBSE, ICSE/ISC, JEE Main, NEET and Physics crash courses.</p>
        </div>
        <div class="ref-card">
          <small><i class="fa-solid fa-book-open" aria-hidden="true"></i> Resources</small>
          <h3>New Study Guides on Blog</h3>
          <p>Read step-by-step worked examples in Physics, Chemistry and Maths to sharpen revision habits.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="home-faq" aria-labelledby="hf-title">
    <div class="wrap ref-faq-wrap">
      <div class="ref-head"><h2 id="hf-title">Frequently Asked Questions</h2><p>Quick answers to common questions about classes, subjects and admissions.</p></div>
      <div class="ref-faq-box">
        ${questions(Object.values(answers).map(group=>group[0]))}
      </div>
      <div class="ref-center-cta"><a class="co-btn" href="faq.html">View All FAQs</a></div>
    </div>
  </section>

  <section class="ref-sec" id="home-location" aria-labelledby="hl-loc-title">
    <div class="wrap">
      <div class="ref-head"><h2 id="hl-loc-title">Contact &amp; Location</h2><p>Visit the institute in Malhaur, Lucknow, or reach us on call and WhatsApp.</p></div>
      <div class="location-grid">
        <div class="location-card">
          <div class="loc-row">
            <small><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Institute Address</small>
            <p class="${addr?'':'is-empty'}">${addr || 'Setup needed — add institute address in config.js.'}</p>
          </div>
          <div class="loc-row">
            <small><i class="fa-solid fa-signs-post" aria-hidden="true"></i> Landmark / Directions</small>
            <p class="${landmark?'':'is-empty'}">${landmark || 'Optional — add landmark in config.js.'}</p>
          </div>
          ${timings ? `<div class="loc-row">
            <small><i class="fa-solid fa-clock" aria-hidden="true"></i> Timings</small>
            <p>${timings}</p>
          </div>` : ''}
          ${(config.phone||'').trim() ? `<div class="loc-row">
            <small><i class="fa-solid fa-phone" aria-hidden="true"></i> Call / WhatsApp</small>
            <p><a href="tel:${config.phone.replace(/[^\d+]/g,'')}">${config.phone.trim()}</a></p>
          </div>` : ''}
          ${(config.email||'').trim() ? `<div class="loc-row">
            <small><i class="fa-solid fa-envelope" aria-hidden="true"></i> Email</small>
            <p><a href="mailto:${config.email.trim()}">${config.email.trim()}</a></p>
          </div>` : ''}
          <a class="about-brief-btn" href="contact.html#admission" style="align-self:flex-start">Open Full Contact &amp; Admission Page</a>
        </div>
        <div class="map-card">
          ${addr
            ? `<iframe title="Prisanavi Classes location on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent((config.mapQuery||'').trim()||addr)}&amp;z=17&amp;output=embed"></iframe>`
            : `<div class="mapempty"><div class="mapempty-inner">
                <div class="mapempty-icon" aria-hidden="true"><i class="fa-solid fa-map-location-dot" style="color:var(--green)"></i></div>
                <h3>Map setup needed</h3>
                <p>Google Maps will display here automatically once the address is added to <code>config.js</code>.</p>
              </div></div>`}
        </div>
      </div>
    </div>
  </section>`;
}

// Page Builders
function home(){
  const available=/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+/.test((config.playStore||'').trim());
  const heroSlides = [
    [11,'Chemistry Faculty','Molecular concepts'],
    [0,'Focused Practice','Daily papers'],
    [1,'Physics Faculty','Board & numericals'],
    [12,'Peer Problem Solving','Maths study group'],
    [3,'Live Online Classes','Learn from home'],
    [2,'Concept Discussions','Classes 9–12'],
    [10,'Sunlit Classrooms','Visual teaching']
  ];
  const renderSlides = (dup=false) => heroSlides.map(([imgIdx,label,sub],i)=>`<button type="button" class="hs-card hs-v${i}" data-image="${imgIdx}" ${dup?'aria-hidden="true" tabindex="-1"':`aria-label="Preview ${label}: ${sub}"`}>
      ${photo(imgIdx,label,'eager')}
      <span class="hs-label"><strong>${label}</strong><small>${sub}</small></span>
    </button>`).join('');

  return `<div class="hero-wrap hero-centered">
    <div class="wrap hero-head">
      <div class="hero-title-row">
        <svg class="hero-doodle-left" viewBox="0 0 42 36" fill="none" aria-hidden="true"><path d="M18 30C16 20 12 12 4 6M32 30C29 18 24 10 18 4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
        <h1>Build Strong Concepts<br>Ace <em>Your Exams.</em></h1>
        <div class="hero-doodle-right" aria-hidden="true">
          <span>Live Classes<br>&amp; DPPs</span>
          <svg viewBox="0 0 72 52" fill="none"><path d="M6 6C34 4 58 20 62 44M62 44L51 36M62 44L68 32" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      </div>
      <p class="hero-sub">Physics, Chemistry &amp; Maths coaching for UP Board, CBSE and ICSE students—with live classes, structured study material and DPPs. ${available?'Download the Prisanavi Classes app on Google Play.':'The Prisanavi Classes app is coming soon to Google Play!'}</p>
    </div>

    <div class="hero-slider" aria-label="Teachers and students gallery slider">
      <div class="hero-track">
        ${renderSlides(false)}
        ${renderSlides(true)}
      </div>
    </div>

    <div class="wrap hero-cta-block">
      <div class="hero-cta-note" aria-hidden="true">
        <span>${available?'Get the App':'App Coming Soon'}</span>
        <svg viewBox="0 0 44 26" fill="none"><path d="M4 20C14 20 26 14 38 6M38 6L28 5M38 6L34 16" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="hero-cta-halo">${playBadge()}</div>
      ${button('courses.html','Explore Courses','soft-btn','fa-solid fa-book-open')}
    </div>

    <div class="wrap">
      <div class="highlights">
        <div class="highlight-item"><strong><i class="fa-solid fa-atom" style="color:var(--green);margin-right:7px" aria-hidden="true"></i>Physics, Chemistry &amp; Maths</strong><span>Core focus subjects for school &amp; competitive exams</span></div>
        <div class="highlight-item"><strong><i class="fa-solid fa-layer-group" style="color:var(--green);margin-right:7px" aria-hidden="true"></i>Classes 9, 10, 11 &amp; 12</strong><span>Foundation building through board exam mastery</span></div>
        <div class="highlight-item"><strong><i class="fa-solid fa-bolt" style="color:var(--green);margin-right:7px" aria-hidden="true"></i>JEE Main, NEET &amp; Crash</strong><span>Timed revision; NEET covers Physics &amp; Chemistry</span></div>
        <div class="highlight-item"><strong><i class="fa-solid fa-school" style="color:var(--green);margin-right:7px" aria-hidden="true"></i>UP Board · CBSE · ICSE</strong><span>Aligned with school textbooks, including ISC 11–12</span></div>
      </div>
    </div>
  </div>
  <section class="stats-strip" aria-label="Institute achievements">
    <div class="wrap stats-row">
      <div class="stat-item"><strong>5,000+</strong><span>Students Trained</span></div>
      <div class="stat-item"><strong>100+</strong><span>Toppers</span></div>
      <div class="stat-item"><strong>20+</strong><span>Years Faculty Experience</span></div>
    </div>
  </section>
  <section class="about-brief" aria-labelledby="about-brief-title">
    <div class="wrap about-brief-grid">
      <div class="about-brief-media">
        ${photo(10,'Students in class with a projected digital screen')}
      </div>
      <div class="about-brief-copy">
        <h2 id="about-brief-title">About Our Coaching</h2>
        <p>We teach Physics, Chemistry and Maths to Classes 9, 10, 11, 12, IIT-JEE and NEET students—combining conceptual clarity, study material, DPPs and live classes on our app.</p>
        <ul class="about-brief-list">
          <li>Physics, Chemistry &amp; Maths for Classes 9, 10, 11 &amp; 12</li>
          <li>Dedicated IIT-JEE &amp; NEET preparation with structured courses</li>
          <li>Live interactive classes also available on the Prisanavi Classes app</li>
        </ul>
        <a class="about-brief-btn" href="about.html">Know More</a>
      </div>
    </div>
  </section>
  <section class="courses-overview" aria-labelledby="courses-overview-title">
    <div class="wrap">
      <div class="co-head">
        <h2 id="courses-overview-title">Our Courses</h2>
        <p>Comprehensive coaching programs for school and competitive exams.</p>
      </div>
      <div class="co-grid">
        <div class="co-card">
          <h3>School Coaching</h3>
          <p>Foundation and board exam support in Physics, Chemistry &amp; Maths for Classes 9th to 12th.</p>
          <a class="co-btn" href="courses.html">View Course</a>
        </div>
        <div class="co-card">
          <h3>JEE Coaching</h3>
          <p>Focused IIT-JEE &amp; JEE Main entrance exam preparation with study material, DPPs and live classes.</p>
          <a class="co-btn" href="courses.html#course-0">View Course</a>
        </div>
        <div class="co-card">
          <h3>NEET Coaching</h3>
          <p>Dedicated NEET entrance exam preparation in Physics &amp; Chemistry with timed practice sets.</p>
          <a class="co-btn" href="courses.html#course-1">View Course</a>
        </div>
      </div>
    </div>
  </section>
  ${homeExtraSections()}`;
}

function about(){
  const available=/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+/.test((config.playStore||'').trim());
  return `<div class="ab-banner">
    <div class="wrap">
      <h1>About Us</h1>
      <div class="ab-crumb"><a href="index.html">Home</a> <span>/</span> About Us</div>
      <p>Know more about Prisanavi Classes, our journey, live classes on our app, and our commitment to student success.</p>
    </div>
  </div>

  <section class="ref-sec" id="who-we-are">
    <div class="wrap ab-who-grid">
      <div class="ab-who-media">${photo(10,'Students in class with a projected digital screen','eager')}</div>
      <div class="ab-who-copy">
        <h2>Who We Are</h2>
        <p>Prisanavi Classes is a dedicated coaching institute teaching <strong>Physics, Chemistry and Maths</strong> to students in <strong>Classes 9, 10, 11, 12</strong>, <strong>IIT-JEE / JEE Main</strong> and <strong>NEET</strong>. With structured study material and Daily Practice Papers (DPPs), we focus on clear concepts rather than rote memorisation.</p>
        <ul class="ab-square-list">
          <li>Focused coaching for UP Board, CBSE, ICSE/ISC and entrance exams</li>
          <li>Experienced and dedicated subject faculty for PCM</li>
          <li>Supportive, disciplined and result-oriented learning environment</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="stats-strip" aria-label="About statistics">
    <div class="wrap ab-stats-row">
      <div class="stat-item"><strong>5,000+</strong><span>Students Trained</span></div>
      <div class="stat-item"><strong>20+</strong><span>Years Faculty Experience</span></div>
      <div class="stat-item"><strong>100+</strong><span>Toppers</span></div>
      <div class="stat-item"><strong>9–12</strong><span>Boards, JEE &amp; NEET</span></div>
    </div>
  </section>

  <section class="ref-sec ab-live-highlight" id="live-app" aria-labelledby="ab-live-title">
    <div class="wrap ab-live-box">
      <div class="ab-live-copy">
        <span class="ab-live-pill"><img class="app-icon app-icon-xs" src="assets/app-icon.svg" alt="" width="22" height="22"> Highlight · Live Classes on App</span>
        <h2 id="ab-live-title">Live Interactive Classes on the Prisanavi Classes App</h2>
        <p>Alongside classroom teaching, we are bringing <strong>live interactive classes directly to the Prisanavi Classes mobile app</strong> so students can learn smoothly from home without missing a single topic. In every live session, teachers walk through derivations, graphs and numericals step by step while answering doubts in real time, and each lesson is backed by structured <strong>study material, chapter notes and Daily Practice Papers (DPPs)</strong> for consistent revision across Classes 9–12, UP Board, CBSE, ICSE, JEE Main and NEET.</p>
        <div class="ab-live-actions">
          ${available?`<a class="about-brief-btn" href="${encodeURI(config.playStore.trim())}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-google-play" style="margin-right:8px" aria-hidden="true"></i>Download App</a>`:`<span class="ab-coming-tag"><i class="fa-brands fa-google-play" aria-hidden="true"></i> Coming Soon on Google Play</span>`}
          <a class="co-btn" href="contact.html#inquiry">Ask About Live Batches</a>
        </div>
      </div>
      <div class="ab-live-media">${photo(3,'Student attending a live interactive Maths class online on a laptop')}</div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="our-story">
    <div class="wrap">
      <div class="ref-head"><h2>Our Story</h2><p>We started with a simple vision—to make conceptual coaching clear, structured and effective for serious learners.</p></div>
      <div class="ab-timeline">
        <div class="ab-tl-item"><span class="ab-tl-dot" aria-hidden="true"></span><div class="ab-tl-card"><h3>A Humble Beginning</h3><p>Started with focused Physics, Chemistry and Maths batches built on strong fundamentals.</p></div></div>
        <div class="ab-tl-item"><span class="ab-tl-dot" aria-hidden="true"></span><div class="ab-tl-card"><h3>Steady Growth</h3><p>Expanded to Classes 9–12, UP Board, CBSE, ICSE/ISC, JEE Main, NEET and crash courses.</p></div></div>
        <div class="ab-tl-item"><span class="ab-tl-dot" aria-hidden="true"></span><div class="ab-tl-card"><h3>A Trusted Name</h3><p>Faculty with 20+ years of teaching experience, 5,000+ students trained and 100+ toppers across exams.</p></div></div>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="mission-vision">
    <div class="wrap">
      <div class="ref-head"><h2>Our Mission &amp; Vision</h2></div>
      <div class="ab-mv-grid">
        <div class="ref-card">
          <h3><i class="fa-solid fa-bullseye" aria-hidden="true"></i> Our Mission</h3>
          <p>To provide structured, student-centric coaching with quality study material and DPPs that builds strong concepts, confidence and consistency for board and competitive exam success.</p>
        </div>
        <div class="ref-card">
          <h3><i class="fa-solid fa-eye" aria-hidden="true"></i> Our Vision</h3>
          <p>To be a trusted coaching institute known for conceptual clarity, accessible live classes on our app, personal attention and long-term academic excellence.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="director-message">
    <div class="wrap">
      <div class="ref-head"><h2>Message from the Director</h2></div>
      <div class="ab-director">
        <div class="ab-director-img">${photo(1,'Teacher explaining Physics concepts on a digital board')}</div>
        <blockquote class="ab-director-quote">
          <p>“Our belief is simple—with the right guidance, consistent Daily Practice Papers and a supportive environment, every student can master Physics, Chemistry and Maths. We are committed to delivering quality teaching, personal attention and live learning experiences that help every learner move closer to their goals.”</p>
          <footer>— Director, Prisanavi Classes</footer>
        </blockquote>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="core-values">
    <div class="wrap">
      <div class="ref-head"><h2>Our Core Values</h2></div>
      <div class="ref-results-grid">
        <div class="ref-card" style="text-align:center"><h3>Excellence</h3><p>A constant pursuit of clear explanations and high academic standards.</p></div>
        <div class="ref-card" style="text-align:center"><h3>Integrity</h3><p>Honest, transparent and student-first guidance at every step.</p></div>
        <div class="ref-card" style="text-align:center"><h3>Personal Attention</h3><p>Understanding each student’s pace and resolving doubts closely.</p></div>
        <div class="ref-card" style="text-align:center"><h3>Discipline</h3><p>Building consistent study habits and daily practice for lasting results.</p></div>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="method">
    <div class="wrap">
      <div class="ref-head"><h2>Our Teaching Methodology</h2><p>A simple and effective four-step process designed for strong understanding and better exam performance.</p></div>
      <div class="ab-method-flow">
        <div class="ab-method-step"><h3>Concept Learning</h3><p>Clear visual explanation of every chapter and formula.</p></div>
        <span class="ab-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        <div class="ab-method-step"><h3>Practice &amp; DPPs</h3><p>Topic-wise Daily Practice Papers and quick doubt resolution.</p></div>
        <span class="ab-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        <div class="ab-method-step"><h3>Mock Tests</h3><p>Timed mixed sets aligned with board and entrance patterns.</p></div>
        <span class="ab-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        <div class="ab-method-step"><h3>Performance Review</h3><p>Error analysis and targeted revision to close concept gaps.</p></div>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="about-faculty">
    <div class="wrap">
      <div class="ref-head"><h2>Our Expert Faculty</h2><p>A team of experienced and dedicated faculty focused on concept clarity and student success.</p></div>
      <div class="ab-fac-row">
        <div class="ab-fac-card">${photo(3,'Mathematics Faculty teaching online') }<div><h3>Mathematics Faculty</h3><span>Algebra, Geometry &amp; Calculus</span></div></div>
        <div class="ab-fac-card">${photo(1,'Physics Faculty explaining a graph on a digital board') }<div><h3>Physics Faculty</h3><span>Mechanics, Optics &amp; Electricity</span></div></div>
        <div class="ab-fac-card">${photo(11,'Chemistry Faculty teaching on a digital screen') }<div><h3>Chemistry Faculty</h3><span>Physical, Organic &amp; Inorganic</span></div></div>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="materials">
    <div class="wrap">
      <div class="ref-head"><h2>Our Infrastructure &amp; Facilities</h2><p>A comfortable, well-equipped and student-friendly learning environment.</p></div>
      <div class="ref-results-grid">
        <div class="ref-card" style="text-align:center"><h3>Focused Classrooms</h3><p>Interactive and distraction-free learning spaces.</p></div>
        <div class="ref-card" style="text-align:center"><h3>Study Material</h3><p>Well-structured, topic-wise chapter notes and examples.</p></div>
        <div class="ref-card" style="text-align:center"><h3>Daily Practice Papers</h3><p>Focused DPP sets linked directly to each lesson.</p></div>
        <div class="ref-card" style="text-align:center"><h3>Doubt Support</h3><p>Dedicated doubt resolution in class and live sessions.</p></div>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="why-choose-about">
    <div class="wrap">
      <div class="ref-head"><h2>Why Choose Us?</h2></div>
      <div class="ab-checks-grid">
        <ul class="ab-check-list">
          <li><i class="fa-solid fa-check" aria-hidden="true"></i> Experienced and dedicated PCM faculty</li>
          <li><i class="fa-solid fa-check" aria-hidden="true"></i> Structured UP Board, CBSE &amp; ICSE/ISC courses</li>
          <li><i class="fa-solid fa-check" aria-hidden="true"></i> Live interactive classes on the Prisanavi Classes app</li>
        </ul>
        <ul class="ab-check-list">
          <li><i class="fa-solid fa-check" aria-hidden="true"></i> Personal attention and regular doubt support</li>
          <li><i class="fa-solid fa-check" aria-hidden="true"></i> Quality study material and Daily Practice Papers (DPPs)</li>
          <li><i class="fa-solid fa-check" aria-hidden="true"></i> Disciplined, motivating and student-friendly atmosphere</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="ab-cta-band">
    <div class="wrap">
      <h2>Join Our Learning Community</h2>
      <p>Be a part of Prisanavi Classes and take a confident step towards your board and entrance exam goals.</p>
      <div class="ab-cta-actions">
        <a class="ab-cta-light" href="courses.html">Explore Courses</a>
        <a class="ab-cta-outline" href="contact.html#admission">Apply for Admission</a>
      </div>
    </div>
  </section>`;
}

function coursesPage(){
  const waReady = /^[1-9]\d{7,14}$/.test((config.whatsapp || '').replace(/\D/g, ''));
  return `<div class="ab-banner">
    <div class="wrap">
      <h1>Our Courses</h1>
      <p>Explore our comprehensive range of courses for Classes 9–12, UP Board, CBSE, ICSE/ISC, JEE Main, NEET and Physics crash revision.</p>
      <div class="ab-crumb" style="margin:12px 0 0"><a href="index.html">Home</a> <span>/</span> Courses</div>
    </div>
  </div>

  <section class="ref-sec" id="find-course">
    <div class="wrap">
      <div class="ref-head"><h2>Find Your Course</h2><p>Search, filter and explore courses designed for every stage of your academic journey.</p></div>
      <div class="crs-toolbar">
        <div class="crs-search-wrap">
          <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
          <input type="search" id="crs-search" class="form-control" placeholder="Search courses (e.g. JEE, NEET, Class 10, UP Board…)" aria-label="Search courses">
        </div>
        <select id="crs-subject" class="form-select" aria-label="Filter by subject">
          <option value="all">Subjects: All</option>
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Maths">Maths</option>
          <option value="Science">Science (9–10)</option>
        </select>
        <select id="crs-mode" class="form-select" aria-label="Filter by board or type">
          <option value="all">Type: All Courses</option>
          <option value="Crash">Crash Courses</option>
          <option value="Foundation">Classes 9–10</option>
          <option value="Senior">Classes 11–12</option>
          <option value="Board">Board Aligned</option>
        </select>
      </div>
      <div class="crs-tabs" role="tablist" aria-label="Course categories">
        <button type="button" data-crs-tab="All" aria-pressed="true">All Courses</button>
        <button type="button" data-crs-tab="Crash Courses" aria-pressed="false">Crash Courses</button>
        <button type="button" data-crs-tab="School" aria-pressed="false">School Coaching</button>
        <button type="button" data-crs-tab="Board Courses" aria-pressed="false">Board Courses</button>
      </div>
      <div class="crs-grid" id="crs-grid" aria-live="polite"></div>
      <p id="crs-empty" hidden style="text-align:center;color:var(--muted);margin-top:24px;font-weight:600">No courses match your search. Clear filters to view all 10 courses.</p>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="batches">
    <div class="wrap">
      <div class="ref-head" style="text-align:left"><h2>Upcoming Batches</h2><p>Check our upcoming batches and request timings and start dates via our admission form.</p></div>
      <div class="ref-table-wrap">
        <table class="ref-table">
          <thead>
            <tr>
              <th>Course</th>
              <th>Class / Exam</th>
              <th>Start Date</th>
              <th>Mode</th>
              <th>Subjects</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr><td><strong>JEE Main Crash Course</strong></td><td>JEE Aspirants</td><td>To Be Announced</td><td>Live on App &amp; Offline</td><td>Physics, Chemistry &amp; Maths</td><td><a class="ref-enroll-btn" href="contact.html?course=0#admission">Enquire</a></td></tr>
            <tr><td><strong>NEET Crash Course</strong></td><td>NEET Aspirants</td><td>To Be Announced</td><td>Live on App &amp; Offline</td><td>Physics &amp; Chemistry</td><td><a class="ref-enroll-btn" href="contact.html?course=1#admission">Enquire</a></td></tr>
            <tr><td><strong>Physics Crash Course</strong></td><td>Classes 11 &amp; 12</td><td>To Be Announced</td><td>Live on App &amp; Offline</td><td>Complete Physics Revision</td><td><a class="ref-enroll-btn" href="contact.html?course=2#admission">Enquire</a></td></tr>
            <tr><td><strong>Class 9–10 Foundation</strong></td><td>Classes 9 &amp; 10</td><td>To Be Announced</td><td>Live on App &amp; Offline</td><td>Science (P/C) &amp; Maths</td><td><a class="ref-enroll-btn" href="contact.html?course=3#admission">Enquire</a></td></tr>
            <tr><td><strong>Class 11–12 PCM</strong></td><td>Classes 11 &amp; 12</td><td>To Be Announced</td><td>Live on App &amp; Offline</td><td>Physics, Chemistry &amp; Maths</td><td><a class="ref-enroll-btn" href="contact.html?course=6#admission">Enquire</a></td></tr>
            <tr><td><strong>UP Board / CBSE / ICSE</strong></td><td>Classes 9–12</td><td>To Be Announced</td><td>Live on App &amp; Offline</td><td>Board-Aligned PCM / Science</td><td><a class="ref-enroll-btn" href="contact.html?course=8#admission">Enquire</a></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="whats-included">
    <div class="wrap">
      <div class="ref-head" style="text-align:left"><h2>What You Get With Every Course</h2><p>A holistic learning experience designed for better understanding, consistent practice and real progress.</p></div>
      <div class="ref-grid-3">
        <div class="ref-card"><h3><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> Expert Teaching</h3><p>Learn from dedicated faculty with a clear, concept-focused visual approach.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-book-open" aria-hidden="true"></i> Study Material</h3><p>Well-structured, exam-oriented chapter notes, derivations and worked examples.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> Daily Practice Papers</h3><p>Topic-wise DPPs and mixed revision sheets to strengthen preparation daily.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-video" aria-hidden="true"></i> Live Classes on App</h3><p>Attend interactive live lessons on the forthcoming Prisanavi Classes app.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-comments" aria-hidden="true"></i> Doubt Sessions</h3><p>Dedicated doubt-clearing discussions to remove the exact step where you got stuck.</p></div>
        <div class="ref-card"><h3><i class="fa-solid fa-compass" aria-hidden="true"></i> Personal Guidance</h3><p>Individual academic support to balance school boards and entrance exam goals.</p></div>
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="how-to-enroll">
    <div class="wrap">
      <div class="ref-head" style="text-align:left"><h2>How to Enroll</h2><p>A simple and quick process to get started with the right course.</p></div>
      <div class="crs-enroll-flow">
        <div class="crs-step"><span class="crs-step-num">1</span><div><h3>Choose a Course</h3><p>Explore our courses and select the one that fits your class and goal.</p></div></div>
        <span class="ab-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        <div class="crs-step"><span class="crs-step-num">2</span><div><h3>Submit Enquiry</h3><p>Share your details through the enquiry form or Enquire button.</p></div></div>
        <span class="ab-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        <div class="crs-step"><span class="crs-step-num">3</span><div><h3>Get Guidance</h3><p>Ask about batch timings, live classes, study material and fees.</p></div></div>
        <span class="ab-arrow" aria-hidden="true"><i class="fa-solid fa-arrow-right"></i></span>
        <div class="crs-step"><span class="crs-step-num">4</span><div><h3>Confirm Admission</h3><p>Complete the institute confirmation process and start learning.</p></div></div>
      </div>
    </div>
  </section>

  <section class="ref-sec" id="courses-faq">
    <div class="wrap ref-faq-wrap">
      <div class="ref-head" style="text-align:left"><h2>Frequently Asked Questions</h2><p>Find answers to common questions about our courses, batches and admission process.</p></div>
      <div class="ref-faq-box">
        ${questions(answers['Courses & subjects'].concat(answers['Admissions'].slice(0,2)))}
      </div>
    </div>
  </section>

  <section class="ref-sec ref-alt" id="counselling">
    <div class="wrap">
      <div class="ref-head"><h2>Need Help Choosing a Course?</h2><p>Ask for guidance based on your class, school board and target exam.</p></div>
      <form class="ref-enquiry-form" id="crs-help-form" novalidate>
        <div class="crs-help-row">
          <input class="form-control" name="Name" required minlength="2" maxlength="70" placeholder="Your Name *" aria-label="Your Name">
          <input class="form-control" name="Mobile" required type="tel" maxlength="16" placeholder="Your Mobile *" aria-label="Your Mobile">
          <select class="form-select" name="Course" required aria-label="Select Course"><option value="">Select Course *</option>${courses.map(([t])=>`<option>${t}</option>`).join('')}</select>
          <button type="submit" class="about-brief-btn" style="white-space:nowrap">Request Guidance</button>
        </div>
        <p class="ref-enq-note" id="crs-help-status" role="status">${waReady
          ? ''
          : 'Setup needed — configure the institute WhatsApp number in config.js to route requests.'}</p>
      </form>
    </div>
  </section>

  <section class="ab-cta-band">
    <div class="wrap">
      <h2>Start Your Learning Journey</h2>
      <p>Choose the right course, check upcoming batches and move closer to your academic goals.</p>
      <div class="ab-cta-actions">
        <a class="ab-cta-light" href="#batches">Explore Batches <i class="fa-solid fa-arrow-right" style="margin-left:6px" aria-hidden="true"></i></a>
        <a class="ab-cta-outline" href="contact.html#admission">Contact Us</a>
      </div>
    </div>
  </section>`;
}

function setupCoursesPage(){
  const grid = $('#crs-grid');
  const empty = $('#crs-empty');
  const search = $('#crs-search');
  const subj = $('#crs-subject');
  const mode = $('#crs-mode');
  const tabs = $$('[data-crs-tab]');
  let activeTab = 'All';

  const tabMatches = (i, tab) => {
    if(tab === 'All') return true;
    if(tab === 'Crash Courses') return i <= 2;
    if(tab === 'School') return i >= 3 && i <= 6;
    if(tab === 'Board Courses') return i >= 7;
    return true;
  };

  function render(){
    const q = search.value.trim().toLowerCase();
    const s = subj.value.toLowerCase();
    const m = mode.value.toLowerCase();
    const matched = courses.map((c,i)=>({c,i})).filter(({c,i})=>{
      if(!tabMatches(i, activeTab)) return false;
      const hay = `${c[0]} ${c[1]} ${c[3]} ${c[5]} ${c[6].join(' ')}`.toLowerCase();
      if(q && !hay.includes(q)) return false;
      if(s !== 'all' && !hay.includes(s)) return false;
      if(m === 'crash' && i > 2) return false;
      if(m === 'foundation' && !(i === 3 || i === 4)) return false;
      if(m === 'senior' && !(i === 5 || i === 6)) return false;
      if(m === 'board' && i < 7) return false;
      return true;
    });

    empty.hidden = matched.length > 0;
    grid.innerHTML = matched.map(({c,i})=>`<div class="crs-card">
      <div class="crs-top"><span class="crs-badge">${c[5]}</span><span class="crs-art">${courseArt(i)}</span></div>
      <h3>${c[0]}</h3>
      <p>${c[3]}</p>
      <div class="crs-meta">
        <div><strong>Subjects:</strong> ${c[1]}</div>
        <div><strong>Mode:</strong> Live on App &amp; Classroom</div>
      </div>
      <div class="crs-actions">
        <button type="button" class="crs-btn-primary" data-course="${i}">View Details</button>
        <a class="crs-btn-link" href="contact.html?course=${i}#admission">Apply Now <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      </div>
    </div>`).join('');
  }

  tabs.forEach(tab=>tab.onclick=()=>{
    activeTab = tab.dataset.crsTab;
    tabs.forEach(b=>b.setAttribute('aria-pressed',b===tab));
    render();
  });
  search.oninput = render;
  subj.onchange = render;
  mode.onchange = render;
  render();

  function deepLink(){
    const match = location.hash.match(/^#course-([0-9]+)$/);
    if(match && courses[+match[1]]) showCourse(+match[1]);
  }
  window.addEventListener('hashchange',deepLink);
  deepLink();

  const helpForm = $('#crs-help-form');
  if(helpForm){
    const statusEl = $('#crs-help-status');
    const waDigits = (config.whatsapp || '').replace(/\D/g, '');
    const waReady = /^[1-9]\d{7,14}$/.test(waDigits);
    const validateHelp = () => {
      const {Name, Mobile} = helpForm.elements;
      Name.setCustomValidity(/\p{L}/u.test(Name.value) && Name.value.trim().length >= 2 ? '' : 'Please enter your name.');
      Mobile.setCustomValidity(/^(?:\+?91)?[6-9]\d{9}$/.test(Mobile.value.replace(/[\s-]/g,'')) ? '' : 'Enter a valid 10-digit Indian mobile number.');
    };
    helpForm.oninput = validateHelp;
    helpForm.onsubmit = e => {
      e.preventDefault();
      validateHelp();
      helpForm.classList.add('was-validated');
      if(!helpForm.reportValidity()) return;
      if(!waReady){
        statusEl.textContent = 'Form validated, but nothing was sent. Setup needed — add the institute WhatsApp number in config.js.';
        return;
      }
      const lines = ['Course Guidance Request — Prisanavi Classes'];
      for(const [k,v] of new FormData(helpForm)) if(v.trim()) lines.push(`${k}: ${v.trim()}`);
      window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener,noreferrer');
      statusEl.textContent = 'Draft opened in WhatsApp. Press Send there to complete your request.';
    };
  }
}

function gallery(){
  return intro(
    'Learning in pictures',
    'A visual guide to lessons, study habits, laboratories and exam goals. These are stock photos and do not show our actual students, teachers or premises.'
  )+
  `<section class="wrap">
    ${filters(['All','Classroom','Independent study','Study goals','Labs & materials'])}
    <div class="grid" id="photos" aria-live="polite"></div>
  </section>`+live();
}

function blog(){
  return intro(
    'The study blog',
    'Short revision guides and step-by-step worked examples in Physics, Chemistry and Maths to try in your next study session.'
  )+
  `<section class="wrap">
    <small><i class="fa-solid fa-star" aria-hidden="true"></i> Featured reading</small>
    <h2>Editor’s picks</h2>
    <div class="stories">${stories.slice(0,4).map(story).join('')}</div>
  </section>
  <section class="u-goals" aria-labelledby="goals-title"><div class="wrap">
    <div class="u-goals-head">
      <div><small><i class="fa-solid fa-flag-checkered" aria-hidden="true"></i> Dream campuses</small>
      <h2 id="goals-title">Where JEE &amp; NEET can take you</h2></div>
      <p>A good JEE rank opens the doors of the IITs, and NEET is the route into India’s medical institutes. Here are a few of the campuses our students work towards.</p>
    </div>
    <div class="u-goals-grid">${goalCampuses.map(([id,name,place,exam],i)=>`<figure class="u-goal${i===0?' u-goal-lg':''}">
      <img loading="lazy" decoding="async" src="${unsplash(id)}&w=1000" srcset="${[640,1000,1600].map(w=>`${unsplash(id)}&w=${w} ${w}w`).join(', ')}" sizes="(max-width:700px) 100vw, ${i===0?60:35}vw" alt="${name} campus, ${place}">
      <figcaption><span class="u-goal-exam">${exam}</span><strong>${name}</strong><span>${place}</span></figcaption>
    </figure>`).join('')}</div>
    <p class="u-goals-note">Campus photos are shown for inspiration only. Prisanavi Classes is not affiliated with these institutes.</p>
  </div></section>`;
}

function faq(){
  return intro(
    'Frequently asked questions',
    'Find answers about classes, boards, live lessons, study material, DPPs and how to submit an admission inquiry.'
  )+
  `<section class="wrap faq">
    <div class="faq-toolbar">
      <input class="form-control" type="search" id="faq-search" aria-label="Search questions" placeholder="Search questions (e.g. fees, live, board, DPP)…">
      <button type="button" class="pill soft-btn" id="faq-clear" hidden><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Clear</button>
      <button type="button" class="pill outline" id="faq-toggle"><i class="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"></i> Expand all</button>
    </div>
    <p class="faq-status" id="faq-count" aria-live="polite"></p>
    <p id="faq-empty" hidden role="status">No matching questions found. Try “fees”, “live”, “DPP” or “board”.</p>
    ${Object.entries(answers).map(([name,list])=>`<div><h2>${name}</h2>${questions(list)}</div>`).join('')}
  </section>`;
}

// Extended Page Sections
function aboutMore(){
  return featureRows('Subject guide','What changes after Class 10?',[
    ['Physics','Start with distance, speed and simple circuits. In senior classes, use vectors to describe motion and combine circuit rules to predict currents in different branches.','','fa-solid fa-atom'],
    ['Chemistry','Counting atoms in a balanced equation prepares you for mole ratios. Later, use those ratios to predict how much product a reaction can form.','','fa-solid fa-flask'],
    ['Maths','Plot straight lines and solve pairs of equations. Move on to functions, limits and derivatives to describe how quantities change.','','fa-solid fa-square-root-variable']
  ],true)+`<section class="wrap split">
    <div>
      <small><i class="fa-solid fa-microscope" aria-hidden="true"></i> Example from a lesson</small>
      <h2>Why does a heavier trolley accelerate less?</h2>
      <p>Imagine pushing two trolleys on a smooth floor with the same net force. One carries twice the mass of the other. Predict which will reach the end first if both start from rest.</p>
      ${questions([
        ['Work through the numbers','A 6 N net force on a 2 kg trolley produces 3 m/s². For a 4 kg trolley, the same force produces 1.5 m/s². The lighter trolley accelerates twice as fast and arrives first.'],
        ['Change one condition','What happens if you double both mass and force? Dividing 12 N by 4 kg gives 3 m/s². The acceleration stays the same as in the original 2 kg case.']
      ])}
    </div>
    ${photo(18,'A student writing answers in a practice paper')}
  </section>`+
  featureRows('For parents','A weekly conversation about progress',[
    ['Ask for an explanation','Choose one diagram from the notebook. Ask the student to explain each label and predict what would change if one value doubled.','','fa-solid fa-comment-dots'],
    ['Look at a correction','Compare a first attempt with a corrected solution. Ask which step changed and why the new method works.','','fa-solid fa-check-double'],
    ['Choose one next goal','Agree on a small target, such as completing three problems with correct units. Review the same skill together the following week.','','fa-solid fa-flag-checkered']
  ]);
}

function compareCourses(){
  const options = i => courses.map(([t],j)=>`<option value="${j}" ${i===j?'selected':''}>${t}</option>`).join('');
  return `<section class="practice" id="compare"><div class="wrap">
    <small><i class="fa-solid fa-scale-balanced" aria-hidden="true"></i> Course selection</small>
    <h2>Compare two courses side by side</h2>
    <div class="pair">${[0,1].map(i=>`<div class="comparison"><label>Course ${i+1}<select class="form-select">${options(i)}</select></label><div aria-live="polite"></div></div>`).join('')}</div>
  </div></section>
  <section class="wrap" id="boards">
    <small><i class="fa-solid fa-school" aria-hidden="true"></i> Board alignment</small>
    <h2>Tailored for UP Board, CBSE and ICSE / ISC</h2>
    <div class="steps">${boards.map(([name,sub,desc,items])=>`<div class="board-card">
      <small><i class="fa-solid fa-check-circle" aria-hidden="true"></i> ${sub}</small>
      <h3>${name}</h3>
      <p>${desc}</p>
      <ul class="tick-list">${items.map(item=>`<li>${item}</li>`).join('')}</ul>
      ${button('contact.html#admission','Request admission','soft-btn','fa-solid fa-file-signature')}
    </div>`).join('')}</div>
  </section>`+
  featureRows('Planning your preparation','Choose a starting point',[
    ['Learning a new topic','Start with your current class. Use regular lessons to work through definitions, examples and practice questions in order.','','fa-solid fa-book'],
    ['Preparing for boards','Choose your board to focus on textbook coverage, written answers and diagrams. Share the chapters in your next school test when you inquire.','','fa-solid fa-pen-nib'],
    ['Revising for an entrance exam','Attempt a mixed set before choosing a crash course. Bring a list of concepts you know but struggle to apply under time pressure.','','fa-solid fa-stopwatch']
  ],true);
}

function drawMotion(){
  const v = Number($('#speed').value);
  const y = 190 - v*16;
  $('#motion').innerHTML = `<svg viewBox="0 0 340 240" role="img" aria-label="Distance increases from zero to ${v*5} metres in five seconds">
    <text x="10" y="17" fill="var(--ink)" font-weight="700" font-size="12">Distance (m)</text>
    ${[0,10,20,30,40,50].map((n,i)=>`<path d="M42 ${190-i*32}H312" stroke="#e4dcd3"/><text x="14" y="${195-i*32}" fill="var(--muted)" font-size="11">${n}</text><text x="${38+i*54}" y="211" fill="var(--muted)" font-size="11">${i}</text>`).join('')}
    <path d="M42 30V190H312" stroke="var(--ink)" stroke-width="1.5" fill="none"/>
    <path d="M42 190L312 ${y}" stroke="var(--green)" stroke-width="4" stroke-linecap="round"/><circle cx="312" cy="${y}" r="6.5" fill="var(--gold)" stroke="var(--ink)" stroke-width="1.5"/>
    <text x="150" y="232" fill="var(--ink)" font-weight="700" font-size="12">Time (s)</text></svg>`;
  $('#distance').textContent = `${v} m/s × 5 s = ${v*5} m`;
}

function galleryMore(){
  return `<section class="band band-mist"><div class="wrap split">
    <div>
      <small><i class="fa-solid fa-chart-line" aria-hidden="true"></i> Interactive Physics</small>
      <h2>Watch the slope change</h2>
      <p>Imagine a cyclist moving at a constant speed for five seconds. Move the slider to compare distances. A steeper distance–time graph means a higher speed.</p>
      <label for="speed">Speed in metres per second</label>
      <input type="range" id="speed" min="0" max="10" value="4">
      <output id="distance" for="speed"></output>
    </div>
    <div id="motion"></div>
  </div></section>
  <section class="wrap">
    <small><i class="fa-solid fa-eye" aria-hidden="true"></i> Look closer</small>
    <h2>Questions behind the pictures</h2>
    <div class="grid">
      ${[
        [17,'Why does the last ball swing?','A collision transfers momentum through the row. With little energy lost, releasing one ball usually sends one ball out at the other end.'],
        [23,'How do models help in Chemistry?','Counting bonds on a physical model makes molecular shape easier to remember than memorising a flat drawing alone.'],
        [19,'Why sketch graphs first?','Drawing a quick parabola or triangle before solving reveals sign errors and gives you a visual sanity check for your final answer.']
      ].map(([i,t,d])=>`<div class="tile gallery-tile">
        <button type="button" data-image="${i}" style="width:100%"><div class="tile-media">${photo(i,scenes[i][1])}</div><h3>${t}</h3></button>
        <p style="margin:8px 4px 0">${d}</p>
      </div>`).join('')}
    </div>
  </section>`;
}

function blogMore(){
  const tags = ['All', ...new Set(stories.map(s=>s[0]))];
  return `<section class="band band-mist"><div class="wrap">
    <small><i class="fa-solid fa-book-open" aria-hidden="true"></i> Step by step</small>
    <h2>All study guides</h2>
    <div class="filters" id="blog-filters" style="margin-bottom:24px">${tags.map((t,i)=>`<button type="button" data-blog-tag="${t}" aria-pressed="${!i}">${t}</button>`).join('')}</div>
    <div class="grid" id="blog-grid" aria-live="polite">${stories.map((s,i)=>story(s,i)).join('')}</div>
  </div></section>
  <section class="wrap">
    <small><i class="fa-solid fa-list-check" aria-hidden="true"></i> Reading lists</small>
    <h2>Choose a study goal</h2>
    ${[
      ['Build a revision routine',0,7,5],
      ['Practise calculations',8,4,3],
      ['Prepare for a mixed test',6,2,1]
    ].map(([title,...ids])=>`<details><summary>${title}</summary>${ids.map((id,i)=>`<button type="button" class="reading" data-story="${id}">${i+1}. ${stories[id][1]} ↗</button>`).join('')}</details>`).join('')}
  </section>`;
}

function faqMore(){
  return featureRows('Student resources','Where to go next',[
    ['Choosing a batch','Compare the subjects, board alignment and practice tasks for two courses side by side.',button('courses.html#compare','Compare courses','soft-btn','fa-solid fa-scale-balanced'),'fa-solid fa-layer-group'],
    ['Trying a lesson','Explore a distance–time graph by changing a cyclist’s speed inside our interactive Physics lab.',button('gallery.html#speed','Try the graph','soft-btn','fa-solid fa-chart-line'),'fa-solid fa-flask'],
    ['Ready to apply','Select your class, board and preferred course on the validated admission form.',button('contact.html#admission','Open admission form','solid','fa-solid fa-file-signature'),'fa-solid fa-paper-plane']
  ],true);
}

function contactMore(){
  const topics = ['Fees and admissions','Batch timings','Live classes','Study material'];
  return `<section class="band band-mist"><div class="wrap split">
    <div>
      <small><i class="fa-solid fa-list-check" aria-hidden="true"></i> Before you apply</small>
      <h2>Admission checklist</h2>
      <p>Use this checklist to prepare your details. Ticks stay only in your browser and are never sent with the form.</p>
      ${[
        'I know my current class and school board.',
        'I have chosen a subject or exam target.',
        'I have a preferred time for classes.',
        'I have listed questions about fees and materials.'
      ].map(t=>`<label class="check"><input type="checkbox"> <span>${t}</span></label>`).join('')}
      <div class="progress-track" aria-hidden="true"><div class="progress-fill" id="progress-bar"></div></div>
      <output id="progress">0 of 4 ready</output>
    </div>
    <div>
      <small><i class="fa-solid fa-bolt" aria-hidden="true"></i> Quick start</small>
      <h2>Start with a common question</h2>
      <p>Select a topic below to pre-fill an empty message inside the general inquiry form. You can edit it freely before submitting.</p>
      <div class="prompts">${topics.map((t,i)=>`<button type="button" data-topic="${i}" data-topic-name="${t}" class="pill outline">${t} ↑</button>`).join('')}</div>
    </div>
  </div></section>`+
  featureRows('After you submit','How an inquiry works',[
    ['Review your details','Check your mobile number and course. Avoid sharing passwords, identification numbers or payment details in the message.','','fa-solid fa-user-check'],
    ['Send your request','Your details reach the institute on WhatsApp. Just review the message and tap Send.','','fa-solid fa-paper-plane'],
    ['Confirm the batch','Ask for the start date, lesson format, fees and available places. Wait for confirmation from the institute before treating admission as complete.','','fa-solid fa-circle-check']
  ])+
  `<section class="wrap"><h2>Admission questions</h2>${questions(answers.Admissions)}</section>`;
}

function expandPages(){
  const append = html => $('#main').insertAdjacentHTML('beforeend',html);

  if(page === 0){
    setupHeroCurveSlider();
    const enqForm = $('#home-enq-form');
    if(enqForm){
      const statusEl = $('#home-enq-status');
      const waDigits = (config.whatsapp || '').replace(/\D/g, '');
      const waReady = /^[1-9]\d{7,14}$/.test(waDigits);
      const validateEnq = () => {
        const {Name, Mobile} = enqForm.elements;
        Name.setCustomValidity(/\p{L}/u.test(Name.value) && Name.value.trim().length >= 2 ? '' : 'Please enter your name.');
        Mobile.setCustomValidity(/^(?:\+?91)?[6-9]\d{9}$/.test(Mobile.value.replace(/[\s-]/g,'')) ? '' : 'Enter a valid 10-digit Indian mobile number.');
      };
      enqForm.oninput = validateEnq;
      enqForm.onsubmit = e => {
        e.preventDefault();
        validateEnq();
        enqForm.classList.add('was-validated');
        if(!enqForm.reportValidity()) return;
        if(!waReady){
          statusEl.textContent = 'Form validated, but nothing was sent. Setup needed — add the institute WhatsApp number in config.js.';
          return;
        }
        const lines = ['Admission Enquiry — Prisanavi Classes'];
        for(const [k,v] of new FormData(enqForm)) if(v.trim()) lines.push(`${k}: ${v.trim()}`);
        window.open(`https://wa.me/${waDigits}?text=${encodeURIComponent(lines.join('\n'))}`,'_blank','noopener,noreferrer');
        statusEl.textContent = 'Draft opened in WhatsApp. Press Send there to complete your enquiry.';
      };
    }
  }

  if(page === 1) return;

  if(page === 2) return setupCoursesPage();

  if(page === 3){
    $('#live').insertAdjacentHTML('beforebegin',galleryMore());
    $('#speed').oninput = drawMotion;
    drawMotion();
  }

  if(page === 4){
    append(blogMore());
    $$('[data-blog-tag]').forEach(btn=>btn.onclick=()=>{
      const tag = btn.dataset.blogTag;
      $$('[data-blog-tag]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
      $('#blog-grid').innerHTML = stories.map((s,i)=>tag==='All'||s[0]===tag?story(s,i):'').join('');
    });
  }

  if(page === 5){
    const groupsEl = $$('.faq>div:not(.faq-toolbar)');
    groupsEl.forEach((group,i)=>group.id='topic-'+i);
    $('.faq-toolbar').insertAdjacentHTML('beforebegin',`<nav class="topics" aria-label="Question topics">${groupsEl.map((group,i)=>`<a href="#topic-${i}">${group.querySelector('h2').textContent}</a>`).join('')}</nav>`);
    $('.topics').onclick = () => {
      $('#faq-search').value = '';
      $('#faq-search').dispatchEvent(new Event('input'));
    };
    const toggleBtn = $('#faq-toggle');
    let expanded = false;
    toggleBtn.onclick = () => {
      expanded = !expanded;
      $$('.faq details:not([hidden])').forEach(d=>d.open=expanded);
      toggleBtn.innerHTML = expanded ? '<i class="fa-solid fa-compress" aria-hidden="true"></i> Collapse all' : '<i class="fa-solid fa-up-right-and-down-left-from-center" aria-hidden="true"></i> Expand all';
    };
    $('#faq-clear').onclick = () => {
      $('#faq-search').value = '';
      $('#faq-search').dispatchEvent(new Event('input'));
      $('#faq-search').focus();
    };
    append(faqMore());
  }

  if(page === 6){
    append(contactMore());
    const checkboxes = $$('.check input');
    const updateProgress = () => {
      const count = checkboxes.filter(c=>c.checked).length;
      $('#progress').textContent = `${count} of ${checkboxes.length} ready`;
      $('#progress-bar').style.width = `${(count/checkboxes.length)*100}%`;
    };
    checkboxes.forEach(input=>input.onchange=updateProgress);
    const templates = [
      'What is the current fee for my preferred course, and what does it include?',
      'Which batch timings are available for my class, and when does the next batch start?',
      'How do I join a live class and ask questions during the lesson?',
      'How are chapter notes and Daily Practice Papers shared with students?'
    ];
    const message = $('#inquiry textarea');
    $$('[data-topic]').forEach(b=>b.onclick=()=>{
      if(!message.value.trim() || templates.includes(message.value)){
        $('#inquiry select').value = b.dataset.topicName;
        message.value = templates[b.dataset.topic];
        message.dispatchEvent(new Event('input',{bubbles:true}));
      }
      message.focus({preventScroll:true});
      $('#inquiry').scrollIntoView({behavior:'smooth'});
    });
  }
}

function setupHeroCurveSlider(){
  const slider = $('.hero-slider');
  const track = $('.hero-track');
  if(!slider || !track) return;
  const cards = $$('.hero-track .hs-card');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let offset = 0;
  let paused = false;
  let isDragging = false;
  let startX = 0;
  let lastX = 0;
  let dragDist = 0;
  let velocity = 0;
  let lastTime = performance.now();

  const wrapOffset = (val) => {
    const halfTrack = track.scrollWidth / 2;
    if(halfTrack <= 0) return 0;
    return ((val % halfTrack) + halfTrack) % halfTrack;
  };

  slider.addEventListener('mouseenter', () => { paused = true; });
  slider.addEventListener('mouseleave', () => { if(!isDragging) paused = false; });
  slider.addEventListener('focusin', () => { paused = true; });
  slider.addEventListener('focusout', () => { if(!isDragging) paused = false; });

  // Mouse & touch swipe / drag support
  slider.addEventListener('pointerdown', e => {
    if(e.pointerType === 'mouse' && e.button !== 0) return;
    isDragging = true;
    paused = true;
    startX = e.clientX;
    lastX = e.clientX;
    dragDist = 0;
    velocity = 0;
    slider.classList.add('is-dragging');
    try { slider.setPointerCapture(e.pointerId); } catch {}
  });

  slider.addEventListener('pointermove', e => {
    if(!isDragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    dragDist += Math.abs(dx);
    offset = wrapOffset(offset - dx);
    velocity = -dx * 22; // Smooth release momentum
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    updateCurve();
  });

  const endDrag = (e) => {
    if(!isDragging) return;
    isDragging = false;
    slider.classList.remove('is-dragging');
    if(e.pointerId !== undefined){
      try { slider.releasePointerCapture(e.pointerId); } catch {}
    }
    if(e.pointerType !== 'mouse') paused = false;
  };
  slider.addEventListener('pointerup', endDrag);
  slider.addEventListener('pointercancel', endDrag);

  // Prevent accidental lightbox open after a swipe/drag
  slider.addEventListener('click', e => {
    if(dragDist > 6){
      e.preventDefault();
      e.stopPropagation();
      dragDist = 0;
    }
  }, true);

  function updateCurve(){
    const sWidth = slider.clientWidth || 1;
    const sCenter = sWidth / 2;
    const halfW = sCenter;

    for(const card of cards){
      const cCenter = card.offsetLeft + card.offsetWidth / 2 - offset;
      const t = Math.max(-1.25, Math.min(1.25, (cCenter - sCenter) / halfW));
      const t2 = t * t;
      const rotY = -t * 16;           // Subtle inward curve on left & right cards
      const transZ = t2 * 36;         // Gentle depth without popping outer cards too much
      const scale = 0.96 + t2 * 0.04; // Keep center cards balanced and readable
      card.style.transform = `translateZ(${transZ.toFixed(1)}px) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    }
  }

  function tick(now){
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if(!isDragging){
      if(Math.abs(velocity) > 8){
        offset = wrapOffset(offset + velocity * dt);
        velocity *= 0.92;
      } else if(!paused && !reduceMotion){
        offset = wrapOffset(offset + dt * 42);
      }
      track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    }
    updateCurve();
    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', updateCurve, {passive:true});
  requestAnimationFrame(tick);
}
