const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const page = Number(document.body.dataset.page);
const paths = ['index','about','courses','gallery','blog','faq','contact'];
const titles = ['Home','About Us','Courses','Gallery','Blog','FAQ','Contact Us'];
const navIcons = ['fa-house','fa-circle-info','fa-book-open','fa-images','fa-newspaper','fa-circle-question','fa-envelope'];
const config = window.institute || {};

const arrow = '<i class="fa-solid fa-arrow-up-right-from-square" style="font-size:.82em" aria-hidden="true"></i>';
const logo = '<a class="brand" href="index.html"><img src="assets/book.svg" alt="">Prisanavi <b>Classes</b></a>';
const links = paths.map((p,i)=>`<a href="${p}.html" ${page===i?'aria-current="page"':''}>${titles[i]}</a>`);
const drawerLinks = paths.map((p,i)=>`<a href="${p}.html" ${page===i?'aria-current="page"':''}><span class="d-label"><i class="fa-solid ${navIcons[i]}" aria-hidden="true"></i>${titles[i]}</span></a>`);
const button = (url,label,kind='outline',icon='')=>`<a class="pill ${kind}" href="${url}">${icon?`<i class="${icon}" aria-hidden="true"></i> `:''}${label} ${arrow}</a>`;
const photo = (i,alt='',load='lazy')=>`<img loading="${load}" src="${mediaFiles[i]}" alt="${alt}">`;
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
  return available?`<a href="${encodeURI(config.playStore.trim())}" target="_blank" rel="noopener noreferrer">${badge}</a>`:badge;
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

// Big Wireframe Footer + Quick Inquiry Banner
const inboxBanner = page === 6 ? '' : `<section class="inbox-banner" aria-label="Quick course question">
  <div class="wrap">
    <h2>Get Course Guidance &amp; Batch Updates</h2>
    <p>Have a question about Classes 9–12, JEE Main, NEET, fees, live classes or study material? Start your inquiry right here.</p>
    <form class="inbox-form" id="quick-ask">
      <input type="text" id="quick-ask-input" maxlength="200" placeholder="Type your class or question (e.g. Class 12 CBSE timings)" aria-label="Your question">
      <button type="submit" class="pill"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Ask now</button>
    </form>
    <p class="inbox-fine">Opens our validated <a href="contact.html#inquiry">Contact Form</a> with your note pre-filled. No separate phone or WhatsApp buttons are used.</p>
  </div>
</section>`;

