// Home page — editorial layout (crimson hero, cream programs, teal faculty,
// black student-life band, feedback wall, batches list, enquiry + map).
// Overrides home() from site.js; loaded after site.js and before forms.js.

const uEsc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uArrow = '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
const uArrowUp = '<i class="fa-solid fa-arrow-right u-rot" aria-hidden="true"></i>';

const uProgramGroups = {
  '/Foundation': [3, 4],
  '/Boards': [4, 6, 7, 8, 9],
  '/Senior Secondary': [5, 6],
  '/JEE & NEET': [0, 1, 2]
};
const uProgramTag = i => ({0:'/JEE Main',1:'/NEET',2:'/Crash',3:'/Class 9',4:'/Class 10',5:'/Class 11',6:'/Class 12',7:'/UP Board',8:'/CBSE',9:'/ICSE & ISC'})[i];

const uBatches = [
  ['Foundation','Live / Offline','Foundation Batch','Classes 9 & 10 · Science (Physics & Chemistry) and Maths with chapter tests and DPPs.',3],
  ['Boards','Live / Offline','Board Booster','Classes 11 & 12 · Physics, Chemistry & Maths aligned to UP Board, CBSE and ISC.',6],
  ['JEE','Live / App','JEE Main Crash Course','Timed mixed sets across Physics, Chemistry & Maths with error-log revision.',0],
  ['NEET','Live / App','NEET Crash Course','Physics & Chemistry for NEET — quick numericals and option elimination.',1],
  ['JEE','Live / App','Physics Crash Course','Complete Class 11 & 12 Physics revision with grouped formula sheets.',2],
  ['Notice','Coming soon','Prisanavi App on Google Play','Live classes, chapter notes and Daily Practice Papers — all in one app.',null]
];

function uProgramCards(group){
  return uProgramGroups[group].map(i => {
    const [title, subjects] = courses[i];
    return `<a class="u-prog" href="courses.html#course-${i}">
      <span class="u-prog-fill" aria-hidden="true"></span>
      <span class="u-prog-art">${courseArt(i)}</span>
      <span class="u-prog-title">${title}<span class="u-prog-sub">${subjects}</span></span>
      <span class="u-prog-foot"><span class="u-tag">${uProgramTag(i)}</span><span class="u-circle">${uArrow}</span></span>
    </a>`;
  }).join('');
}

const uBatchArt = {'Foundation Batch':3,'Board Booster':8,'JEE Main Crash Course':0,'NEET Crash Course':1,'Physics Crash Course':2};