$('footer').className = 'site-footer';
$('footer').innerHTML = `${inboxBanner}
  <div class="wrap foot-big">
    <div>
      ${logo}
      <p>Dedicated Physics, Chemistry &amp; Maths coaching for Classes 9–12, JEE Main and NEET—combining live interactive classes, structured study material and Daily Practice Papers.</p>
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
    <span><i class="fa-brands fa-google-play" style="color:var(--green);margin-right:6px" aria-hidden="true"></i>App coming soon on Google Play</span>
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
        <div class="hl-media-tall">${photo(10,'Sunlit classroom with calculus graphs on the chalkboard')}</div>
        <div class="hl-caption">Structured Classroom &amp; Live Boards<span>Visual step-by-step problem solving in PCM</span></div>
      </div>
      <div class="hl-col-right">
        <div>
          <div class="hl-media-short">
            ${photo(9,'Printed study material booklets and Daily Practice Papers')}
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
      <span class="hero-pill-badge"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i> Classes 9–12 · JEE Main · NEET</span>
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
  ${catalog(true)}
  <section class="wrap latest">${heading('Latest Stories & Study Guides',button('blog.html','Read more articles','outline','fa-solid fa-newspaper'))}<div class="stories">${stories.slice(0,4).map(story).join('')}</div></section>
  ${highlightsShowcase()}
  ${pillarsBand()}
  ${live()}
  <section class="band band-soft"><div class="wrap app-showcase">
    <div>
      <small><i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i> Forthcoming App</small>
      <h2>Prisanavi Classes on your phone</h2>
      <p>We are preparing the Prisanavi Classes mobile app to bring live classes, chapter study material and Daily Practice Papers together in one place. Use the inquiry or admission form anytime—you do not need the app to apply.</p>
      <ul class="tick-list" style="margin-bottom:24px">
        <li>Organised access to notes and worked examples</li>
        <li>Daily Practice Papers linked to each lesson</li>
        <li>Live lesson updates for enrolled batches</li>
      </ul>
      ${playBadge()}
    </div>
    <div class="phone-frame" aria-hidden="true">
      <div class="phone-screen">
        <div class="phone-notch"></div>
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">
          <img src="assets/book.svg" alt="" style="width:28px;height:28px;border-radius:0">
          <strong style="font-size:15px">Prisanavi <span style="color:var(--green)">Classes</span></strong>
        </div>
        <div class="phone-card"><strong><i class="fa-solid fa-video" style="color:var(--green);margin-right:6px"></i>Live Class Schedule</strong><span>Physics · Kinematics &amp; Graphs</span></div>
        <div class="phone-card"><strong><i class="fa-solid fa-book" style="color:var(--green);margin-right:6px"></i>Study Material</strong><span>Chapter notes &amp; formula sheets</span></div>
        <div class="phone-card"><strong><i class="fa-solid fa-clipboard-check" style="color:var(--green);margin-right:6px"></i>Daily Practice Paper</strong><span>Focused mixed revision set</span></div>
        <span class="phone-pill"><i class="fa-brands fa-google-play"></i> Coming soon on Play Store</span>
      </div>
    </div>
  </div></section>`;
}

function about(){
  return intro(
    'About Prisanavi Classes',
    'We teach students in Classes 9–12, JEE Main and NEET to explain the ideas behind every solution and apply them confidently to unfamiliar problems.',
    button('#programs','All classes','solid','fa-solid fa-layer-group')+button('#materials','Study material & DPPs','outline','fa-solid fa-book-open')
  )+
  `<section class="wrap split">
    ${photo(1,'Physics lesson','eager')}
    <div>
      <small><i class="fa-solid fa-bullseye" aria-hidden="true"></i> Our mission</small>
      <h2>From school foundations to entrance exams</h2>
      <p>In Classes 9 and 10, we connect the Physics and Chemistry in school Science with the Maths used to describe them. A graph of a journey, for instance, becomes a lesson in both motion and slope.</p>
      <p>In Classes 11 and 12, we build on those connections with deeper subject work, board answer writing and entrance exam practice. JEE Main students work across all three subjects. NEET preparation focuses on Physics and Chemistry.</p>
      ${button('courses.html','Browse courses','solid','fa-solid fa-book-open')}
    </div>
  </section>
  <section class="band band-mist" id="programs"><div class="wrap">
    <small><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i> Classes &amp; live sessions</small>
    <h2>Every batch we teach</h2>
    <p style="max-width:680px">All programs emphasise clear explanations, live doubt discussion, textbook alignment and consistent written practice.</p>
    <div class="grid-2">
      <div class="board-card"><small><i class="fa-solid fa-seedling" aria-hidden="true"></i> Secondary</small><h3>Classes 9 &amp; 10 Foundation &amp; Boards</h3><p>Strong fundamentals in Maths and the Physics and Chemistry sections of Science, helping students master diagrams, equations and step-by-step board answers.</p><ul class="tick-list"><li>UP Board, CBSE and ICSE coverage</li><li>Graph reading and word-problem translation</li><li>Structured answer writing for school exams</li></ul></div>
      <div class="board-card"><small><i class="fa-solid fa-atom" aria-hidden="true"></i> Senior secondary</small><h3>Classes 11 &amp; 12 PCM</h3><p>Deep conceptual teaching across Physics, Chemistry and Maths to bridge the jump from Class 10 into board derivations and competitive numericals.</p><ul class="tick-list"><li>UP Board, CBSE and ISC alignment</li><li>Vectors, mole calculations, calculus &amp; electrostatics</li><li>Multi-step problem breakdown</li></ul></div>
      <div class="board-card"><small><i class="fa-solid fa-bolt" aria-hidden="true"></i> Competitive exams</small><h3>JEE Main &amp; NEET Crash Courses</h3><p>Focused revision batches for students who have covered the syllabus and want timed practice switching between topics and eliminating similar wrong choices.</p><ul class="tick-list"><li>JEE Main: Physics, Chemistry &amp; Maths</li><li>NEET: Physics &amp; Chemistry (Biology excluded)</li><li>Error-log revision and speed checks</li></ul></div>
      <div class="board-card"><small><i class="fa-solid fa-video" aria-hidden="true"></i> Targeted revision</small><h3>Physics Crash Course &amp; Live Classes</h3><p>Dedicated Physics revision across motion, energy, electricity and optics, paired with interactive live classes where doubts are resolved while the problem is on the board.</p><ul class="tick-list"><li>Grouped formula sheets &amp; ray diagrams</li><li>Live question-solving walkthroughs</li><li>Follow-up practice assigned every session</li></ul></div>
    </div>
  </div></section>
  <section class="wrap split" id="materials">
    <div>
      <small><i class="fa-solid fa-clipboard-check" aria-hidden="true"></i> Study material &amp; DPPs</small>
      <h2>Practise the right idea every day</h2>
      <p>Watching a teacher solve a problem is only the first step. Our chapter study material organises definitions, derivations and solved examples cleanly, while Daily Practice Papers (DPPs) keep revision active between lessons.</p>
      <ul class="tick-list">
        <li>Topic-wise chapter notes designed for quick revision</li>
        <li>Daily Practice Papers (DPPs) tied directly to each lesson</li>
        <li>Worked hints so students can pinpoint the first wrong step</li>
        <li>Error review brought back into the next live class</li>
      </ul>
      ${button('contact.html#inquiry','Ask about study material','outline','fa-solid fa-paper-plane')}
    </div>
    ${photo(9,'Printed study material booklets and Daily Practice Papers')}
  </section>
  ${pillarsBand()}
  <section class="wrap" id="method">
    <small><i class="fa-solid fa-route" aria-hidden="true"></i> Our process</small>
    <h2>How we teach</h2>
    <div class="steps">
      <div><span class="icon-box"><i class="fa-solid fa-lightbulb" aria-hidden="true"></i></span><small>01 / Understand</small><h3>Start with a question</h3><p>Predict an outcome before reaching for a formula. Draw the situation and identify what changes and what stays constant.</p></div>
      <div><span class="icon-box"><i class="fa-solid fa-pen-ruler" aria-hidden="true"></i></span><small>02 / Practise</small><h3>Use the study material</h3><p>Review a worked example in your chapter notes. Close the solution and attempt a new problem from your DPP.</p></div>
      <div><span class="icon-box"><i class="fa-solid fa-comments" aria-hidden="true"></i></span><small>03 / Review</small><h3>Bring back a doubt</h3><p>Mark the first step you couldn’t justify. Discuss it in class and try the question again with different values.</p></div>
    </div>
  </section>`+live()+faqBlock();
}