function uBatchCards(filter){
  return uBatches.filter(b => filter === 'All' || b[0] === filter).map(([cat,mode,title,desc,course]) => `
    <a class="u-event" href="${course===null?'#home-enquiry':`contact.html?course=${course}#admission`}">
      <span class="u-event-top"><span>${mode}</span><span class="u-tag">${cat}</span></span>
      <span class="u-event-art">${courseArt(uBatchArt[title] ?? 10)}</span>
      <h3>${title}</h3>
      <p>${desc}</p>
      <span class="u-circle">${uArrow}</span>
    </a>`).join('');
}

// Students Feedback wall: real testimonials (content.js) between cards of
// institute facts. Each column holds its cards twice so it can loop.
const uFbQ = testimonials.map(([text,name,role]) => `<figure class="u-quote"><blockquote>${text}</blockquote><figcaption><span class="u-av">${uEsc(name[0])}</span><b>${uEsc(name)}</b><small>${uEsc(role)}</small></figcaption></figure>`);
const uFbF = feedbackFacts.map(([big,line]) => `<div class="u-fact"><b class="u-serif">${big}</b><span>${line}</span></div>`);
const uFbColumn = (cards, dir, secs) => `<div class="u-fb-col u-fb-${dir}"><div class="u-fb-track" style="--dur:${secs}s"><div class="u-fb-set">${cards.join('')}</div><div class="u-fb-set" aria-hidden="true">${cards.join('')}</div></div></div>`;

function home(){
  const addr = (config.address || '').trim();
  const landmark = (config.landmark || '').trim();
  const timings = (config.timings || '').trim();
  const phone = (config.phone || '').trim();
  const email = (config.email || '').trim();
  const mapQuery = (config.mapQuery || '').trim() || addr;
  const waReady = /^[1-9]\d{7,14}$/.test((config.whatsapp || '').replace(/\D/g, ''));
  const since = (config.established || '').trim();
  const fan = `<svg class="u-fan" viewBox="0 0 400 400" aria-hidden="true">${Array.from({length:34},(_,i)=>{const a=(-90+i*2.9)*Math.PI/180;return `<path d="M30 380 Q ${140+Math.cos(a)*40} ${260+Math.sin(a)*120} ${30+Math.cos(a)*360} ${380+Math.sin(a)*360}" />`;}).join('')}</svg>`;

  return `
  <section class="u-hero" aria-label="Prisanavi Classes">
    <div class="u-hero-frame">
      <div class="u-hero-photo">${photo(12,'Students studying together around a table','eager')}</div>
      <div class="u-hero-title">
        <h1><span class="u-line"><span>Prisanavi</span></span><span class="u-line"><span>Classes</span></span></h1>
        <p class="u-hero-sub">Physics, Chemistry &amp; Maths coaching for Classes 9–12, JEE Main &amp; NEET${since?` · Since ${uEsc(since)}`:''}<br>Malhaur, Lucknow · Live classes, study material &amp; DPPs</p>
      </div>
    </div>
  </section>

  <section class="u-about" aria-labelledby="u-about-title">
    <div class="wrap u-split">
      <span class="u-label">About Prisanavi</span>
      <div>
        <h2 id="u-about-title" class="u-display">We don’t teach shortcuts; we build concepts that stay with you for life</h2>
        <a class="u-link-light" href="about.html">Know more about us ${uArrowUp}</a>
      </div>
    </div>
    <div class="wrap u-mosaic">
      ${[[1,'Classroom'],[0,'Practice'],[11,'Faculty'],[9,'Study material'],[2,'Peer learning'],[8,'Lab concepts']].map(([img,label],k)=>`
        <button type="button" class="u-tile u-tile-${k}" data-image="${img}" aria-label="View ${label}">${photo(img,label)}<span>${label}</span></button>`).join('')}
    </div>
  </section>

  <section class="u-programs" id="programs" aria-labelledby="u-prog-title">
    <div class="wrap">
      <h2 id="u-prog-title" class="u-h2">Our Courses</h2>
      <p class="u-kicker">Explore Prisanavi’s ${courses.length} courses across Physics, Chemistry &amp; Maths — from Class 9 foundation to JEE Main &amp; NEET crash revision.</p>
      <div class="u-tabs" role="tablist" aria-label="Course groups">
        ${Object.keys(uProgramGroups).map((g,i)=>`<button type="button" role="tab" aria-selected="${!i}" data-prog="${g}">${g}</button>`).join('')}
      </div>
      <div class="u-prog-row" id="u-prog-row">${uProgramCards('/Foundation')}</div>
    </div>
  </section>

  <section class="u-faculty" aria-labelledby="u-fac-title">
    <div class="wrap u-split">
      <span class="u-label">Faculty</span>
      <h2 id="u-fac-title" class="u-display">Our skilled faculty helps students master Physics, Chemistry &amp; Maths</h2>
    </div>
    <div class="wrap u-fac-grid">
      <div class="u-fac-img">${photo(1,'Physics teacher explaining a graph on a digital board')}</div>
      <div class="u-fac-card"><span class="u-chip">Physics</span><h3>Physics Faculty</h3><p>Mechanics, optics, electricity and crash courses — diagram-first explanations with numericals solved step by step.</p></div>
      <div class="u-fac-card"><span class="u-chip">Chemistry</span><h3>Chemistry Faculty</h3><p>Physical, organic and inorganic chemistry — reactions, mole concept and equilibrium connected to board and entrance questions.</p></div>
      <div class="u-fac-img">${photo(11,'Chemistry teacher teaching on a digital screen')}</div>
      <div class="u-fac-img">${photo(3,'Maths lesson playing on a laptop during a live class')}</div>
      <div class="u-fac-card"><span class="u-chip">Mathematics</span><h3>Mathematics Faculty</h3><p>Algebra, geometry, trigonometry and calculus — methods practised until students can choose them on their own.</p></div>
    </div>
    <div class="wrap u-center"><a class="u-btn-ghost" href="courses.html">See all courses ${uArrowUp}</a></div>
  </section>

  <section class="u-stats" aria-label="Prisanavi in numbers">
    <div class="wrap u-stats-row">
      <div><p class="u-num">5,000<sup>+</sup> <span>Students</span></p><p>Trained across school boards and entrance exam preparation.</p></div>
      <div><p class="u-num">100<sup>+</sup> <span>Toppers</span></p><p>Strong results in board exams and competitive tests.</p></div>
      <div><p class="u-num">20<sup>+</sup> <span>Years</span></p><p>Combined teaching experience of our faculty.</p></div>
      ${since?`<div><p class="u-num">${uEsc(since)} <span>Founded</span></p><p>Teaching students in Malhaur, Lucknow.</p></div>`:''}
    </div>
  </section>

  <section class="u-digital" id="online-learning" aria-labelledby="u-dig-title">
    <div class="wrap">
      <div class="u-dig-head">
        <div>
          <span class="u-label">Online &amp; digital learning</span>
          <h2 id="u-dig-title" class="u-h2">Learn live — in class,<br>online or on a tablet</h2>
        </div>
        <p>Every lesson is taught step by step on a digital board or tablet, so diagrams, derivations and numericals stay clear whether you sit in the classroom or join from home.</p>
      </div>
      <div class="u-dig-grid">
        <article class="u-dig-card u-dig-board">
          ${photo(13,'A teacher explaining graphs on a large interactive digital board')}
          <div class="u-dig-tab">
            <span class="u-dig-icon"><i class="fa-solid fa-chalkboard-user" aria-hidden="true"></i></span>
            <h3>Digital board teaching</h3>
            <p>Concepts, graphs and solved examples on a large digital board — clearer than chalk, easy to revisit.</p>
          </div>
        </article>
        <article class="u-dig-card u-dig-photo">
          ${photo(14,'A diagram being drawn with a stylus on a tablet')}
          <div class="u-dig-cap">
            <span class="u-dig-icon"><i class="fa-solid fa-tablet-screen-button" aria-hidden="true"></i></span>
            <h3>Tablet-based teaching</h3>
            <p>Faculty write every step live on a tablet, so each line of a solution appears as it is explained.</p>
          </div>
        </article>
        <article class="u-dig-card u-dig-photo">
          ${photo(3,'A student attending a live online class on a laptop')}
          <div class="u-dig-cap">
            <span class="u-dig-icon"><i class="fa-solid fa-video" aria-hidden="true"></i></span>
            <h3>Online live classes</h3>
            <p>Join live from home and ask your doubts during the class, just like sitting in the room.</p>
          </div>
        </article>
        <article class="u-dig-card u-dig-app">
          <div class="u-dig-app-text">
            <div class="u-dig-app-head"><img class="app-icon" src="assets/app-icon.svg" alt="Prisanavi Classes app icon" width="64" height="64"><span class="u-dig-soon"><span></span>Coming soon</span></div>
            <h3>The Prisanavi Classes app</h3>
            <p>Live classes, study material and Daily Practice Papers together in one app — launching on Google Play.</p>
            <span class="u-dig-play" aria-label="Coming soon on Google Play"><i class="fa-brands fa-google-play" aria-hidden="true"></i><span><small>Coming soon on</small>Google Play</span></span>
          </div>
          <div class="u-phone" aria-hidden="true">
            <div class="u-phone-screen">
              <div class="u-phone-top"><img class="app-icon" src="assets/app-icon.svg" alt=""><b>Prisanavi<br>Classes</b></div>
              <div class="u-phone-live"><span class="u-live-dot"></span>Live now · Physics</div>
              <div class="u-phone-row"><i class="fa-solid fa-chalkboard"></i>Live classes</div>
              <div class="u-phone-row"><i class="fa-solid fa-book-open"></i>Study material</div>
              <div class="u-phone-row"><i class="fa-solid fa-file-pen"></i>Daily Practice Papers</div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="u-life" aria-labelledby="u-life-title">
    ${fan}
    <div class="wrap u-split">
      <span class="u-label">Student life</span>
      <div>
        <h2 id="u-life-title" class="u-display">Coaching years are the best time to build your future.</h2>
        <p class="u-kicker u-kicker-light">Live interactive classes, organised chapter notes, Daily Practice Papers and doubt solving — in class and soon on the Prisanavi app.</p>
      </div>
    </div>
  </section>
  <div class="u-life-photo">${photo(10,'Students in class with a projected digital screen')}</div>

  <section class="u-research" aria-labelledby="u-res-title">
    <div class="wrap">
      <div class="u-res-head">
        <h2 id="u-res-title" class="u-h2">Study Blog &amp;<br>Resources</h2>
        <p class="u-kicker">Short revision guides and step-by-step worked examples in Physics, Chemistry and Maths to try in your next study session.</p>
      </div>
      <div class="u-res-row">
        ${stories.slice(0,4).map(([tag,title,img,lead],i)=>`
          <button type="button" class="u-res-card" data-story="${i}">
            <span class="u-res-img">${photo(img,'')}</span>
            <h3>${title}</h3>
            <p><b>${tag}</b> · ${lead}</p>
          </button>`).join('')}
      </div>
      <a class="u-link" href="blog.html">Read the blog ${uArrowUp}</a>
    </div>
  </section>

  <section class="u-feedback" aria-labelledby="u-fb-title">
    <div class="wrap u-fb-grid">
      <div class="u-fb-head">
        <span class="u-label u-label-red">Testimonial</span>
        <h2 id="u-fb-title" class="u-serif"><span>Students</span><span>Feedback</span></h2>
      </div>
      <div class="u-fb-wall">
        ${uFbColumn([uFbQ[0], uFbF[0], uFbF[2], uFbQ[1], uFbF[4]], 'up', 34)}
        ${uFbColumn([uFbF[1], uFbQ[1], uFbF[3], uFbQ[0], uFbF[5]], 'down', 40)}
        ${uFbColumn([uFbF[3], uFbF[0], uFbF[5], uFbF[1], uFbF[4], uFbF[2]], 'up u-fb-col-side', 30)}
      </div>
    </div>
  </section>

  <section class="u-events" aria-labelledby="u-ev-title">
    ${fan.replace('u-fan','u-fan u-fan-soft')}
    <div class="wrap u-split">
      <span class="u-label">Batches</span>
      <h2 id="u-ev-title" class="u-h2">Batches &amp;<br>Announcements</h2>
    </div>
    <div class="wrap u-split u-ev-body">
      <nav class="u-cats" aria-label="Batch categories">
        ${['All','Foundation','Boards','JEE','NEET','Notice'].map((c,i)=>`<button type="button" data-ev="${c}" aria-pressed="${!i}">${i?c:'/All'}</button>`).join('')}
      </nav>
      <div class="u-ev-grid" id="u-ev-grid">${uBatchCards('All')}</div>
    </div>
  </section>

  <section class="u-enquiry" id="home-enquiry" aria-labelledby="he-title">
    <div class="wrap">
      <h2 id="he-title" class="u-h2">Admission Enquiry</h2>
      <p class="u-kicker">Share your details and the institute will reply on WhatsApp with batch timings, fees and the next start date.</p>
      <div class="u-enq-grid">
        <form class="u-enq-form" id="home-enq-form" novalidate>
          <label>Name <span class="req">*</span><input class="form-control" name="Name" required minlength="2" maxlength="70" placeholder="Enter your name" autocomplete="name"></label>
          <label>Mobile <span class="req">*</span><input class="form-control" name="Mobile" required type="tel" maxlength="16" placeholder="10-digit mobile number" autocomplete="tel"></label>
          <label>Class<select class="form-select" name="Class"><option>Class 9</option><option>Class 10</option><option>Class 11</option><option>Class 12</option><option>JEE / NEET</option></select></label>
          <label>Course <span class="req">*</span><select class="form-select" name="Course" required><option value="">Select course</option>${courses.map(([t])=>`<option>${t}</option>`).join('')}</select></label>
          <button type="submit" class="u-btn">Submit enquiry ${uArrow}</button>
          <p class="ref-enq-note" id="home-enq-status" role="status">${waReady?'':'Setup needed — configure the institute WhatsApp number in config.js to route inquiries.'}</p>
        </form>
        <div class="u-visit">
          <div class="u-visit-map">${mapQuery
            ? `<iframe title="Prisanavi Classes location on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&amp;z=16&amp;output=embed"></iframe>`
            : ''}</div>
          <ul class="u-visit-list">
            ${addr?`<li><span>Address</span>${uEsc(addr)}${landmark?`<span class="u-sub">${uEsc(landmark)}</span>`:''}</li>`:''}
            ${timings?`<li><span>Timings</span>${uEsc(timings)}</li>`:''}
            ${phone?`<li><span>Call / WhatsApp</span><a href="tel:${phone.replace(/[^\d+]/g,'')}">${uEsc(phone)}</a></li>`:''}
            ${email?`<li><span>Email</span><a href="mailto:${uEsc(email)}">${uEsc(email)}</a></li>`:''}
          </ul>
        </div>
      </div>
    </div>
  </section>`;
}

function setupHomeV2(){
  if(page !== 0) return;
  const row = document.getElementById('u-prog-row');
  document.querySelectorAll('[data-prog]').forEach(tab => tab.onclick = () => {
    document.querySelectorAll('[data-prog]').forEach(t => t.setAttribute('aria-selected', t === tab));
    row.innerHTML = uProgramCards(tab.dataset.prog);
    row.scrollLeft = 0;
  });
  // Hover fill grows from the pointer position
  row.addEventListener('pointerover', e => {
    const card = e.target.closest('.u-prog');
    if(!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--x', `${e.clientX - r.left}px`);
    card.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
  const grid = document.getElementById('u-ev-grid');
  document.querySelectorAll('[data-ev]').forEach(btn => btn.onclick = () => {
    document.querySelectorAll('[data-ev]').forEach(b => b.setAttribute('aria-pressed', b === btn));
    grid.innerHTML = uBatchCards(btn.dataset.ev);
  });
}
document.addEventListener('DOMContentLoaded', setupHomeV2);