function gallery(){
  return intro(
    'Learning in pictures',
    'A visual guide to lessons, study habits, laboratories and exam goals. These AI-generated illustrations do not depict our actual students, teachers or premises.'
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
  </section>`;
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
    ${photo(6,'Metal balls suspended in a Newton’s cradle')}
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
    ${[0,10,20,30,40,50].map((n,i)=>`<path d="M42 ${190-i*32}H312" stroke="#d5e4dc"/><text x="14" y="${195-i*32}" fill="var(--muted)" font-size="11">${n}</text><text x="${38+i*54}" y="211" fill="var(--muted)" font-size="11">${i}</text>`).join('')}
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
        [6,'Why does the last ball swing?','A collision transfers momentum through the row. With little energy lost, releasing one ball usually sends one ball out at the other end.'],
        [8,'How do models help in Chemistry?','Counting bonds on a physical model makes molecular shape easier to remember than memorising a flat drawing alone.'],
        [10,'Why sketch graphs first?','Drawing a quick parabola or triangle before solving reveals sign errors and gives you a visual sanity check for your final answer.']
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
    ['Send your request','Once the institute WhatsApp number is configured, submitting opens a WhatsApp draft. Review the text and press Send there.','','fa-solid fa-paper-plane'],
    ['Confirm the batch','Ask for the start date, lesson format, fees and available places. Wait for confirmation from the institute before treating admission as complete.','','fa-solid fa-circle-check']
  ])+
  `<section class="wrap"><h2>Admission questions</h2>${questions(answers.Admissions)}</section>`;
}

function expandPages(){
  const append = html => $('#main').insertAdjacentHTML('beforeend',html);

  if(page === 0){
    $('.latest').insertAdjacentHTML('beforebegin', featureRows('Study pathways','Where are you starting?',[
      ['Classes 9 & 10','Connect school Science with Maths. Start with a graph, a balanced equation or a short algebra problem, then practise writing the reasoning clearly.',button('courses.html','Explore Classes 9–10','soft-btn'),'fa-solid fa-seedling'],
      ['Classes 11 & 12','Develop a method for multi-step questions. Work through examples in mechanics, chemical calculations and functions before attempting a mixed set.',button('courses.html','Explore Classes 11–12','soft-btn'),'fa-solid fa-atom'],
      ['JEE Main & NEET','Review Physics and Chemistry for either exam. Include Maths for JEE Main and plan Biology separately for NEET.',button('courses.html','Explore Crash Courses','soft-btn'),'fa-solid fa-rocket']
    ],true));
    append(studyCheck()+faqBlock());
    $$('.problem').forEach(box=>{
      const options = [...box.querySelectorAll('button')];
      const out = box.querySelector('output');
      options.forEach((option,i)=>option.onclick=()=>{
        options.forEach(b=>b.setAttribute('aria-pressed',b===option));
        const ok = +box.dataset.answer === i;
        out.textContent = ok ? 'Correct! Great work.' : 'Not quite — check the worked hint below.';
        out.className = ok ? 'is-ok' : 'is-try';
        box.querySelector('p').hidden = false;
      });
    });
    $$('[data-hl]').forEach(dot=>dot.onclick=()=>{
      const idx = Number(dot.dataset.hl);
      const [imgIdx,title,sub,headingText,desc] = highlightItems[idx];
      $('#hl-icon').innerHTML = photo(imgIdx,title);
      $('#hl-title').textContent = title;
      $('#hl-sub').textContent = sub;
      $('#hl-heading').textContent = headingText;
      $('#hl-desc').textContent = desc;
      $$('[data-hl]').forEach(b=>b.setAttribute('aria-pressed',b===dot));
    });
    setupHeroCurveSlider();
    setupScrollPen();
  }

  if(page === 1) $('#live').insertAdjacentHTML('afterend',aboutMore());

  if(page === 2){
    $('.catalog').insertAdjacentHTML('afterend',compareCourses());
    $('.intro .wrap').insertAdjacentHTML('beforeend',`<div class="intro-actions">${button('#compare','Compare courses','solid','fa-solid fa-scale-balanced')}${button('#boards','Board guide','outline','fa-solid fa-school')}</div>`);
    $$('.comparison select').forEach(select=>{
      select.onchange = () => {
        const [title,subject,,description,task,badge,tags] = courses[select.value];
        select.parentElement.nextElementSibling.innerHTML = `<small>${badge} · ${subject}</small>
          <p>${description}</p>
          <div class="modal-chips" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">${tags.map(t=>`<span class="chip">${t}</span>`).join('')}</div>
          <h3>Sample task</h3><p>${task}</p>
          <button type="button" class="pill outline" data-course="${select.value}" aria-label="View ${title}">View full details ${arrow}</button>`;
      };
      select.onchange();
    });
  }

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

function setupScrollPen(){
  if(page !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const hero = $('.hero-centered');
  const footer = $('footer');
  if(!hero) return;

  const el = document.createElement('div');
  el.id = 'scroll-pen';
  el.setAttribute('aria-hidden','true');
  el.innerHTML = '<img src="assets/pen-holder.png" alt="">';
  document.body.appendChild(el);

  // Candidate section cards / images / visual blocks where the pen holder can sit
  const getTargets = () => $$(
    '.popular .tile-media, .band-mist .steps>div, .stories .story:first-child, .hl-card, .hl-media-tall, .pillar-card, #live img, .phone-frame, .problem'
  );

  let curX = window.innerWidth * 0.8;
  let curY = window.innerHeight * 0.3;
  let curRot = 0;
  let targetX = curX;
  let targetY = curY;
  let targetRot = 0;
  let isScrolling = false;
  let scrollTimer = null;
  let visible = false;
  let rafId = null;

  function pickRestSpot(){
    const targets = getTargets();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const penW = el.offsetWidth || 84;
    const penH = el.offsetHeight || 96;
    let best = null;
    let bestDist = Infinity;

    for(const t of targets){
      const r = t.getBoundingClientRect();
      if(r.width < 80 || r.height < 60) continue;
      if(r.bottom < 110 || r.top > vh - 80) continue;
      const centerDist = Math.abs((r.top + r.height * 0.35) - vh * 0.45);
      if(centerDist < bestDist){
        bestDist = centerDist;
        best = r;
      }
    }

    if(best){
      // Land nicely on top-right or top-left edge of the chosen card/image
      const placeRight = (best.left + best.width * 0.5) < vw * 0.55;
      const rawX = placeRight ? best.right - penW * 0.72 : best.left - penW * 0.28;
      const rawY = best.top - penH * 0.62;
      targetX = Math.max(12, Math.min(vw - penW - 12, rawX));
      targetY = Math.max(92, Math.min(vh - penH - 16, rawY));
      targetRot = placeRight ? 6 : -6;
    }
  }

  function updateVisibility(){
    const heroRect = hero.getBoundingClientRect();
    const footerRect = footer ? footer.getBoundingClientRect() : { top: 99999 };
    const shouldShow = heroRect.bottom < window.innerHeight * 0.85 && footerRect.top > window.innerHeight * 0.35;
    if(shouldShow !== visible){
      visible = shouldShow;
      el.classList.toggle('is-visible', visible);
    }
  }

  function onScroll(){
    updateVisibility();
    isScrolling = true;
    el.classList.remove('is-resting');

    const sy = window.scrollY;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const penW = el.offsetWidth || 84;
    const penH = el.offsetHeight || 96;

    // Smooth zig-zag glide left <-> right while scrolling
    const wave = Math.sin(sy * 0.0042);
    const usableW = Math.max(40, vw - penW - 48);
    targetX = 24 + ((wave + 1) / 2) * usableW;
    targetY = Math.max(104, Math.min(vh - penH - 36, vh * 0.36 + Math.cos(sy * 0.0055) * (vh * 0.14)));
    targetRot = wave * 18;

    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      isScrolling = false;
      updateVisibility();
      if(visible){
        pickRestSpot();
        el.classList.add('is-resting');
      }
    }, 190);
  }

  function animate(){
    const ease = isScrolling ? 0.14 : 0.1;
    curX += (targetX - curX) * ease;
    curY += (targetY - curY) * ease;
    curRot += (targetRot - curRot) * ease;
    el.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) rotate(${curRot.toFixed(2)}deg)`;
    rafId = requestAnimationFrame(animate);
  }

  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', () => {
    updateVisibility();
    if(!isScrolling && visible) pickRestSpot();
  }, {passive:true});

  updateVisibility();
  if(visible) pickRestSpot();
  animate();
}
